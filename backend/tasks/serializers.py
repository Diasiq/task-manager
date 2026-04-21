from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Project, Category, Task, TaskComment, Attachment


# ============= Custom Serializers (serializers.Serializer) =============

class UserSerializer(serializers.Serializer):
    """Custom serializer for User """
    id = serializers.IntegerField()
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    first_name = serializers.CharField(max_length=150, required=False)
    last_name = serializers.CharField(max_length=150, required=False)


class LoginSerializer(serializers.Serializer):
    """Custom serializer for login"""
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)


# ============= ModelSerializers =============

class ProjectSerializer(serializers.ModelSerializer):
    """Serializer for Project model"""
    owner = UserSerializer(read_only=True)
    task_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Project
        fields = ['id', 'name', 'description', 'owner', 'task_count', 'created_at', 'updated_at']
    
    def get_task_count(self, obj):
        return obj.tasks.count()


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for Category model"""
    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'color']


class TaskCommentSerializer(serializers.ModelSerializer):
    """Serializer for TaskComment model"""
    author = UserSerializer(read_only=True)
    
    class Meta:
        model = TaskComment
        fields = ['id', 'content', 'author', 'created_at', 'updated_at']
        read_only_fields = ['author', 'created_at', 'updated_at']


class AttachmentSerializer(serializers.ModelSerializer):
    """Serializer for Attachment model"""
    uploaded_by = UserSerializer(read_only=True)
    
    class Meta:
        model = Attachment
        fields = ['id', 'file', 'uploaded_by', 'uploaded_at']
        read_only_fields = ['uploaded_by', 'uploaded_at']


class TaskSerializer(serializers.ModelSerializer):
    """Main serializer for Task model"""
    project = ProjectSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    created_by = UserSerializer(read_only=True)
    assigned_to = UserSerializer(read_only=True)
    comments = TaskCommentSerializer(many=True, read_only=True)
    attachments = AttachmentSerializer(many=True, read_only=True)
    
    project_id = serializers.IntegerField(write_only=True)
    category_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    assigned_to_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    
    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'status', 'priority',
            'project', 'project_id', 'category', 'category_id',
            'created_by', 'assigned_to', 'assigned_to_id',
            'created_at', 'updated_at', 'due_date',
            'comments', 'attachments'
        ]
        read_only_fields = ['created_by', 'created_at', 'updated_at']
    
    def create(self, validated_data):
        validated_data['created_by'] = self.context['request'].user
        project_id = validated_data.pop('project_id')
        category_id = validated_data.pop('category_id', None)
        assigned_to_id = validated_data.pop('assigned_to_id', None)
        
        task = Task.objects.create(project_id=project_id, category_id=category_id, **validated_data)
        
        if assigned_to_id:
            task.assigned_to_id = assigned_to_id
            task.save()
        
        return task


class TaskDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for single task with additional context"""
    project = ProjectSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    created_by = UserSerializer(read_only=True)
    assigned_to = UserSerializer(read_only=True)
    comments = TaskCommentSerializer(many=True, read_only=True)
    attachments = AttachmentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Task
        fields = '__all__'
        read_only_fields = ['created_by', 'created_at', 'updated_at']
