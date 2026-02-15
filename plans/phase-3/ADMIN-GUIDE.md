# Admin Dashboard Guide

## Overview

The Admin Dashboard is a lightweight Content Management System (CMS) for managing blog posts. It provides a web-based interface for creating, editing, publishing, and managing blog content.

## Security Notice

⚠️ **IMPORTANT: This is a DEVELOPMENT-ONLY implementation**

The current implementation is designed for local development and does NOT include production-ready authentication. It is protected by a simple environment check:

- **Development Mode**: Admin access is automatically enabled when `NODE_ENV === 'development'`
- **Production Mode**: Admin access is DISABLED by default

### For Production Use

Before deploying to production, you MUST implement proper authentication:

1. **NextAuth.js** with GitHub OAuth, Google, or other providers
2. **Auth0** or similar authentication service
3. **Custom authentication** with session management
4. **CSRF protection** for all forms
5. **Rate limiting** to prevent abuse

## Features

### Dashboard (`/admin`)
- Overview statistics (published posts, drafts, total)
- Recent posts list
- Quick actions (new post, view all posts)

### All Posts (`/admin/posts`)
- View all posts (published + drafts)
- Filter by status (all/published/draft)
- Actions: Edit, Delete, Publish/Unpublish
- Sortable table view

### New Post (`/admin/posts/new`)
- Create new blog post
- Auto-generate slug from title
- Markdown editor with live preview
- Save as draft or publish immediately
- Form validation

### Edit Post (`/admin/posts/[slug]/edit`)
- Edit existing posts and drafts
- Update all frontmatter fields
- Change slug (with automatic file rename)
- Delete post with confirmation

## Post Fields

### Required Fields
- **Title**: Post title (used to generate slug)
- **Slug**: URL-friendly identifier (auto-generated from title)
- **Excerpt**: Brief summary for listing pages
- **Content**: Markdown content
- **Author**: Author name
- **Date**: Publication date (YYYY-MM-DD)
- **Tags**: Comma-separated list of tags

### Optional Fields
- **Cover Image**: Path to cover image (e.g., `/images/blog/cover.jpg`)
- **Category**: Post category
- **Series**: Series name (for multi-part posts)
- **Series Order**: Order within series (1, 2, 3, etc.)

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── layout.tsx          # Protected layout with auth check
│   │   ├── page.tsx             # Dashboard overview
│   │   └── posts/
│   │       ├── page.tsx         # All posts list
│   │       ├── new/
│   │       │   └── page.tsx     # New post form
│   │       └── [slug]/
│   │           └── edit/
│   │               └── page.tsx # Edit post form
│   └── actions/
│       └── admin.ts             # Server Actions for CRUD operations
├── components/
│   └── admin/
│       ├── posts-table.tsx      # Posts table with filters
│       ├── post-editor.tsx      # Post form with preview
│       └── markdown-preview.tsx # Live markdown preview
└── lib/
    └── admin/
        ├── auth.ts              # Authentication utilities
        └── file-ops.ts          # File system operations
