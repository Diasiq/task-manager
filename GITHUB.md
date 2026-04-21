# GitHub Repository Setup Guide

## Creating the Repository

### Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `task-manager` (or similar)
3. **Description**: "Task Manager - Full Stack Web Application (Angular + Django)"
4. Choose **Public** (for school projects)
5. Initialize with:
   - [x] Add a README file (or use ours)
   - [ ] Add .gitignore (we have it)
   - [ ] Choose a license (optional - MIT recommended)
6. Click **Create repository**

### Step 2: Clone Repository Locally

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### Step 3: Add Project Files

Copy all files to the cloned repository:
- Backend folder
- Frontend folder
- README.md
- SETUP.md
- GITHUB.md (this file)
- postman-collection.json
- .gitignore

### Step 4: Initial Commit

```bash
# Stage all files
git add .

# Commit with message
git commit -m "Initial commit: Task Manager web application - Angular + Django"

# Push to GitHub
git push -u origin main
# or if your default branch is master:
git push -u origin master
```

## Branch Strategy

### Main Branch Protection
The `main` branch should be protected:

1. Go to repository **Settings**
2. Click **Branches**
3. Click **Add rule**
4. Branch name pattern: `main`
5. Enable:
   - [x] Require pull request reviews before merging
   - [x] Require status checks to pass before merging
   - [x] Dismiss stale pull request approvals
   - [x] Require branches to be up to date before merging

## Team Collaboration

### Adding Team Members

1. Go to repository **Settings**
2. Click **Collaborators and teams**
3. Click **Add people**
4. Enter team members' GitHub usernames
5. Set permissions:
   - **Maintain** for leads
   - **Push access** for regular members

### Feature Branches

Each team member creates a branch for their feature:

```bash
# Create new branch
git checkout -b feature/feature-name

# Make changes
git add .
git commit -m "Implement feature"

# Push branch
git push origin feature/feature-name

# Create Pull Request on GitHub
# Request review from team members
# Merge after approval
```

## Commit Message Convention

Use clear, descriptive commit messages:

```bash
# Format: type(scope): subject
# types: feat, fix, docs, style, refactor, test, chore

git commit -m "feat(auth): add JWT token refresh"
git commit -m "fix(tasks): correct status update logic"
git commit -m "docs(readme): update setup instructions"
git commit -m "style(bootstrap): add styling to components"
git commit -m "refactor(models): optimize database queries"
git commit -m "test(api): add unit tests for endpoints"
git commit -m "chore(deps): update Angular to 17.1.0"
```

## GitHub Issues & Project Management

### Create Issues for Tasks

1. Go to repository **Issues**
2. Click **New issue**
3. Use templates for bugs, features, documentation

### Use Project Board

1. Go to repository **Projects**
2. Click **New project**
3. Choose **Table** or **Board** layout
4. Create columns:
   - Backlog
   - In Progress
   - Review
   - Done

Add issues to columns and track progress.

## Release Management

### Create Release Tags

```bash
# Tag for version 1.0.0
git tag -a v1.0.0 -m "Task Manager v1.0.0 - Initial Release"
git push origin v1.0.0

# View all tags
git tag -l
```

### Create Release on GitHub

1. Go to repository **Releases**
2. Click **Create a new release**
3. Tag version: `v1.0.0`
4. Release title: "Task Manager v1.0.0"
5. Add release notes:
   - Features added
   - Bug fixes
   - Known issues
6. Publish release

## Documentation on GitHub

### README.md Sections (Already Included)
- Project description
- Features
- Technology stack
- Setup instructions
- Project structure
- Contributing guidelines

### Additional Docs

Create `/docs` folder with:
```
docs/
├── ARCHITECTURE.md       # System architecture
├── API.md               # API documentation
├── DATABASE.md          # Database schema
├── DEPLOYMENT.md        # Deployment guide
└── CONTRIBUTING.md      # Contribution guidelines
```

## GitHub Actions (CI/CD)

### Create Workflow File

Create `.github/workflows/tests.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
        with:
          python-version: '3.10'
      - run: pip install -r backend/requirements.txt
      - run: cd backend && python manage.py test

  frontend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install --prefix frontend
      - run: npm run test --prefix frontend -- --run
```

## GitHub Pages Documentation

Host documentation on GitHub Pages:

1. Go to **Settings**
2. Scroll to **GitHub Pages**
3. Select source: `main` and `/docs` folder
4. URL: `https://YOUR_USERNAME.github.io/task-manager`

## Important Files to Track

Make sure these are committed to Git:

✅ Committed:
- All `.ts`, `.py` files
- `.json` config files
- `.md` documentation
- `.gitignore`
- LICENSE

❌ Not Committed (in `.gitignore`):
- node_modules/
- venv/, env/
- `__pycache__/`
- `.env`, `.env.local`
- `db.sqlite3` (development)
- IDE settings (.vscode, .idea)

## Pre-Submission Checklist

Before project defense submission:

- [ ] All code committed to GitHub
- [ ] README.md updated with group members
- [ ] SETUP.md with clear instructions
- [ ] postman-collection.json included
- [ ] Project structure organized
- [ ] All requirements implemented
- [ ] No sensitive data in commits
- [ ] Clean commit history
- [ ] Latest changes pushed to main branch

## URL Format for Submission

Share this with instructors:
```
GitHub Repository: https://github.com/YOUR_USERNAME/task-manager

Group Members:
- Student 1 (@github_username1)
- Student 2 (@github_username2)
- Student 3 (@github_username3)
```

## Useful GitHub Features

### Stale Issues Bot
Auto-close inactive issues - add to `.github/workflows/stale.yml`

### Dependabot
Auto-create PRs for dependency updates - enable in **Settings**

### Code Scanning
Detect vulnerabilities - enable in **Settings**

## Tracking Progress

### GitHub Insights

View repository statistics:
- **Code frequency**: Lines changed over time
- **Network**: Branch activity
- **Pulse**: Activity overview
- **Contributors**: Contribution stats

## Troubleshooting Git

### Undo Last Commit
```bash
git reset HEAD~1
git reset --soft HEAD~1  # Keep changes
```

### Force Push (⚠️ Use Carefully)
```bash
git push -f origin feature-branch
# NEVER force push to main!
```

### Merge Conflicts
```bash
# Show conflicts
git diff

# Resolve in editor, then:
git add .
git commit -m "Resolve merge conflicts"
git push
```

### Sync Fork with Upstream
```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/task-manager.git
git fetch upstream
git rebase upstream/main
git push -f origin main
```

## Support Resources

- [GitHub Docs](https://docs.github.com)
- [Git Cheat Sheet](https://github.github.com/training-kit)
- [GitHub CLI](https://cli.github.com)

---

**Repository is ready for team collaboration!**
