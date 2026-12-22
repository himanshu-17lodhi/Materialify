# Materialify

An Obsidian plugin that brings the built-in **Material Icon Theme** directly to your file explorer, tabs, inline titles, and bookmarks—no external icon pack downloads or manual setup required.

## Features

- **Built-in Material Icon Pack:** Pre-bundled icons that work out of the box with zero `.zip` extraction or vault folder clutter.
- **Automatic Folder & File Icons:** Automatically applies Material-style icons across your file explorer and refreshes on create/rename events.
- **Custom Icon Rules:** Define rules to assign icons based on file/folder paths or patterns.
- **Frontmatter Support:** Set note icons directly from a configurable YAML frontmatter property (e.g. `icon`).
- **UI Integration:** Supports icons in the **File Explorer**, **Tab Headers**, **Inline Titles**, **Bookmarks**, and **Outline**.
- **Icon Picker Modal:** Right-click any file or folder and choose **Change icon** to override its icon, or **Remove icon** to reset it.

## Installation

### Manual Installation
1. Download `main.js`, `manifest.json`, and `styles.css` from the latest GitHub Release.
2. Create a folder at `<your-vault>/.obsidian/plugins/materialify/`.
3. Copy the downloaded files into that folder.
4. Reload Obsidian and enable **Materialify** under **Settings → Community Plugins**.

## Usage

- **Right-click menu:** Right-click a file or folder → **Change icon** to pick a Material icon manually, or **Remove icon** to revert to the automatic icon.
- **Frontmatter:** Enable **Use icon in frontmatter** in settings, then add your configured field (default: `icon`) to a note's frontmatter.
- **Settings:** Customize icon size, margins, frontmatter field name, tab/title display, and internal plugin integration.

## Development

```bash
# Install dependencies
pnpm install

# Run checks & tests
pnpm lint
pnpm typecheck
pnpm test:run

# Build production bundle into ./dist
pnpm build
```

Release Outputs
Building produces the Obsidian plugin bundle in ./dist/:

```bash 
main.js
manifest.json
styles.css
```

### How to Add It on GitHub (No Local Clone Needed)
1. Go to the root of your **Materialify** repository on GitHub.
2. Click **Add file → Create new file**.
3. Name the file `README.md`, paste the content above, and click **Commit changes...** directly to `main`.