```

## Architecture

### Authentication Layer
- `lib/admin/auth.ts`: Simple auth check for development
- `isAuthorized()`: Returns true in development mode
- `requireAuth()`: Throws error if not authorized
- `getAuthStatus()`: Returns auth status with warnings

### File Operations
- `lib/admin/file-ops.ts`: Server-side file operations
- Uses Node.js `fs/promises` for async file operations
- Handles frontmatter parsing with `gray-matter`
- Supports CRUD operations on Markdown files

### Server Actions
- `app/actions/admin.ts`: Next.js Server Actions
- Handle form submissions
- Perform file operations
- Revalidate paths after mutations
- Redirect after successful operations

### Client Components
- Use `'use client'` directive for interactivity
- Handle form state and validation
- Provide live preview functionality
- Manage loading states and error handling

## Usage Guide

### Creating a New Post

1. Navigate to `/admin/posts/new`
2. Fill in required fields:
   - Title (slug will auto-generate)
   - Excerpt
   - Author
   - Tags (comma-separated)
   - Content (Markdown)
3. Click "SHOW PREVIEW" to see live preview
4. Choose action:
   - **SAVE AS DRAFT**: Save to `content/drafts/`
   - **PUBLISH POST**: Save to `content/posts/`

### Editing a Post

1. Navigate to `/admin/posts`
2. Click "EDIT" on any post
3. Modify fields as needed
4. Click "UPDATE POST" to save changes
5. If slug is changed, file will be automatically renamed

### Publishing a Draft

1. Navigate to `/admin/posts`
2. Filter to "DRAFTS"
3. Click "PUBLISH" on desired draft
4. Draft will move from `content/drafts/` to `content/posts/`

### Unpublishing a Post

1. Navigate to `/admin/posts`
2. Filter to "PUBLISHED"
3. Click "UNPUBLISH" on desired post
4. Confirm the action
5. Post will move to drafts

### Deleting a Post

1. Navigate to `/admin/posts`
2. Click "DELETE" on any post
3. Confirm deletion (this cannot be undone)
4. File will be permanently deleted

## Design Philosophy

The admin interface uses a **brutalist, editorial-inspired design**:

- **Typography**: Bold, monospace fonts for clarity and hierarchy
- **Color Palette**: Black/white borders with bold accent colors (emerald, amber, blue, red)
- **Layout**: Grid-based, utilitarian layout prioritizing function
- **Interactions**: Clear, immediate feedback for all actions
- **Accessibility**: High contrast, keyboard navigation support

## Technical Details

### Form Submission Flow

1. User fills form in client component
2. Form data submitted via Server Action
3. Server Action calls file operation function
4. File operation function checks authentication
5. File is created/updated/deleted
6. Relevant paths are revalidated
7. User is redirected to success page

### File Naming Convention

Posts are stored as Markdown files with frontmatter:
- **Published**: `content/posts/{slug}.md`
- **Drafts**: `content/drafts/{slug}.md`

### Slug Generation

Slugs are automatically generated from titles:
- Convert to lowercase
- Replace non-alphanumeric characters with hyphens
- Remove leading/trailing hyphens
- Example: "Hello World!" → "hello-world"

### Live Preview

The preview panel uses `react-markdown` with `remark-gfm` to render Markdown in real-time as you type. It shows:
- Post title and excerpt
- Author and date metadata
- Tags
- Rendered Markdown content

## Testing Checklist

- [ ] Create new post (publish)
- [ ] Create new post (draft)
- [ ] Edit existing post
- [ ] Change post slug
- [ ] Publish draft
- [ ] Unpublish post
- [ ] Delete post
- [ ] Filter posts by status
- [ ] Live preview functionality
- [ ] Form validation
- [ ] Error handling

## Future Enhancements

### Phase 2 Features (Not Yet Implemented)
- [ ] Rich text editor (Monaco or CodeMirror)
- [ ] Image upload with preview
- [ ] Drag-and-drop file upload
- [ ] Bulk operations (publish/delete multiple posts)
- [ ] Search and advanced filtering
- [ ] Post scheduling
- [ ] Revision history
- [ ] Auto-save drafts
- [ ] Markdown snippets library
- [ ] SEO preview

### Production Requirements
- [ ] Implement NextAuth.js
- [ ] Add role-based access control (admin, editor, viewer)
- [ ] Add audit logging
- [ ] Implement CSRF protection
- [ ] Add rate limiting
- [ ] Set up backup system
- [ ] Add deployment documentation

## Troubleshooting

### Admin pages not accessible
- Verify `NODE_ENV === 'development'`
- Check browser console for errors
- Ensure you're navigating to `/admin`

### Posts not saving
- Check file permissions on `content/` directories
- Verify `content/posts/` and `content/drafts/` exist
- Check server console for error messages

### Slug conflicts
- Each slug must be unique within its status (published/draft)
- Change the slug to a unique value
- Check existing files in `content/posts/` and `content/drafts/`

### Preview not updating
- Ensure JavaScript is enabled
- Check for React errors in browser console
- Try refreshing the page

## API Reference

### Server Actions

#### `createPostAction(formData: FormData)`
Creates a new published post.

#### `saveDraftAction(formData: FormData)`
Saves a post as a draft.

#### `updatePostAction(slug: string, status: 'published' | 'draft', formData: FormData)`
Updates an existing post.

#### `deletePostAction(slug: string, status: 'published' | 'draft')`
Deletes a post permanently.

#### `publishDraftAction(slug: string)`
Publishes a draft (moves from drafts to posts).

#### `unpublishPostAction(slug: string)`
Unpublishes a post (moves from posts to drafts).

### File Operations

See `src/lib/admin/file-ops.ts` for detailed documentation of file operation functions.

## Contributing

When adding features to the admin system:

1. Follow the existing design patterns
2. Maintain the brutalist aesthetic
3. Add proper error handling
4. Include loading states
5. Update this documentation
6. Add TypeScript types
7. Test all CRUD operations
