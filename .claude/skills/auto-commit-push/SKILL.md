---
name: auto-commit-push
description: Automatically analyze changes, create meaningful commits, and push to remote repository. Use when the user asks to commit changes, save work, or push to remote. This skill handles intelligent file staging, commit message generation based on actual changes, and safe remote pushing.
---

# Auto Commit & Push

Intelligently commit and push changes to the remote repository with meaningful commit messages.

## Workflow

### 1. Analyze Current State (Parallel)

Run these commands in parallel to understand the full context:

```bash
# Check current status
git status

# View unstaged changes
git diff

# View staged changes
git diff --staged

# Review recent commit messages for style consistency
git log --oneline -10
```

### 2. Analyze Changes

Based on the git status and diff output:

- **Categorize changes**: New features, bug fixes, refactoring, documentation, configuration, etc.
- **Identify scope**: Which parts of the codebase are affected (e.g., components, lib, content, config)
- **Determine intent**: What is the purpose of these changes?

### 3. Stage Files Intelligently

**DO NOT use `git add .` or `git add -A`** - Always stage specific files.

**Stage by category:**
- New features: Stage related files together
- Bug fixes: Stage the fixed files and related tests
- Content: Stage blog posts, images, and metadata together
- Configuration: Stage config files separately

**Exclude from staging:**
- `.env` files (unless explicitly requested)
- `node_modules/` (should be in .gitignore)
- Build artifacts (`dist/`, `.next/`, etc.)
- Personal configuration files
- Temporary or test files not meant for commit

**Example staging:**
```bash
# Feature: New blog post
git add content/posts/new-post.md public/images/blog/new-image.svg

# Fix: Component update
git add src/components/header.tsx

# Config: Dependency updates
git add package.json pnpm-lock.yaml
```

### 4. Generate Commit Message

Follow the conventional commits style based on the repository's history:

**Format:**
```
<type>: <concise description>

[optional body with more details]

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

**Types:**
- `feat`: New feature or functionality
- `fix`: Bug fix
- `refactor`: Code restructuring without behavior change
- `docs`: Documentation changes
- `style`: Code style/formatting changes
- `test`: Adding or updating tests
- `chore`: Maintenance tasks (deps, config, etc.)
- `content`: Blog posts, articles, or content updates

**Guidelines:**
- **First line**: Keep under 72 characters, use imperative mood ("Add" not "Added")
- **Body**: Explain *why* the change was made, not *what* (the diff shows what)
- **Focus**: Describe the user-facing change or business value
- **Specificity**: Be specific about what changed (e.g., "Add dark mode toggle to header" vs "Update header")

**Examples:**
```
feat: Add RSS feed generation for blog posts

Implement Atom and RSS feeds at /feed.xml and /atom.xml
to enable content syndication.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

```
content: Add 5 new AI-focused blog posts

- AI coding tools comparison
- RAG systems in production
- Multimodal AI capabilities
- Autonomous AI agents
- Claude 4 features

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

### 5. Create Commit

Use HEREDOC for proper formatting:

```bash
git commit -m "$(cat <<'EOF'
<type>: <description>

[optional body]

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
EOF
)"
```

### 6. Push to Remote

**Safety checks before pushing:**
- ✓ Commit was successful
- ✓ On the correct branch
- ✓ Not force-pushing to main/master (unless explicitly requested)

**Push command:**
```bash
# Standard push
git push

# First push of new branch
git push -u origin <branch-name>
```

### 7. Verify and Report

After pushing:
```bash
# Verify push succeeded
git status
```

Report to user:
- Number of files changed
- Commit message used
- Branch pushed to
- Confirmation that changes are now on remote

## Special Cases

### Multiple Logical Changes

If the current changes contain multiple unrelated modifications:
1. Create separate commits for each logical change
2. Stage files selectively for each commit
3. Push all commits together

### Pre-commit Hook Failures

If a pre-commit hook fails:
1. **DO NOT use --no-verify** unless explicitly requested
2. Fix the issue (linting, formatting, etc.)
3. Re-stage the fixed files
4. Create a NEW commit (not --amend unless explicitly requested)

### Merge Conflicts

If push fails due to remote changes:
1. Pull with rebase: `git pull --rebase`
2. Resolve any conflicts
3. Continue rebase: `git rebase --continue`
4. Push again

## What NOT to Do

- ❌ Never use `git add .` or `git add -A` - Always stage specific files
- ❌ Never commit without reviewing changes first
- ❌ Never force push to main/master without explicit user request
- ❌ Never skip hooks (--no-verify) without explicit user request
- ❌ Never commit sensitive files (.env, credentials, secrets)
- ❌ Never amend published commits without explicit user request
- ❌ Never create generic commit messages like "Update files" or "Fix stuff"

## Automation Philosophy

This skill enables autonomous commit & push operations by:
1. **Understanding context**: Analyzing what actually changed
2. **Making smart decisions**: Staging the right files, writing clear messages
3. **Following conventions**: Matching the repository's existing style
4. **Being transparent**: Always showing what will be committed before doing it
5. **Staying safe**: Never taking destructive actions without confirmation
