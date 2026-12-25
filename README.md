# Workspace organizer

A DSH sidebar plugin for people with many projects and conversations. It replaces the built-in `sidebar.workspaces` browser with a compact, folder-style workspace organizer while leaving the rest of the DSH window (New session, conversation, composer, settings) in place.

## Install

The package is published on npm as `dsh-workspace-collections`:

```sh
dsh plugin --profile <profile> add dsh-workspace-collections
```

Or use **Plugins → Discover** and search for **Workspace organizer / 工作区整理** once the entry is in your configured plugin index. To install directly from this checkout, use **Plugins → Add plugin** and select this directory.

Source and issues: https://github.com/llllishuo/dsh-workspace-collections

## Features

- **Folders for projects** — Create virtual folders and move projects into them from a project's `...` menu. New folders appear first, moving into a folder expands it, and folders, projects, and chats are collapsible; every collapse choice is remembered in the browser.
- **Pinned chats** — Pinned chats get a dedicated folded section at the top of the browser. They still keep their pin marker in search results.
- **Three views** — `Folders` (custom folders → projects → chats), `Paths` (projects nested by their registered directory paths), and `Chats` (all conversations grouped by date, or in one title-sorted list).
- **Long chat lists** — A project shows its five newest visible chats, then "Show … more" in batches. `View options` can collapse or expand all groups and hide/show/restrict archived chats.
- **Fast search** — The search box filters project, folder, and chat titles immediately, and also searches conversation messages on the Host (debounced) for content-only matches with snippets.
- **Compact by default** — Row height and typography are tighter than the stock browser; `View options → Row density` switches to comfortable rows.
- **Existing chat actions** — A chat's `...` menu and right-click menu are the shared DSH session menu: pin/unpin, rename, fork, copy ID, archive/unarchive, and any contributions from other plugins.
- **Project actions** — Project menus add a chat, move the project to a folder, rename it, or delete the registration. Folder menus rename or delete the folder (projects return to Unfiled).
- **Add project** — The `Add project` toolbar button uses the Host directory chooser, registers the directory, and opens a fresh chat in it.

## Usage

1. Enable **Workspace organizer** in **Plugins** and find it in the left sidebar.
2. The left sidebar now shows a search bar and three view buttons: **Folders**, **Paths**, **Chats**.
3. Use the folder-plus button to create a folder, the square-plus button to add a project, and the sliders button for view options.
4. Open any project's `...` (or right-click it) to manage it or move it into a folder. In **Folders**, projects without a folder live under **Unfiled**.
5. Use the chat's `...` or right-click for the full DSH session menu.

## Notes and limits

- The organizer only replaces the sidebar browsing region. The New session row, the conversation workspace picker, and all other DSH surfaces are unchanged.
- Folder assignments, folder names, collapse state, view mode, sort order, density, and the archived filter are stored in this browser profile (`localStorage` key `dsh.workspaceCollections.v1`). They are not synced between machines or DSH profiles.
- The sidebar's built-in "show more by active session" behavior, drag reordering, hover cards, and the per-row quick pin/archive buttons are intentionally replaced by the organizer's fixed five-chat window, menu actions, and compact rows. Drag reordering is not implemented in this version.
- Message-content search uses the Host session-search provider and appears under **Message matches** when that provider is enabled. If a profile disables the session-query index (as this Desktop profile currently does), the field still filters project, folder, and chat titles and IDs immediately, and simply produces no message-match section.
- The plugin's project delete follows the DSH Workspace delete semantics: it removes only the registration; files and conversation logs remain on disk.
- Disabling the plugin removes the replacement and the built-in workspace browser returns. The organizer's local layout data is kept.
- Project paths use the Host's registered canonical paths; the plugin does not scan directories or resolve symlink aliases.
- Compatibility: DSH `>=0.2.2-rc.5 <0.3.0` (tested on `0.2.2-rc.5`), web/desktop client profile.
