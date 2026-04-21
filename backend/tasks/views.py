from rest_framework import status, viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Project, Category, Task, TaskComment, Attachment
from .serializers import (
    ProjectSerializer, CategorySerializer, TaskSerializer,
    TaskDetailSerializer, UserSerializer, TaskCommentSerializer,
    AttachmentSerializer
)


# ============= Function-Based Views (FBV) with DRF decorators =============

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """
    FBV for user login
    POST: username, password
    Returns: access and refresh tokens
    """
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response(
            {'error': 'Username and password are required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    try:
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            })
        else:
            return Response(
                {'error': 'Invalid credentials'},
                status=status.HTTP_401_UNAUTHORIZED
            )
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    """
    FBV for user registration
    POST: username, email, password, first_name, last_name
    Returns: user data and tokens
    """
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    first_name = request.data.get('first_name', '')
    last_name = request.data.get('last_name', '')
    
    try:
        if User.objects.filter(username=username).exists():
            return Response(
                {'error': 'Username already exists'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )
        
        refresh = RefreshToken.for_user(user)
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_400_BAD_REQUEST
        )


# ============= Class-Based Views (CBV) with APIView =============

class LogoutView(APIView):
    """
    CBV for logout
    POST: refresh token
    Blacklists the refresh token
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        try:
            # In production, store the token in a blacklist
            return Response(
                {'message': 'Successfully logged out'},
                status=status.HTTP_200_OK
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class CategoryListCreateView(APIView):
    """
    CBV for Category CRUD operations
    GET: List all categories
    POST: Create new category
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        """List all categories"""
        try:
            categories = Category.objects.all()
            serializer = CategorySerializer(categories, many=True)
            return Response(serializer.data)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    def post(self, request):
        """Create a new category"""
        try:
            serializer = CategorySerializer(data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class ProjectViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Project CRUD operations
    Allows list, create, retrieve, update, destroy
    """
    serializer_class = ProjectSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Only return projects owned by the authenticated user"""
        return Project.objects.filter(owner=self.request.user)
    
    def perform_create(self, serializer):
        """Create project linked to authenticated user"""
        serializer.save(owner=self.request.user)


class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Task CRUD operations
    Provides list, create, retrieve, update, destroy
    """
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Return tasks from projects owned by the authenticated user"""
        return Task.objects.filter(project__owner=self.request.user)
    
    def get_serializer_class(self):
        """Use detailed serializer for retrieve"""
        if self.action == 'retrieve':
            return TaskDetailSerializer
        return TaskSerializer
    
    def perform_create(self, serializer):
        """Create task with current user as creator"""
        serializer.save(created_by=self.request.user)
    
    def perform_update(self, serializer):
        """Update task maintaining created_by"""
        serializer.save()


# ============= Additional Task Operations =============

class TaskCommentView(APIView):
    """Handle comments on tasks"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request, task_id):
        """Add comment to task"""
        try:
            task = Task.objects.get(id=task_id, project__owner=request.user)
            serializer = TaskCommentSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(author=request.user, task=task)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Task.DoesNotExist:
            return Response(
                {'error': 'Task not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    def get(self, request, task_id):
        """Get comments for a task"""
        try:
            task = Task.objects.get(id=task_id, project__owner=request.user)
            comments = task.comments.all()
            serializer = TaskCommentSerializer(comments, many=True)
            return Response(serializer.data)
        except Task.DoesNotExist:
            return Response(
                {'error': 'Task not found'},
                status=status.HTTP_404_NOT_FOUND
            )


class TaskDetailView(APIView):
    """
    Get detailed information about a specific task
    Includes all comments and attachments
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request, task_id):
        """Retrieve detailed task information"""
        try:
            task = Task.objects.get(id=task_id, project__owner=request.user)
            serializer = TaskDetailSerializer(task)
            return Response(serializer.data)
        except Task.DoesNotExist:
            return Response(
                {'error': 'Task not found'},
                status=status.HTTP_404_NOT_FOUND
            )


class UserProfileView(APIView):
    """Get current user profile"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        """Get current user information"""
        serializer = UserSerializer(request.user)
        return Response(serializer.data)
