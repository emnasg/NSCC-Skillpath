# Git Workflow & Naming Conventions

This document outlines the Git workflow, branch naming conventions, commit message standards, and pull request process for the NSCC SkillPath project.

## Table of Contents

1. [Branch Naming Convention](#branch-naming-convention)
2. [Commit Message Convention](#commit-message-convention)
3. [Git Workflow](#git-workflow)
4. [Pull Request Process](#pull-request-process)
5. [Code Review Guidelines](#code-review-guidelines)

## Branch Naming Convention

### Branch Types

Use the following prefixes for branch names:

- `feature/` - New features
- `fix/` - Bug fixes
- `hotfix/` - Critical production fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates
- `test/` - Test additions or updates
- `chore/` - Maintenance tasks (dependencies, config, etc.)

### Branch Name Format

```
[type]/[short-description]
```

### Examples

```bash
# Feature branches
feature/user-authentication
feature/skill-matching-algorithm
feature/rewards-system

# Bug fix branches
fix/user-email-validation
fix/session-timeout-issue
fix/pagination-bug

# Hotfix branches (for production)
hotfix/security-vulnerability
hotfix/database-connection-error

# Refactoring branches
refactor/user-service-layer
refactor/error-handling-middleware

# Documentation branches
docs/api-documentation
docs/setup-guide

# Test branches
test/user-service-tests
test/integration-tests

# Chore branches
chore/update-dependencies
chore/docker-config
```

### Branch Naming Rules

1. Use **lowercase** letters
2. Use **hyphens** (`-`) to separate words
3. Keep descriptions **short and descriptive** (3-5 words max)
4. Be **specific** - avoid generic names like `feature/updates`
5. Include **module/component** name when relevant: `feature/users-pagination`

## Commit Message Convention

We follow the **Conventional Commits** specification for clear and consistent commit messages.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Commit Types

- `feat` - A new feature
- `fix` - A bug fix
- `docs` - Documentation only changes
- `style` - Code style changes (formatting, missing semicolons, etc.)
- `refactor` - Code refactoring (no feature change or bug fix)
- `perf` - Performance improvements
- `test` - Adding or updating tests
- `chore` - Maintenance tasks (dependencies, config, etc.)
- `build` - Build system or external dependencies
- `ci` - CI/CD configuration changes

### Scope (Optional)

The scope should be the name of the module/component affected:

- `users` - User module
- `auth` - Authentication module
- `db` - Database related
- `api` - API routes
- `middleware` - Middleware
- `config` - Configuration

### Subject

- Use **imperative mood** ("add" not "added" or "adds")
- **First letter lowercase** (unless starting with proper noun)
- **No period** at the end
- **Maximum 50 characters** (aim for 72)

### Body (Optional)

- Explain **what** and **why** (not how)
- Wrap at **72 characters**
- Use blank line to separate from subject

### Footer (Optional)

- Reference issues: `Closes #123`, `Fixes #456`
- Breaking changes: `BREAKING CHANGE: description`

### Examples

```bash
# Feature commit
feat(users): add user pagination endpoint

Implement pagination for GET /api/users endpoint with page and limit query parameters.

Closes #42

# Bug fix commit
fix(auth): resolve JWT token expiration issue

Token expiration was not being checked correctly in the authentication middleware.

Fixes #15

# Documentation commit
docs: update API documentation for user endpoints

# Refactoring commit
refactor(users): extract user validation logic to service layer

# Test commit
test(users): add unit tests for user service

# Chore commit
chore: update dependencies to latest versions

# Breaking change
feat(api): change user response structure

BREAKING CHANGE: User response now includes 'meta' field for pagination. Update frontend accordingly.
```

### Commit Message Rules

1. **One logical change per commit** - don't mix unrelated changes
2. **Write clear, descriptive messages** - future you will thank you
3. **Use present tense** - "add feature" not "added feature"
4. **Reference issues** - use `Closes #123` or `Fixes #456`
5. **Keep commits focused** - avoid "WIP" or "fix stuff" commits

## Git Workflow

### Main Branches

- `main` - Production-ready code (protected)
- `develop` - Development branch (default for features)

### Feature Development Workflow

```bash
# 1. Update local main/develop branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/user-crud-apis

# 3. Make changes and commit
git add .
git commit -m "feat(users): add create user endpoint"

# 4. Push branch to remote
git push origin feature/user-crud-apis

# 5. Create Pull Request on GitHub/GitLab
# 6. After PR is merged, delete local branch
git checkout main
git pull origin main
git branch -d feature/user-crud-apis
```

### Bug Fix Workflow

```bash
# 1. Create fix branch from main
git checkout main
git pull origin main
git checkout -b fix/user-validation-error

# 2. Make fix and commit
git add .
git commit -m "fix(users): resolve email validation issue"

# 3. Push and create PR
git push origin fix/user-validation-error
```

### Hotfix Workflow

```bash
# 1. Create hotfix from main
git checkout main
git pull origin main
git checkout -b hotfix/critical-security-fix

# 2. Make fix and commit
git add .
git commit -m "hotfix(security): patch authentication vulnerability"

# 3. Push and create PR (urgent review)
git push origin hotfix/critical-security-fix

# 4. After merge, tag release
git tag -a v1.0.1 -m "Hotfix: Security patch"
git push origin v1.0.1
```

## Pull Request Process

### PR Title Format

Follow the same convention as commit messages:

```
<type>(<scope>): <subject>
```

Examples:
- `feat(users): add user CRUD APIs`
- `fix(auth): resolve token refresh issue`
- `docs: update development guide`

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #123
Fixes #456

## Changes Made
- Added user creation endpoint
- Implemented user validation
- Added unit tests

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass locally
```

### PR Review Process

1. **Create PR** with clear title and description
2. **Request review** from team members
3. **Address feedback** - make changes and push updates
4. **Wait for approval** - at least one approval required
5. **Merge** - use "Squash and merge" or "Rebase and merge"
6. **Delete branch** - after successful merge

## Code Review Guidelines

### For Authors

- **Keep PRs small** - easier to review (300-500 lines max)
- **Write clear descriptions** - explain what and why
- **Link related issues** - use `Closes #123`
- **Respond to feedback** - be open to suggestions
- **Test thoroughly** - ensure all tests pass

### For Reviewers

- **Be constructive** - provide helpful feedback
- **Review promptly** - within 24-48 hours
- **Check for**:
  - Code quality and style
  - Security issues
  - Performance concerns
  - Test coverage
  - Documentation updates

### Review Checklist

- [ ] Code follows project conventions
- [ ] No hardcoded values (use constants/env vars)
- [ ] Proper error handling
- [ ] Input validation present
- [ ] No security vulnerabilities
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.logs or debug code
- [ ] Proper logging implemented

## Tagging & Releases

### Version Format

Follow **Semantic Versioning** (SemVer): `MAJOR.MINOR.PATCH`

- `MAJOR` - Breaking changes
- `MINOR` - New features (backward compatible)
- `PATCH` - Bug fixes

### Creating Tags

```bash
# Create annotated tag
git tag -a v1.0.0 -m "Release: Initial backend setup"

# Push tag to remote
git push origin v1.0.0

# List tags
git tag

# Delete tag (if needed)
git tag -d v1.0.0
git push origin --delete v1.0.0
```

## Best Practices

1. **Commit often** - small, logical commits
2. **Write meaningful messages** - future you will thank you
3. **Keep branches up to date** - rebase/merge from main regularly
4. **Don't commit sensitive data** - use `.env` files
5. **Review your own code** - before creating PR
6. **Test before committing** - ensure code works
7. **Use `.gitignore`** - don't commit unnecessary files
8. **Keep PRs focused** - one feature/fix per PR

## Common Git Commands

```bash
# Create and switch to branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# View branch status
git status

# View commit history
git log --oneline

# View changes
git diff

# Stage all changes
git add .

# Commit changes
git commit -m "feat(module): description"

# Push branch
git push origin feature/new-feature

# Update branch from main
git checkout feature/new-feature
git merge main
# or
git rebase main

# Delete local branch
git branch -d feature/new-feature

# Delete remote branch
git push origin --delete feature/new-feature
```

## Summary

- **Branch names**: `type/short-description` (lowercase, hyphens)
- **Commit messages**: `type(scope): subject` (Conventional Commits)
- **PR titles**: Same as commit message format
- **One logical change per commit**
- **Keep PRs small and focused**
- **Test before committing**
- **Review your own code first**

