window.__ModuleLoader__.load({
  id: 'dsh-workspace-collections',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const { Fragment, useEffect, useMemo, useRef, useState } = React;

    const NS = 'workspaceCollections';
    const STORAGE_KEY = 'dsh.workspaceCollections.v1';
    const ROW_BASE = 5;
    const ROW_STEP = 10;
    const BUCKET_BASE = 5;
    const SEARCH_RESULT_LIMIT = 50;
    const SEARCH_DEBOUNCE_MS = 250;
    const UNFILED_KEY = '__unfiled__';
    const UNGROUPED_KEY = '__ungrouped__';
    const BUCKET_KEYS = ['today', 'yesterday', 'week', 'month', 'older', 'all'];
    const EMPTY_LIST = [];
    const EMPTY_MAP = new Map();
    const EMPTY_SEARCH = { query: '', status: 'idle', items: [], hasMore: false };

    const EN = {
      newSession: 'New session',
      untitled: 'Untitled',
      searchPlaceholder: 'Search projects and chats',
      searchAria: 'Search projects and chats',
      clearSearch: 'Clear search',
      newFolder: 'New folder',
      addProject: 'Add project',
      addProjectAria: 'Add project',
      viewOptions: 'View options',
      folders: 'Folders',
      paths: 'Paths',
      chats: 'Chats',
      viewModesAria: 'Workspace view',
      pinned: 'Pinned',
      projects: 'Projects',
      unfiled: 'Unfiled',
      ungrouped: 'Ungrouped',
      project: 'Project',
      rename: 'Rename',
      delete: 'Delete',
      deleteProject: 'Delete project',
      deleteFolderTitle: 'Delete folder?',
      deleteFolderMessage: 'The folder is removed; its projects stay and move to Unfiled.',
      deleteProjectTitle: 'Delete project?',
      deleteProjectMessage: 'Only the project registration is removed. Files and chat logs stay on disk.',
      renameFolder: 'Rename folder',
      folderName: 'Folder name',
      renameProject: 'Rename project',
      projectName: 'Project name',
      create: 'Create',
      save: 'Save',
      cancel: 'Cancel',
      confirmDelete: 'Delete',
      moveToFolder: 'Move to folder',
      newFolderEllipsis: 'New folder…',
      newChatInProject: 'New chat in this project',
      emptyTitle: 'No projects yet',
      emptyHint: 'Use Add project to register a directory.',
      noResults: 'No matches',
      noResultsHint: 'Try a different search.',
      noArchived: 'No archived chats',
      viewAll: 'View all chats',
      loading: 'Loading…',
      groupBy: 'Group by',
      sortChatsBy: 'Sort chats',
      newestFirst: 'Newest first',
      titleAsc: 'Title A–Z',
      rowDensity: 'Row density',
      compact: 'Compact',
      comfortable: 'Comfortable',
      archivedChats: 'Archived chats',
      hideArchived: 'Hide',
      showArchived: 'Show',
      onlyArchived: 'Only archived',
      collapseAll: 'Collapse all',
      expandAll: 'Expand all',
      showMore: 'Show {n} more',
      showLess: 'Show less',
      noChats: 'No chats yet',
      messageMatches: 'Message matches',
      results: '{n} results',
      refineSearch: 'Refine the search to see more.',
      archivedCannotOpen: 'Archived chats can\u2019t be opened. Unarchive it first.',
      restore: 'Restore',
      searchingMessages: 'Searching messages…',
      storageError: 'Could not save the organizer layout in this browser.',
      operationFailed: 'That didn\u2019t work: {message}',
      folderNameExists: 'A folder with that name already exists.',
      nameRequired: 'Enter a name.',
      addProjectFailed: 'Could not add the project: {message}',
      today: 'Today',
      yesterday: 'Yesterday',
      week: 'Previous 7 days',
      month: 'Previous 30 days',
      older: 'Older',
      allChats: 'All chats',
      collapse: 'Collapse',
      expand: 'Expand',
      moreActions: 'More actions',
      dismiss: 'Dismiss',
      workspacesAria: 'Projects and chats',
      signalAttention: 'A chat needs attention',
      signalRunning: 'A chat is active',
      signalDone: 'A chat has finished',
      pinnedShownAbove: 'Pinned chats are shown above.',
      renderError: 'Workspace organizer could not render. Disable it in Plugins to return to the standard sidebar.',
    };

    const ZH = {
      newSession: '新对话',
      untitled: '未命名',
      searchPlaceholder: '搜索项目和对话',
      searchAria: '搜索项目和对话',
      clearSearch: '清除搜索',
      newFolder: '新建文件夹',
      addProject: '添加项目',
      addProjectAria: '添加项目',
      viewOptions: '视图选项',
      folders: '文件夹',
      paths: '目录',
      chats: '对话',
      viewModesAria: '工作区视图',
      pinned: '置顶',
      projects: '项目',
      unfiled: '未归类',
      ungrouped: '未归属项目',
      project: '项目',
      rename: '重命名',
      delete: '删除',
      deleteProject: '删除项目',
      deleteFolderTitle: '删除文件夹？',
      deleteFolderMessage: '只会删除文件夹，里面的项目会保留并移入“未归类”。',
      deleteProjectTitle: '删除项目？',
      deleteProjectMessage: '只会移除项目登记，磁盘上的文件和对话日志都会保留。',
      renameFolder: '重命名文件夹',
      folderName: '文件夹名称',
      renameProject: '重命名项目',
      projectName: '项目名称',
      create: '创建',
      save: '保存',
      cancel: '取消',
      confirmDelete: '删除',
      moveToFolder: '移动到文件夹',
      newFolderEllipsis: '新建文件夹…',
      newChatInProject: '在此项目中新建对话',
      emptyTitle: '还没有项目',
      emptyHint: '点击“添加项目”选择一个目录。',
      noResults: '没有匹配结果',
      noResultsHint: '换个关键词试试。',
      noArchived: '没有已归档对话',
      viewAll: '查看全部对话',
      loading: '加载中…',
      groupBy: '分组方式',
      sortChatsBy: '对话排序',
      newestFirst: '最近更新',
      titleAsc: '按标题 A–Z',
      rowDensity: '行高',
      compact: '紧凑',
      comfortable: '宽松',
      archivedChats: '已归档对话',
      hideArchived: '隐藏',
      showArchived: '显示',
      onlyArchived: '只看已归档',
      collapseAll: '全部折叠',
      expandAll: '全部展开',
      showMore: '再显示 {n} 个',
      showLess: '收起',
      noChats: '暂无对话',
      messageMatches: '消息匹配',
      results: '{n} 个结果',
      refineSearch: '缩小搜索范围以查看更多结果。',
      archivedCannotOpen: '已归档对话无法打开，请先取消归档。',
      restore: '恢复',
      searchingMessages: '正在搜索消息…',
      storageError: '无法在当前浏览器保存整理结果。',
      operationFailed: '操作失败：{message}',
      folderNameExists: '已有同名文件夹。',
      nameRequired: '请输入名称。',
      addProjectFailed: '无法添加项目：{message}',
      today: '今天',
      yesterday: '昨天',
      week: '最近 7 天',
      month: '最近 30 天',
      older: '更早',
      allChats: '全部对话',
      collapse: '折叠',
      expand: '展开',
      moreActions: '更多操作',
      dismiss: '关闭',
      workspacesAria: '项目和对话',
      signalAttention: '有对话等待处理',
      signalRunning: '有对话进行中',
      signalDone: '有对话刚完成',
      pinnedShownAbove: '置顶对话显示在上方。',
      renderError: '工作区整理渲染失败。请在“插件”中停用它以恢复默认侧边栏。',
    };

    const CSS = `
.dso-root { --dso-row-h: 28px; --dso-font-size: 13px; position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; box-sizing: border-box; color: var(--dsw-alias-label-primary); font-size: var(--dso-font-size); line-height: 1.35; }
.dso-root.dso-comfortable { --dso-row-h: 32px; }
.dso-root:not(.dso-rail) { flex: none; max-height: 100vh; max-height: 100cqh; }
.dso-root.dso-rail { align-items: center; }
.dso-root *, .dso-root *::before, .dso-root *::after, .dso-modal-backdrop *, .dso-toast * { box-sizing: border-box; }
.dso-root button, .dso-modal button, .dso-toast button { font: inherit; color: inherit; cursor: pointer; }
.dso-root button { border: 0; background: transparent; padding: 0; }
.dso-root button:disabled { cursor: default; opacity: 0.55; }
.dso-root button:focus-visible, .dso-modal button:focus-visible, .dso-toast button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }

.dso-header { flex: none; display: flex; flex-direction: column; gap: 4px; padding: 0 0 4px; }
.dso-toolbar { display: flex; align-items: center; gap: 2px; height: 32px; }
.dso-search { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; position: relative; height: 28px; border-radius: 7px; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); padding: 0 4px 0 24px; }
.dso-search:focus-within { border-color: var(--dsw-alias-brand-primary); }
.dso-search-icon { position: absolute; left: 7px; top: 50%; transform: translateY(-50%); color: var(--dsw-alias-label-secondary); display: inline-flex; pointer-events: none; }
.dso-search-input { width: 100%; border: 0; outline: none; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; padding: 0; min-width: 0; height: 26px; }
.dso-search-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.8; }
.dso-search-clear { flex: none; width: 20px; height: 20px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); }
.dso-search-clear:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dso-icon-btn { flex: none; width: 24px; height: 24px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); }
.dso-icon-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dso-tabs { display: flex; align-items: center; gap: 2px; padding: 2px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); }
.dso-tab { flex: 1; min-width: 0; height: 22px; border-radius: 6px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); padding: 0 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dso-tab:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dso-tab.dso-tab-active { color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); font-weight: 600; }

.dso-list-area { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: visible; }
.dso-root:not(.dso-rail) .dso-list-area { display: block; overflow-x: hidden; overflow-y: auto; scrollbar-gutter: stable; padding: 0 2px 8px 0; }
@container scroll-state(scrollable: bottom) {
  .dso-root:not(.dso-rail) .dso-list-area { overflow-y: hidden; }
}

.dso-row { display: flex; align-items: center; width: 100%; min-height: var(--dso-row-h); border-radius: 6px; }
.dso-row:hover { background: var(--dsw-alias-bg-layer-2); }
.dso-row.dso-selected { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); }
.dso-row.dso-selected:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); }
.dso-row.dso-archived { opacity: 0.62; }
.dso-row-main { flex: 1 1 auto; min-width: 0; min-height: var(--dso-row-h); display: flex; align-items: center; gap: 6px; padding: 3px 4px 3px 4px; border-radius: 6px; text-align: left; color: inherit; }
.dso-row-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 0; }
.dso-title-line { min-height: 18px; display: flex; align-items: center; gap: 6px; min-width: 0; }
.dso-title { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dso-row.dso-selected .dso-title { font-weight: 600; }
.dso-context { flex: 0 1 auto; max-width: 42%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.dso-snippet { margin-top: 1px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; white-space: normal; overflow-wrap: anywhere; font-size: 11px; line-height: 15px; color: var(--dsw-alias-label-secondary); }
.dso-pin-mark { flex: none; display: inline-flex; align-items: center; color: var(--dsw-alias-label-secondary); opacity: 0.8; }
.dso-lead { flex: none; width: 14px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); }
.dso-row-tail { flex: none; display: flex; align-items: center; gap: 1px; padding-right: 2px; }
.dso-time { flex: none; font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; margin-left: 4px; }
.dso-more { flex: none; width: 22px; height: 22px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); opacity: 0; pointer-events: none; }
.dso-row:hover .dso-more, .dso-row:focus-within .dso-more { opacity: 1; pointer-events: auto; }
.dso-more:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
.dso-trailing { display: inline-flex; align-items: center; gap: 2px; color: var(--dsw-alias-label-secondary); flex: none; }
.dso-restore { flex: none; height: 22px; padding: 0 6px; border-radius: 5px; font-size: 11px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); }
.dso-restore:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); }

.dso-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; flex: none; }
.dso-dot-warn { background: var(--dsw-alias-state-warn-primary); }
.dso-dot-done { background: var(--dsw-alias-state-success-primary); }
.dso-spinner { display: inline-block; flex: none; width: 10px; height: 10px; border-radius: 50%; border: 1.6px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent); border-top-color: var(--dsw-alias-brand-primary); animation: dso-spin 0.9s linear infinite; }
@keyframes dso-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .dso-spinner { animation-duration: 2.4s; } }

.dso-group-main { font-weight: 500; }
.dso-group-row.dso-folder .dso-group-icon { color: var(--dsw-alias-brand-primary); opacity: 0.9; }
.dso-group-row.dso-folder.dso-current .dso-group-label { color: var(--dsw-alias-brand-primary); }
.dso-chev { flex: none; width: 12px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); }
.dso-group-icon { flex: none; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); }
.dso-group-label { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dso-group-signal { flex: none; display: inline-flex; align-items: center; justify-content: center; }
.dso-count { flex: none; height: 16px; min-width: 16px; padding: 0 5px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 10.5px; font-weight: 500; color: var(--dsw-alias-label-secondary); background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); }
.dso-group-tail { padding-right: 2px; }
.dso-row-action { flex: none; width: 22px; height: 22px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); opacity: 0; pointer-events: none; }
.dso-row:hover .dso-row-action, .dso-row:focus-within .dso-row-action { opacity: 1; pointer-events: auto; }
.dso-row-action:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
@media (hover: none) {
  .dso-more, .dso-row-action { opacity: 1; pointer-events: auto; }
}
.dso-hint { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); padding: 2px 4px 2px 8px; }
.dso-more-row { display: flex; align-items: center; gap: 4px; padding: 2px 0; }
.dso-more-rows-btn { height: 22px; padding: 0 6px; border-radius: 5px; font-size: 11px; color: var(--dsw-alias-brand-primary); }
.dso-more-rows-btn:hover { background: var(--dsw-alias-bg-layer-2); }
.dso-search-summary { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); padding: 2px 4px 5px; }
.dso-subhead { font-size: 11px; font-weight: 600; letter-spacing: 0.03em; color: var(--dsw-alias-label-secondary); padding: 8px 4px 3px; }

.dso-empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 28px 10px; color: var(--dsw-alias-label-secondary); }
.dso-empty-icon { display: inline-flex; opacity: 0.55; }
.dso-empty-title { font-size: 12.5px; color: var(--dsw-alias-label-primary); }
.dso-empty-hint { font-size: 11.5px; line-height: 1.5; max-width: 220px; }
.dso-empty-action { margin-top: 2px; height: 26px; padding: 0 10px; border-radius: 6px; font-size: 12px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); }
.dso-empty-action:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 19%, transparent); }
.dso-loading { padding: 24px 8px; text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12px; }

.dso-rail-actions { display: flex; flex-direction: column; align-items: center; gap: 4px; margin-bottom: 8px; }
.dso-rail .dso-icon-btn { width: 36px; height: 36px; border-radius: 10px; color: var(--dsw-alias-label-primary); }

.dso-modal-backdrop { position: fixed; inset: 0; z-index: 2147483000; display: flex; align-items: center; justify-content: center; padding: 16px; background: color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent); }
.dso-modal { width: min(360px, 100%); max-width: 100%; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; padding: 16px; box-shadow: 0 18px 48px color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent); font-family: inherit; font-size: 13px; }
.dso-modal-title { margin: 0 0 8px; font-size: 14px; font-weight: 600; line-height: 1.35; }
.dso-modal-message { margin: 0 0 10px; font-size: 12.5px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.dso-field { display: flex; flex-direction: column; gap: 5px; margin: 8px 0 2px; }
.dso-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.dso-input { width: 100%; height: 32px; border-radius: 7px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); padding: 0 8px; font: inherit; }
.dso-input:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
.dso-modal-error { margin: 8px 0 0; color: var(--dsw-alias-state-error-primary); font-size: 11.5px; line-height: 1.4; }
.dso-modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
.dso-btn { height: 30px; padding: 0 12px; border-radius: 7px; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-primary); font-size: 12px; }
.dso-btn:hover { background: var(--dsw-alias-bg-layer-2); }
.dso-btn-primary { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent); }
.dso-btn-primary:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); }
.dso-btn-danger { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, transparent); color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.dso-btn-danger:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 16%, transparent); }

.dso-toast { position: fixed; z-index: 2147483001; left: 50%; bottom: 24px; transform: translateX(-50%); display: flex; align-items: flex-start; gap: 8px; max-width: min(420px, calc(100vw - 32px)); padding: 9px 10px 9px 12px; border-radius: 10px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); box-shadow: 0 12px 36px color-mix(in srgb, var(--dsw-alias-label-primary) 20%, transparent); font-family: inherit; font-size: 12px; line-height: 1.45; }
.dso-toast.dso-toast-error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent); }
.dso-toast-text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.dso-toast-close { flex: none; width: 20px; height: 20px; border: 0; padding: 0; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); background: transparent; }
.dso-toast-close:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
`;

    function createObservable(initial) {
      let value = initial;
      const listeners = new Set();
      return {
        get: () => value,
        set: (next) => {
          const resolved = typeof next === 'function' ? next(value) : next;
          if (Object.is(resolved, value)) return;
          value = resolved;
          for (const listener of [...listeners]) listener();
        },
        subscribe: (listener) => {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }

    function useObservable(store) {
      const [value, setValue] = useState(() => store.get());
      useEffect(() => {
        const update = () => setValue(() => store.get());
        update();
        return store.subscribe(update);
      }, [store]);
      return value;
    }

    function defaultState() {
      return {
        version: 1,
        collections: [],
        assignments: {},
        collapsed: { projects: {}, collections: {}, buckets: {}, pinned: false },
        grouping: 'collections',
        sort: 'updated',
        density: 'compact',
        archived: 'default',
      };
    }

    function sanitizeCollapsed(input) {
      if (!input || typeof input !== 'object') return {};
      const result = {};
      for (const [key, value] of Object.entries(input)) {
        if (typeof value === 'boolean') result[key] = value;
      }
      return result;
    }

    function normalizeState(raw) {
      const base = defaultState();
      if (!raw || typeof raw !== 'object' || raw.version !== 1) return base;
      const collections = [];
      const seen = new Set();
      if (Array.isArray(raw.collections)) {
        for (const item of raw.collections) {
          if (!item || typeof item.id !== 'string' || typeof item.name !== 'string') continue;
          if (seen.has(item.id) || item.id.trim() === '' || item.name.trim() === '') continue;
          seen.add(item.id);
          collections.push({ id: item.id, name: item.name });
        }
      }
      const assignments = {};
      if (raw.assignments && typeof raw.assignments === 'object') {
        for (const [key, value] of Object.entries(raw.assignments)) {
          if (typeof key === 'string' && typeof value === 'string' && seen.has(value)) assignments[key] = value;
        }
      }
      const collapsedRaw = raw.collapsed && typeof raw.collapsed === 'object' ? raw.collapsed : {};
      return {
        version: 1,
        collections,
        assignments,
        collapsed: {
          projects: sanitizeCollapsed(collapsedRaw.projects),
          collections: sanitizeCollapsed(collapsedRaw.collections),
          buckets: sanitizeCollapsed(collapsedRaw.buckets),
          pinned: collapsedRaw.pinned === true,
        },
        grouping: ['collections', 'path', 'flat'].includes(raw.grouping) ? raw.grouping : base.grouping,
        sort: ['updated', 'name'].includes(raw.sort) ? raw.sort : base.sort,
        density: raw.density === 'comfortable' ? 'comfortable' : 'compact',
        archived: ['default', 'show', 'only'].includes(raw.archived) ? raw.archived : 'default',
      };
    }

    function loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
          || window.localStorage.getItem('dsh.workspaceOrganizer.v1');
        if (!raw) return defaultState();
        return normalizeState(JSON.parse(raw));
      } catch {
        return defaultState();
      }
    }

    function saveState(state) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
      } catch {
        return false;
      }
    }

    function nextCollectionId(collections) {
      const used = new Set(collections.map((item) => item.id));
      let id;
      do {
        id = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      } while (used.has(id));
      return id;
    }

    function messageOf(error) {
      if (error === null || error === undefined) return '';
      if (typeof error === 'string') return error;
      if (typeof error.message === 'string' && error.message !== '') return error.message;
      try { return JSON.stringify(error); } catch { return String(error); }
    }

    function basenameOf(path) {
      if (typeof path !== 'string') return '';
      const clean = path.replace(/[\\/]+$/, '');
      if (clean === '') return path;
      const parts = clean.split(/[\\/]/);
      return parts[parts.length - 1] || clean;
    }

    function workspaceTitleOf(workspace, t) {
      const stored = typeof workspace.title === 'string' ? workspace.title.trim() : '';
      return stored || basenameOf(workspace.path) || t('project');
    }

    function sessionTitleOf(summary, t) {
      if (summary.blank) return t('newSession');
      const stored = typeof summary.title === 'string' ? summary.title.trim() : '';
      return stored || t('untitled');
    }

    function sessionRawTitle(summary) {
      const stored = typeof summary.title === 'string' ? summary.title.trim() : '';
      return stored || summary.displayTitle || summary.id || '';
    }

    function compareByTitle(a, b) {
      return sessionRawTitle(a).localeCompare(sessionRawTitle(b), undefined, { numeric: true, sensitivity: 'base' });
    }

    function sortSessions(input, sort) {
      return [...input].sort((a, b) => {
        if (a.blank !== b.blank) return a.blank ? -1 : 1;
        if (sort === 'name') {
          const compared = compareByTitle(a, b);
          if (compared !== 0) return compared;
        }
        if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
        return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
      });
    }

    function relativeTime(timestamp) {
      if (!timestamp) return '';
      try {
        const now = Date.now();
        const diff = Math.max(0, now - timestamp);
        const format = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto', style: 'narrow' });
        if (diff < 60_000) return format.format(0, 'second');
        if (diff < 3_600_000) return format.format(-Math.round(diff / 60_000), 'minute');
        if (diff < 86_400_000) return format.format(-Math.round(diff / 3_600_000), 'hour');
        if (diff < 7 * 86_400_000) return format.format(-Math.round(diff / 86_400_000), 'day');
        return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(timestamp));
      } catch {
        return '';
      }
    }

    function fullDate(timestamp) {
      if (!timestamp) return '';
      try {
        return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(timestamp));
      } catch {
        return '';
      }
    }

    function startOfDay(timestamp) {
      const date = new Date(timestamp);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    }

    function bucketOf(timestamp) {
      const today = startOfDay(Date.now());
      const day = startOfDay(timestamp);
      const days = Math.round((today - day) / 86_400_000);
      if (days <= 0) return 'today';
      if (days === 1) return 'yesterday';
      if (days <= 7) return 'week';
      if (days <= 30) return 'month';
      return 'older';
    }

    function folderPath(path) {
      const windows = /^[A-Za-z]:[/\\]/.test(path) || path.startsWith('\\\\');
      return (windows ? path.replaceAll('\\', '/') : path).replace(/\/+$/, '');
    }

    function owningParentFolder(path, parents) {
      const child = folderPath(path);
      let owner;
      let length = -1;
      for (const parent of parents) {
        const root = folderPath(parent);
        if (root.length > length && child !== root && child.startsWith(root + '/')) {
          owner = parent;
          length = root.length;
        }
      }
      return owner;
    }

    const ICONS = {
      search: () => [
        h('circle', { key: 'c', cx: 7, cy: 7, r: 4.5 }),
        h('path', { key: 'p', d: 'M10.5 10.5 14 14' }),
      ],
      plus: () => [
        h('path', { key: 'v', d: 'M8 3v10' }),
        h('path', { key: 'h', d: 'M3 8h10' }),
      ],
      x: () => [
        h('path', { key: 'a', d: 'M4 4l8 8' }),
        h('path', { key: 'b', d: 'M12 4l-8 8' }),
      ],
      chevronRight: () => h('path', { d: 'M6 3.5 10.5 8 6 12.5' }),
      chevronDown: () => h('path', { d: 'M3.5 6 8 10.5 12.5 6' }),
      folder: () => h('path', { d: 'M2 4.6A1.6 1.6 0 0 1 3.6 3h2.8l1.6 1.8h4.4A1.6 1.6 0 0 1 14 6.4v5A1.6 1.6 0 0 1 12.4 13H3.6A1.6 1.6 0 0 1 2 11.4z' }),
      folderPlus: () => [
        h('path', { key: 'f', d: 'M2 4.6A1.6 1.6 0 0 1 3.6 3h2.8l1.6 1.8h4.4A1.6 1.6 0 0 1 14 6.4v5A1.6 1.6 0 0 1 12.4 13H3.6A1.6 1.6 0 0 1 2 11.4z' }),
        h('path', { key: 'v', d: 'M8 7v4' }),
        h('path', { key: 'h', d: 'M6 9h4' }),
      ],
      squarePlus: () => [
        h('rect', { key: 'r', x: 2.2, y: 2.2, width: 11.6, height: 11.6, rx: 2.2 }),
        h('path', { key: 'v', d: 'M8 5v6' }),
        h('path', { key: 'h', d: 'M5 8h6' }),
      ],
      sliders: () => [
        h('path', { key: 'a', d: 'M2.5 4h11' }),
        h('path', { key: 'b', d: 'M2.5 8h11' }),
        h('path', { key: 'c', d: 'M2.5 12h11' }),
        h('circle', { key: 'd', cx: 5.5, cy: 4, r: 1.2, fill: 'currentColor', stroke: 'none' }),
        h('circle', { key: 'e', cx: 10, cy: 8, r: 1.2, fill: 'currentColor', stroke: 'none' }),
        h('circle', { key: 'f', cx: 6.5, cy: 12, r: 1.2, fill: 'currentColor', stroke: 'none' }),
      ],
      more: () => [
        h('circle', { key: 'a', cx: 3.5, cy: 8, r: 1.15, fill: 'currentColor', stroke: 'none' }),
        h('circle', { key: 'b', cx: 8, cy: 8, r: 1.15, fill: 'currentColor', stroke: 'none' }),
        h('circle', { key: 'c', cx: 12.5, cy: 8, r: 1.15, fill: 'currentColor', stroke: 'none' }),
      ],
      pin: () => [
        h('path', { key: 'a', d: 'M6 2.5h4l-.7 3.2 1.7 1.6v1H5v-1l1.7-1.6z' }),
        h('path', { key: 'b', d: 'M8 8.3V14' }),
      ],
      calendar: () => [
        h('rect', { key: 'r', x: 2, y: 3.5, width: 12, height: 10.5, rx: 1.6 }),
        h('path', { key: 'l', d: 'M2 6.8h12' }),
        h('path', { key: 'a', d: 'M5 2v3' }),
        h('path', { key: 'b', d: 'M11 2v3' }),
      ],
    };

    function Icon({ name, size = 16 }) {
      const draw = ICONS[name] || ICONS.folder;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, draw());
    }

    function SessionRow({
      session, label, context, snippet, depth, selected, archived, visual, pinned,
      showContext, onOpen, onMenu, onContextMenu, onRestore, t, renderSlot,
    }) {
      let leading = null;
      if (!archived) {
        if (visual === 'attention') {
          leading = h('span', { className: 'dso-dot dso-dot-warn', title: t('signalAttention') });
        } else if (visual === 'running') {
          leading = h('span', { className: 'dso-spinner', title: t('signalRunning') });
        } else if (visual === 'done') {
          leading = h('span', { className: 'dso-dot dso-dot-done', title: t('signalDone') });
        } else if (typeof renderSlot === 'function') {
          leading = renderSlot('sidebar.session.row.leading', { sessionId: session.id });
        }
      }
      let trailing = null;
      if (!session.blank && typeof renderSlot === 'function') {
        trailing = renderSlot('sidebar.session.row.trailing', { sessionId: session.id });
      }
      const classes = 'dso-row' + (selected ? ' dso-selected' : '') + (archived ? ' dso-archived' : '');
      return h('div', { className: classes, onContextMenu }, [
        h('button', {
          key: 'main',
          type: 'button',
          className: 'dso-row-main',
          style: { paddingLeft: (8 + depth * 14) + 'px' },
          onClick: onOpen,
          title: label,
          'aria-current': selected ? 'true' : undefined,
          onKeyDown: (event) => {
            if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
              onMenu(event, true);
            }
          },
        }, [
          h('span', { key: 'lead', className: 'dso-lead' }, leading),
          h('span', { key: 'text', className: 'dso-row-text' }, [
            h('span', { key: 'line', className: 'dso-title-line' }, [
              h('span', { key: 'title', className: 'dso-title' }, label),
              showContext && context ? h('span', { key: 'context', className: 'dso-context', title: context }, context) : null,
              pinned ? h('span', { key: 'pin', className: 'dso-pin-mark', title: t('pinned') }, h(Icon, { name: 'pin', size: 10 })) : null,
            ]),
            snippet ? h('span', { key: 'snippet', className: 'dso-snippet' }, snippet) : null,
          ]),
        ]),
        h('span', { key: 'tail', className: 'dso-row-tail' }, [
          !session.blank ? h('span', { key: 'time', className: 'dso-time', title: fullDate(session.updatedAt) }, relativeTime(session.updatedAt)) : null,
          trailing ? h('span', { key: 'trailing', className: 'dso-trailing' }, trailing) : null,
          archived && onRestore ? h('button', {
            key: 'restore',
            type: 'button',
            className: 'dso-restore',
            onClick: (event) => { event.stopPropagation(); onRestore(); },
          }, t('restore')) : null,
          h('button', {
            key: 'more',
            type: 'button',
            className: 'dso-more',
            title: t('moreActions'),
            'aria-label': t('moreActions') + ': ' + label,
            onClick: (event) => onMenu(event, true),
          }, h(Icon, { name: 'more', size: 14 })),
        ]),
      ]);
    }

    function GroupRow({
      depth, expanded, icon, label, count, signal, onToggle, onContextMenu, actions, t, className,
    }) {
      let signalNode = null;
      if (signal) {
        const title = signal === 'attention' ? t('signalAttention') : signal === 'running' ? t('signalRunning') : t('signalDone');
        signalNode = h('span', { className: 'dso-group-signal', title }, signal === 'running'
          ? h('span', { className: 'dso-spinner' })
          : h('span', { className: 'dso-dot ' + (signal === 'attention' ? 'dso-dot-warn' : 'dso-dot-done') }));
      }
      return h('div', { className: 'dso-row dso-group-row' + (className ? ' ' + className : ''), onContextMenu }, [
        h('button', {
          key: 'main',
          type: 'button',
          className: 'dso-row-main dso-group-main',
          style: { paddingLeft: (8 + depth * 14) + 'px' },
          onClick: onToggle,
          'aria-expanded': expanded,
          title: label,
        }, [
          h('span', { key: 'chev', className: 'dso-chev' }, h(Icon, { name: expanded ? 'chevronDown' : 'chevronRight', size: 12 })),
          h('span', { key: 'icon', className: 'dso-group-icon' }, h(Icon, { name: icon || 'folder', size: 15 })),
          h('span', { key: 'label', className: 'dso-group-label' }, label),
          signalNode ? h(Fragment, { key: 'signal' }, signalNode) : null,
          count !== undefined && count !== null ? h('span', { key: 'count', className: 'dso-count' }, String(count)) : null,
        ]),
        actions ? h('span', { key: 'tail', className: 'dso-row-tail dso-group-tail' }, actions) : null,
      ]);
    }

    function MoreRows({ depth, remaining, canLess, onMore, onLess, t }) {
      const buttons = [];
      if (remaining > 0) {
        buttons.push(h('button', {
          key: 'more',
          type: 'button',
          className: 'dso-more-rows-btn',
          onClick: onMore,
        }, t('showMore', { n: Math.min(ROW_STEP, remaining) })));
      }
      if (canLess) {
        buttons.push(h('button', {
          key: 'less',
          type: 'button',
          className: 'dso-more-rows-btn',
          onClick: onLess,
        }, t('showLess')));
      }
      if (buttons.length === 0) return null;
      return h('div', { className: 'dso-more-row', style: { paddingLeft: (8 + depth * 14) + 'px' } }, buttons);
    }

    function EmptyState({ title, hint, actionLabel, onAction, icon, t }) {
      return h('div', { className: 'dso-empty' }, [
        h('span', { key: 'icon', className: 'dso-empty-icon' }, h(Icon, { name: icon || 'folder', size: 26 })),
        h('div', { key: 'title', className: 'dso-empty-title' }, title),
        hint ? h('div', { key: 'hint', className: 'dso-empty-hint' }, hint) : null,
        actionLabel && onAction ? h('button', { key: 'action', type: 'button', className: 'dso-empty-action', onClick: onAction }, actionLabel) : null,
      ]);
    }

    function DialogHost({ dialog, t, closeDialog, updateOrganizer, organizer, workspaceApi }) {
      const isCreate = dialog.kind === 'new-collection';
      const isRenameFolder = dialog.kind === 'rename-collection';
      const isDeleteFolder = dialog.kind === 'delete-collection';
      const isRenameProject = dialog.kind === 'rename-workspace';
      const isDeleteProject = dialog.kind === 'delete-workspace';
      const needsInput = isCreate || isRenameFolder || isRenameProject;
      const isDelete = isDeleteFolder || isDeleteProject;
      const initialName = isRenameFolder
        ? (typeof dialog.name === 'string' ? dialog.name : '')
        : isRenameProject
          ? (typeof dialog.title === 'string' ? dialog.title : '')
          : '';
      const [name, setName] = useState(initialName);
      const [error, setError] = useState('');
      const [busy, setBusy] = useState(false);
      const inputRef = useRef(null);
      const cardRef = useRef(null);

      const title = isCreate
        ? t('newFolder')
        : isRenameFolder
          ? t('renameFolder')
          : isDeleteFolder
            ? t('deleteFolderTitle')
            : isRenameProject
              ? t('renameProject')
              : t('deleteProjectTitle');
      const message = isDeleteFolder
        ? t('deleteFolderMessage')
        : isDeleteProject
          ? t('deleteProjectMessage')
          : '';
      const fieldLabel = isCreate || isRenameFolder ? t('folderName') : t('projectName');
      const confirmLabel = isDelete ? t('confirmDelete') : isCreate ? t('create') : t('save');

      useEffect(() => {
        if (inputRef.current && typeof inputRef.current.focus === 'function') {
          inputRef.current.focus();
          if (typeof inputRef.current.select === 'function') inputRef.current.select();
        }
      }, []);

      useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            if (!busy) closeDialog();
            return;
          }
          if (event.key !== 'Tab') return;
          const card = cardRef.current;
          if (!card) return;
          const focusables = Array.from(card.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], select, textarea, [tabindex]:not([tabindex="-1"])'));
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
      }, [busy, closeDialog]);

      const submit = async (event) => {
        if (event) event.preventDefault();
        if (busy) return;
        setError('');
        if (isCreate || isRenameFolder) {
          const value = name.trim();
          if (value === '') {
            setError(t('nameRequired'));
            return;
          }
          const current = organizer.get();
          const duplicate = current.collections.some((item) => item.id !== dialog.collectionId
            && item.name.trim().toLowerCase() === value.toLowerCase());
          if (duplicate) {
            setError(t('folderNameExists'));
            return;
          }
          if (isCreate) {
            const id = nextCollectionId(current.collections);
            const nextCollections = [{ id, name: value }, ...current.collections];
            const nextAssignments = { ...current.assignments };
            if (typeof dialog.assignWorkspaceId === 'string') nextAssignments[dialog.assignWorkspaceId] = id;
            updateOrganizer((previous) => ({
              ...previous,
              collections: nextCollections,
              assignments: nextAssignments,
              grouping: 'collections',
              collapsed: {
                ...previous.collapsed,
                collections: { ...previous.collapsed.collections, [id]: false },
              },
            }));
            closeDialog();
            return;
          }
          updateOrganizer((previous) => ({
            ...previous,
            collections: previous.collections.map((item) => item.id === dialog.collectionId ? { ...item, name: value } : item),
          }));
          closeDialog();
          return;
        }
        if (isDeleteFolder) {
          updateOrganizer((previous) => {
            const assignments = {};
            for (const [workspaceId, collectionId] of Object.entries(previous.assignments)) {
              if (collectionId !== dialog.collectionId) assignments[workspaceId] = collectionId;
            }
            const collections = { ...previous.collapsed.collections };
            delete collections[dialog.collectionId];
            return {
              ...previous,
              collections: previous.collections.filter((item) => item.id !== dialog.collectionId),
              assignments,
              collapsed: { ...previous.collapsed, collections },
            };
          });
          closeDialog();
          return;
        }
        if (isRenameProject) {
          const value = name.trim();
          if (value === '') {
            setError(t('nameRequired'));
            return;
          }
          if (value === (dialog.title || '')) {
            closeDialog();
            return;
          }
          setBusy(true);
          try {
            await workspaceApi.rename(dialog.workspaceId, value);
            closeDialog();
          } catch (reason) {
            setError(t('operationFailed', { message: messageOf(reason) }));
          } finally {
            setBusy(false);
          }
          return;
        }
        if (isDeleteProject) {
          setBusy(true);
          try {
            await workspaceApi.delete(dialog.workspaceId);
            updateOrganizer((previous) => {
              const assignments = { ...previous.assignments };
              delete assignments[dialog.workspaceId];
              const projects = { ...previous.collapsed.projects };
              delete projects[dialog.workspaceId];
              return {
                ...previous,
                assignments,
                collapsed: { ...previous.collapsed, projects },
              };
            });
            closeDialog();
          } catch (reason) {
            setError(t('operationFailed', { message: messageOf(reason) }));
          } finally {
            setBusy(false);
          }
        }
      };

      return ReactDOM.createPortal(
        h('div', {
          className: 'dso-modal-backdrop',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget && !busy) closeDialog();
          },
        }, h('div', {
          ref: cardRef,
          className: 'dso-modal',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'dso-dialog-title',
          'aria-describedby': message ? 'dso-dialog-message' : undefined,
        }, h('form', { onSubmit: submit }, [
          h('h2', { key: 'title', id: 'dso-dialog-title', className: 'dso-modal-title' }, title),
          message ? h('p', { key: 'message', id: 'dso-dialog-message', className: 'dso-modal-message' }, message) : null,
          needsInput ? h('div', { key: 'field', className: 'dso-field' }, [
            h('label', { key: 'label', htmlFor: 'dso-dialog-name', className: 'dso-label' }, fieldLabel),
            h('input', {
              key: 'input',
              ref: inputRef,
              id: 'dso-dialog-name',
              type: 'text',
              className: 'dso-input',
              value: name,
              maxLength: 120,
              autoComplete: 'off',
              spellCheck: false,
              disabled: busy,
              onChange: (event) => setName(event.target.value),
            }),
          ]) : null,
          error ? h('p', { key: 'error', className: 'dso-modal-error', role: 'alert' }, error) : null,
          h('div', { key: 'actions', className: 'dso-modal-actions' }, [
            h('button', {
              key: 'cancel',
              type: 'button',
              className: 'dso-btn',
              disabled: busy,
              onClick: closeDialog,
            }, t('cancel')),
            h('button', {
              key: 'confirm',
              type: 'submit',
              className: 'dso-btn ' + (isDelete ? 'dso-btn-danger' : 'dso-btn-primary'),
              disabled: busy,
            }, busy ? t('loading') : confirmLabel),
          ]),
        ]))),
        document.body,
      );
    }

    function ToastHost({ toast, t, onDismiss }) {
      if (!toast) return null;
      return ReactDOM.createPortal(
        h('div', {
          className: 'dso-toast' + (toast.tone === 'error' ? ' dso-toast-error' : ''),
          role: 'status',
          'aria-live': 'polite',
        }, [
          h('span', { key: 'text', className: 'dso-toast-text' }, toast.message),
          h('button', {
            key: 'close',
            type: 'button',
            className: 'dso-toast-close',
            title: t('dismiss'),
            'aria-label': t('dismiss'),
            onClick: onDismiss,
          }, h(Icon, { name: 'x', size: 12 })),
        ]),
        document.body,
      );
    }

    function dialogKey(dialog) {
      if (!dialog) return '';
      return [dialog.kind, dialog.collectionId || '', dialog.workspaceId || '', dialog.assignWorkspaceId || ''].join(':');
    }

    class OrganizerBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }

      static getDerivedStateFromError(error) {
        return { error };
      }

      componentDidCatch(error) {
        console.error('workspace-collections: render failed', error);
      }

      render() {
        if (this.state.error) {
          const translate = typeof this.props.t === 'function' ? this.props.t : null;
          const message = translate
            ? translate('renderError')
            : 'Workspace organizer could not render. Disable it in Plugins to return to the standard sidebar.';
          return h('div', {
            role: 'alert',
            style: {
              padding: '24px 12px',
              color: 'var(--dsw-alias-label-secondary)',
              fontSize: '12px',
              lineHeight: '1.5',
              textAlign: 'center',
            },
          }, message);
        }
        return this.props.children;
      }
    }

    function WorkspaceOrganizer(props) {
      const {
        wide = true,
        expandSidebar,
        t: translate,
        useSessions,
        useSessionStatus,
        useWorkspaces,
        usePanelInfo,
        useSectionScroller,
        renderSlot,
        organizer,
        updateOrganizer,
        dialogs,
        toastStore,
        pushToast,
        uiWorkspace,
        workspaceApi,
        searchSessions,
        openMenu,
      } = props;

      const t = typeof translate === 'function'
        ? translate
        : (key, values) => {
          let text = EN[key] || ZH[key] || key;
          if (values) {
            for (const [name, value] of Object.entries(values)) {
              text = text.split('{' + name + '}').join(String(value));
            }
          }
          return text;
        };
      const wideMode = wide !== false;

      const state = useObservable(organizer);
      const dialog = useObservable(dialogs);
      const toast = useObservable(toastStore);
      const list = useSessions((snapshot) => snapshot);
      const statuses = useSessionStatus((snapshot) => snapshot);
      const workspaceSnap = useWorkspaces((snapshot) => snapshot);
      const panelActive = typeof usePanelInfo === 'function'
        ? usePanelInfo((info) => info.activePanelId !== null)
        : false;
      const sectionScroller = typeof useSectionScroller === 'function' ? useSectionScroller() : null;
      const bindScrollerRef = sectionScroller && typeof sectionScroller.bindScrollerRef === 'function'
        ? sectionScroller.bindScrollerRef
        : undefined;

      const [query, setQuery] = useState('');
      const [extra, setExtra] = useState({});
      const [contentSearch, setContentSearch] = useState(EMPTY_SEARCH);
      const [adding, setAdding] = useState(false);
      const [focusSearchPending, setFocusSearchPending] = useState(false);
      const searchInputRef = useRef(null);

      const workspaceItems = workspaceSnap.items || EMPTY_LIST;
      const statusMap = statuses || EMPTY_MAP;
      const trimmedQuery = query.trim();

      const currentSessionId = useMemo(() => {
        if (panelActive) return undefined;
        for (const summary of Object.values(list.byId)) {
          if (summary && summary.retainedBy && (summary.retainedBy.mainView || 0) > 0) return summary.id;
        }
        return undefined;
      }, [list, panelActive]);

      const titleByProject = useMemo(
        () => new Map(workspaceItems.map((workspace) => [workspace.workspaceId, workspaceTitleOf(workspace, t)])),
        [workspaceItems, t],
      );

      const data = useMemo(() => {
        const archivedSet = new Set(workspaceSnap.archivedSessionIds || EMPTY_LIST);
        const pinnedSet = new Set(workspaceSnap.pinnedSessionIds || EMPTY_LIST);
        const archivedFilter = state.archived;
        const isVisible = (summary) => {
          if (!summary || summary.origin === 'subagent') return false;
          if (summary.blank && summary.id !== currentSessionId) return false;
          if (archivedFilter === 'default') return !archivedSet.has(summary.id);
          if (archivedFilter === 'only') return archivedSet.has(summary.id);
          return true;
        };
        const visible = [];
        for (const id of list.ids) {
          const summary = list.byId[id];
          if (summary && isVisible(summary)) visible.push(summary);
        }
        const byIdVisible = new Map(visible.map((summary) => [summary.id, summary]));
        const projectOf = new Map();
        const sessionsByProject = new Map();
        for (const workspace of workspaceItems) {
          const members = [];
          for (const id of workspace.sessionIds) {
            if (!projectOf.has(id)) projectOf.set(id, workspace.workspaceId);
            const summary = list.byId[id];
            if (summary && isVisible(summary)) members.push(summary);
          }
          sessionsByProject.set(workspace.workspaceId, sortSessions(members, state.sort));
        }
        const ungrouped = [];
        for (const summary of visible) {
          if (!projectOf.has(summary.id)) ungrouped.push(summary);
        }
        const sortedUngrouped = sortSessions(ungrouped, state.sort);
        const pinnedVisible = [];
        for (const id of workspaceSnap.pinnedSessionIds || EMPTY_LIST) {
          const summary = list.byId[id];
          if (summary && !summary.blank && !archivedSet.has(id) && isVisible(summary)) pinnedVisible.push(summary);
        }
        const pinnedSectionIds = new Set(pinnedVisible.map((summary) => summary.id));
        const folders = new Map(state.collections.map((folder) => [folder.id, folder]));
        const folderOfProject = new Map();
        for (const workspace of workspaceItems) {
          const folderId = state.assignments[workspace.workspaceId];
          if (folderId && folders.has(folderId)) folderOfProject.set(workspace.workspaceId, folderId);
        }
        return {
          archivedSet,
          pinnedSet,
          visible,
          byIdVisible,
          projectOf,
          sessionsByProject,
          ungrouped: sortedUngrouped,
          pinnedVisible,
          pinnedSectionIds,
          folderOfProject,
        };
      }, [list, workspaceItems, currentSessionId, state.archived, state.sort, state.collections, state.assignments, workspaceSnap.archivedSessionIds, workspaceSnap.pinnedSessionIds]);

      const search = useMemo(() => {
        if (trimmedQuery === '') return { metadata: [], content: [], metadataHasMore: false, contentHasMore: false, total: 0 };
        const q = trimmedQuery.toLowerCase();
        const projectMatches = new Map();
        for (const workspace of workspaceItems) {
          const folderId = data.folderOfProject.get(workspace.workspaceId);
          const folderName = folderId === undefined
            ? ''
            : (state.collections.find((item) => item.id === folderId)?.name || '').toLowerCase();
          const title = (workspace.title || '').toLowerCase();
          const path = (workspace.path || '').toLowerCase();
          projectMatches.set(workspace.workspaceId, title.includes(q) || path.includes(q) || folderName.includes(q));
        }
        const matches = [];
        for (const summary of data.visible) {
          if (summary.blank) continue;
          const projectId = data.projectOf.get(summary.id);
          const projectTitle = projectId === undefined ? '' : (titleByProject.get(projectId) || '');
          const haystack = [summary.title || '', summary.displayTitle || '', summary.id || '', summary.cwd || '', projectTitle].join('\n').toLowerCase();
          if (haystack.includes(q) || (projectId !== undefined && projectMatches.get(projectId))) matches.push(summary);
        }
        const sortedMatches = sortSessions(matches, state.sort);
        const metadata = sortedMatches.slice(0, SEARCH_RESULT_LIMIT);
        const metadataIds = new Set(matches.map((summary) => summary.id));
        const content = [];
        if (contentSearch.query === trimmedQuery && contentSearch.status === 'ready') {
          for (const item of contentSearch.items || EMPTY_LIST) {
            if (metadataIds.has(item.sessionId)) continue;
            const summary = list.byId[item.sessionId];
            if (!summary || summary.blank || summary.origin === 'subagent' || !data.byIdVisible.has(summary.id)) continue;
            content.push({ session: summary, snippet: item.snippet || '' });
          }
        }
        return {
          metadata,
          content,
          metadataHasMore: matches.length > SEARCH_RESULT_LIMIT,
          contentHasMore: contentSearch.hasMore === true,
          total: metadata.length + content.length,
        };
      }, [trimmedQuery, workspaceItems, state.collections, state.sort, data, list.byId, titleByProject, contentSearch]);

      useEffect(() => {
        const q = query.trim();
        if (q === '') {
          setContentSearch(EMPTY_SEARCH);
          return;
        }
        if (typeof searchSessions !== 'function') {
          setContentSearch({ query: q, status: 'error', items: [], hasMore: false });
          return;
        }
        const controller = new AbortController();
        setContentSearch({ query: q, status: 'loading', items: [], hasMore: false });
        const timer = window.setTimeout(() => {
          searchSessions(q, controller.signal).then((result) => {
            if (controller.signal.aborted) return;
            setContentSearch({
              query: q,
              status: 'ready',
              items: Array.isArray(result && result.items) ? result.items : [],
              hasMore: Boolean(result && result.hasMore),
            });
          }).catch(() => {
            if (controller.signal.aborted) return;
            setContentSearch({ query: q, status: 'error', items: [], hasMore: false });
          });
        }, SEARCH_DEBOUNCE_MS);
        return () => {
          window.clearTimeout(timer);
          controller.abort();
        };
      }, [query, searchSessions]);

      useEffect(() => {
        if (!toast) return undefined;
        const seq = toast.seq;
        const timer = window.setTimeout(() => {
          toastStore.set((current) => (current && current.seq === seq ? null : current));
        }, 4200);
        return () => window.clearTimeout(timer);
      }, [toast, toastStore]);

      useEffect(() => {
        if (!wideMode || !focusSearchPending) return undefined;
        setFocusSearchPending(false);
        const timer = window.setTimeout(() => {
          if (searchInputRef.current && typeof searchInputRef.current.focus === 'function') {
            searchInputRef.current.focus({ preventScroll: true });
          }
        }, 120);
        return () => window.clearTimeout(timer);
      }, [wideMode, focusSearchPending]);

      function openMenuAt(event, target, useButtonRect) {
        if (event) {
          if (typeof event.preventDefault === 'function') event.preventDefault();
          if (typeof event.stopPropagation === 'function') event.stopPropagation();
        }
        let point = null;
        const element = event && event.currentTarget;
        if (useButtonRect && element && typeof element.getBoundingClientRect === 'function') {
          const rect = element.getBoundingClientRect();
          point = {
            x: Math.min(window.innerWidth - 8, Math.max(8, rect.right - 6)),
            y: Math.min(window.innerHeight - 8, Math.max(8, rect.bottom + 4)),
          };
        } else if (event && typeof event.clientX === 'number' && typeof event.clientY === 'number' && (event.clientX !== 0 || event.clientY !== 0)) {
          point = { x: event.clientX, y: event.clientY };
        } else if (element && typeof element.getBoundingClientRect === 'function') {
          const rect = element.getBoundingClientRect();
          point = {
            x: Math.min(window.innerWidth - 8, Math.max(8, rect.right - 6)),
            y: Math.min(window.innerHeight - 8, Math.max(8, rect.bottom + 4)),
          };
        }
        if (!point) point = { x: 12, y: 48 };
        if (typeof openMenu === 'function') openMenu(target, point);
      }

      function openSessionById(sessionId) {
        const summary = list.byId[sessionId];
        if (!summary) return;
        if (data.archivedSet.has(sessionId)) {
          pushToast(t('archivedCannotOpen'), 'error');
          return;
        }
        uiWorkspace.openSession(sessionId);
        if (trimmedQuery !== '') setQuery('');
      }

      async function handleAddProject() {
        if (adding) return;
        setAdding(true);
        try {
          if (!uiWorkspace || typeof uiWorkspace.pickDirectory !== 'function') {
            throw new Error('directory picker unavailable');
          }
          const picked = await uiWorkspace.pickDirectory();
          if (!picked) return;
          const created = await workspaceApi.create({ path: picked });
          const workspaceId = created && (created.workspaceId || (created.workspace && created.workspace.workspaceId));
          if (workspaceId) uiWorkspace.startSession(workspaceId);
        } catch (reason) {
          pushToast(t('addProjectFailed', { message: messageOf(reason) }), 'error');
        } finally {
          setAdding(false);
        }
      }

      function toggleProject(workspaceId) {
        updateOrganizer((previous) => ({
          ...previous,
          collapsed: {
            ...previous.collapsed,
            projects: {
              ...previous.collapsed.projects,
              [workspaceId]: !(previous.collapsed.projects[workspaceId] === true),
            },
          },
        }));
      }

      function toggleFolder(folderId) {
        updateOrganizer((previous) => ({
          ...previous,
          collapsed: {
            ...previous.collapsed,
            collections: {
              ...previous.collapsed.collections,
              [folderId]: !(previous.collapsed.collections[folderId] === true),
            },
          },
        }));
      }

      function toggleBucket(bucketKey) {
        updateOrganizer((previous) => ({
          ...previous,
          collapsed: {
            ...previous.collapsed,
            buckets: {
              ...previous.collapsed.buckets,
              [bucketKey]: !(previous.collapsed.buckets[bucketKey] === true),
            },
          },
        }));
      }

      function togglePinned() {
        updateOrganizer((previous) => ({
          ...previous,
          collapsed: {
            ...previous.collapsed,
            pinned: !(previous.collapsed.pinned === true),
          },
        }));
      }

      function showMoreRows(key) {
        setExtra((previous) => ({ ...previous, [key]: (previous[key] || 0) + ROW_STEP }));
      }

      function showLessRows(key) {
        setExtra((previous) => {
          if (!Object.prototype.hasOwnProperty.call(previous, key)) return previous;
          const next = { ...previous };
          delete next[key];
          return next;
        });
      }

      function signalOfSessions(sessions) {
        let attention = false;
        let running = false;
        let done = false;
        for (const summary of sessions) {
          const status = statusMap.get(summary.id);
          if (status && status.pendingInteraction) {
            attention = true;
            break;
          }
          if (status ? status.running === true : summary.running === true) running = true;
          if (status && status.completionUnread) done = true;
        }
        if (attention) return 'attention';
        if (running) return 'running';
        if (done) return 'done';
        return null;
      }

      function signalOfProjects(projects) {
        const sessions = [];
        for (const workspace of projects) {
          const members = data.sessionsByProject.get(workspace.workspaceId) || EMPTY_LIST;
          for (const summary of members) sessions.push(summary);
        }
        return signalOfSessions(sessions);
      }

      function contextForSession(summary, projectId) {
        if (projectId !== undefined) return titleByProject.get(projectId) || '';
        if (summary.cwd) return basenameOf(summary.cwd) || t('ungrouped');
        return t('ungrouped');
      }

      function statusVisualOf(summary) {
        if (data.archivedSet.has(summary.id)) return 'archived';
        const status = statusMap.get(summary.id);
        if (status && status.pendingInteraction) return 'attention';
        if (status ? status.running === true : summary.running === true) return 'running';
        if (status && status.completionUnread) return 'done';
        return 'idle';
      }

      function renderSessionRow(summary, options) {
        const projectId = data.projectOf.get(summary.id);
        const context = options.showContext ? contextForSession(summary, projectId) : '';
        const target = {
          kind: 'session',
          value: { sessionId: summary.id, displayTitle: sessionTitleOf(summary, t) },
        };
        return h(SessionRow, {
          key: options.key,
          session: summary,
          label: sessionTitleOf(summary, t),
          context,
          snippet: options.snippet || '',
          depth: options.depth || 0,
          selected: summary.id === currentSessionId,
          archived: data.archivedSet.has(summary.id),
          visual: statusVisualOf(summary),
          pinned: data.pinnedSet.has(summary.id),
          showContext: Boolean(options.showContext),
          onOpen: () => openSessionById(summary.id),
          onMenu: (event, useButtonRect) => openMenuAt(event, target, useButtonRect),
          onContextMenu: (event) => openMenuAt(event, target, false),
          onRestore: options.allowRestore && data.archivedSet.has(summary.id)
            ? () => {
              uiWorkspace.unarchiveSession(summary.id).catch((reason) => {
                pushToast(t('operationFailed', { message: messageOf(reason) }), 'error');
              });
            }
            : undefined,
          t,
          renderSlot,
        });
      }

      function workspaceMenuTarget(workspace) {
        return {
          kind: 'workspaceCollections.workspace',
          value: {
            workspaceId: workspace.workspaceId,
            displayTitle: titleByProject.get(workspace.workspaceId) || workspaceTitleOf(workspace, t),
            path: workspace.path,
          },
        };
      }

      function projectHeader(workspace, depth, extras) {
        const title = titleByProject.get(workspace.workspaceId) || workspaceTitleOf(workspace, t);
        const expanded = state.collapsed.projects[workspace.workspaceId] !== true;
        const all = data.sessionsByProject.get(workspace.workspaceId) || EMPTY_LIST;
        const target = workspaceMenuTarget(workspace);
        const actions = [
          h('button', {
            key: 'add',
            type: 'button',
            className: 'dso-row-action',
            title: t('newChatInProject'),
            'aria-label': t('newChatInProject') + ': ' + title,
            onClick: (event) => {
              event.stopPropagation();
              uiWorkspace.startSession(workspace.workspaceId);
            },
          }, h(Icon, { name: 'plus', size: 14 })),
          h('button', {
            key: 'menu',
            type: 'button',
            className: 'dso-row-action',
            title: t('moreActions'),
            'aria-label': t('moreActions') + ': ' + title,
            onClick: (event) => openMenuAt(event, target, true),
          }, h(Icon, { name: 'more', size: 14 })),
        ];
        return h(GroupRow, {
          key: 'head',
          depth,
          expanded,
          icon: 'folder',
          label: title,
          count: all.length,
          signal: signalOfSessions(all),
          onToggle: () => toggleProject(workspace.workspaceId),
          onContextMenu: (event) => openMenuAt(event, target, false),
          actions,
          t,
          className: 'dso-folder' + (currentSessionId !== undefined && data.projectOf.get(currentSessionId) === workspace.workspaceId ? ' dso-current' : ''),
        });
      }

      function projectSessionNodes(workspace, depth, showEmptyHint) {
        const all = data.sessionsByProject.get(workspace.workspaceId) || EMPTY_LIST;
        const rows = all.filter((summary) => !data.pinnedSectionIds.has(summary.id));
        const keyPrefix = 'project:' + workspace.workspaceId;
        if (rows.length === 0) {
          if (all.length === 0) {
            if (showEmptyHint === false) return [];
            return [h('div', { key: keyPrefix + ':empty', className: 'dso-hint', style: { paddingLeft: (8 + depth * 14) + 'px' } }, t('noChats'))];
          }
          return [h('div', { key: keyPrefix + ':pinned-note', className: 'dso-hint', style: { paddingLeft: (8 + depth * 14) + 'px' } }, t('pinnedShownAbove'))];
        }
        const extraKey = 'project:' + workspace.workspaceId;
        const extraCount = extra[extraKey] || 0;
        const shown = rows.slice(0, ROW_BASE + extraCount);
        const nodes = shown.map((summary) => renderSessionRow(summary, {
          key: 'session:' + summary.id,
          depth,
          showContext: false,
        }));
        if (rows.length > ROW_BASE) {
          nodes.push(h(MoreRows, {
            key: keyPrefix + ':more',
            depth,
            remaining: rows.length - shown.length,
            canLess: extraCount > 0,
            onMore: () => showMoreRows(extraKey),
            onLess: () => showLessRows(extraKey),
            t,
          }));
        }
        return nodes;
      }

      function projectNode(workspace, depth) {
        return h(Fragment, { key: 'project:' + workspace.workspaceId }, [
          projectHeader(workspace, depth),
          ...projectSessionNodes(workspace, depth + 1, true),
        ]);
      }

      function projectVisibleInFilter(workspace) {
        if (state.archived !== 'only') return true;
        const all = data.sessionsByProject.get(workspace.workspaceId) || EMPTY_LIST;
        return all.length > 0;
      }

      function renderPinnedSection() {
        if (data.pinnedVisible.length === 0) return null;
        const expanded = state.collapsed.pinned !== true;
        const nodes = [
          h(GroupRow, {
            key: 'pinned:head',
            depth: 0,
            expanded,
            icon: 'pin',
            label: t('pinned'),
            count: data.pinnedVisible.length,
            signal: signalOfSessions(data.pinnedVisible),
            onToggle: togglePinned,
            t,
          }),
        ];
        if (expanded) {
          for (const summary of data.pinnedVisible) {
            nodes.push(renderSessionRow(summary, {
              key: 'pinned:' + summary.id,
              depth: 1,
              showContext: true,
            }));
          }
        }
        return h(Fragment, { key: 'pinned-section' }, nodes);
      }

      function renderUngroupedGroup() {
        const all = data.ungrouped;
        const rows = all.filter((summary) => !data.pinnedSectionIds.has(summary.id));
        if (rows.length === 0) return null;
        const expanded = state.collapsed.projects[UNGROUPED_KEY] !== true;
        const extraKey = 'ungrouped';
        const extraCount = extra[extraKey] || 0;
        const shown = rows.slice(0, ROW_BASE + extraCount);
        const nodes = [
          h(GroupRow, {
            key: 'ungrouped:head',
            depth: 0,
            expanded,
            icon: 'folder',
            label: t('ungrouped'),
            count: all.length,
            signal: signalOfSessions(all),
            onToggle: () => toggleProject(UNGROUPED_KEY),
            t,
            className: 'dso-folder',
          }),
        ];
        if (expanded) {
          for (const summary of shown) {
            nodes.push(renderSessionRow(summary, {
              key: 'ungrouped:' + summary.id,
              depth: 1,
              showContext: false,
            }));
          }
          if (rows.length > ROW_BASE) {
            nodes.push(h(MoreRows, {
              key: 'ungrouped:more',
              depth: 1,
              remaining: rows.length - shown.length,
              canLess: extraCount > 0,
              onMore: () => showMoreRows(extraKey),
              onLess: () => showLessRows(extraKey),
              t,
            }));
          }
        }
        return h(Fragment, { key: 'ungrouped-group' }, nodes);
      }

      function renderCollectionNode(folder) {
        const projects = workspaceItems.filter((workspace) => data.folderOfProject.get(workspace.workspaceId) === folder.id && projectVisibleInFilter(workspace));
        if (state.archived === 'only' && projects.length === 0) return null;
        const expanded = state.collapsed.collections[folder.id] !== true;
        const target = { kind: 'workspaceCollections.folder', value: { collectionId: folder.id, name: folder.name } };
        const actions = [
          h('button', {
            key: 'menu',
            type: 'button',
            className: 'dso-row-action',
            title: t('moreActions'),
            'aria-label': t('moreActions') + ': ' + folder.name,
            onClick: (event) => openMenuAt(event, target, true),
          }, h(Icon, { name: 'more', size: 14 })),
        ];
        const nodes = [
          h(GroupRow, {
            key: 'head',
            depth: 0,
            expanded,
            icon: 'folder',
            label: folder.name,
            count: projects.length,
            signal: signalOfProjects(projects),
            onToggle: () => toggleFolder(folder.id),
            onContextMenu: (event) => openMenuAt(event, target, false),
            actions,
            t,
            className: 'dso-folder',
          }),
        ];
        if (expanded) {
          for (const workspace of projects) nodes.push(projectNode(workspace, 1));
        }
        return h(Fragment, { key: 'folder:' + folder.id }, nodes);
      }

      function renderUnfiledSection() {
        const projects = workspaceItems.filter((workspace) => !data.folderOfProject.has(workspace.workspaceId) && projectVisibleInFilter(workspace));
        if (projects.length === 0) return null;
        const expanded = state.collapsed.collections[UNFILED_KEY] !== true;
        const nodes = [
          h(GroupRow, {
            key: 'head',
            depth: 0,
            expanded,
            icon: 'folder',
            label: t('unfiled'),
            count: projects.length,
            signal: signalOfProjects(projects),
            onToggle: () => toggleFolder(UNFILED_KEY),
            t,
            className: 'dso-folder',
          }),
        ];
        if (expanded) {
          for (const workspace of projects) nodes.push(projectNode(workspace, 1));
        }
        return h(Fragment, { key: 'unfiled-section' }, nodes);
      }

      function renderCollectionsView() {
        const nodes = [];
        const pinned = renderPinnedSection();
        if (pinned) nodes.push(pinned);
        if (state.collections.length > 0) {
          for (const folder of state.collections) {
            const node = renderCollectionNode(folder);
            if (node) nodes.push(node);
          }
          const unfiled = renderUnfiledSection();
          if (unfiled) nodes.push(unfiled);
        } else {
          for (const workspace of workspaceItems) {
            if (projectVisibleInFilter(workspace)) nodes.push(projectNode(workspace, 0));
          }
        }
        const ungrouped = renderUngroupedGroup();
        if (ungrouped) nodes.push(ungrouped);
        if (nodes.length === 0) {
          return h(EmptyState, {
            title: t('emptyTitle'),
            hint: t('emptyHint'),
            actionLabel: t('addProject'),
            onAction: handleAddProject,
            t,
          });
        }
        return nodes;
      }

      function renderPathView() {
        const parents = workspaceItems.map((workspace) => workspace.path);
        const byPath = new Map(workspaceItems.map((workspace) => [workspace.path, workspace.workspaceId]));
        const children = new Map();
        const roots = [];
        for (const workspace of workspaceItems) {
          const parentPath = owningParentFolder(workspace.path, parents);
          const parentId = parentPath === undefined ? undefined : byPath.get(parentPath);
          if (parentId !== undefined && parentId !== workspace.workspaceId) {
            if (!children.has(parentId)) children.set(parentId, []);
            children.get(parentId).push(workspace);
          } else {
            roots.push(workspace);
          }
        }
        const visibleMemo = new Map();
        const hasVisibleSubtree = (workspace) => {
          if (visibleMemo.has(workspace.workspaceId)) return visibleMemo.get(workspace.workspaceId);
          let visible = state.archived !== 'only' || (data.sessionsByProject.get(workspace.workspaceId) || EMPTY_LIST).length > 0;
          if (state.archived === 'only') {
            for (const child of children.get(workspace.workspaceId) || EMPTY_LIST) {
              if (hasVisibleSubtree(child)) visible = true;
            }
          }
          visibleMemo.set(workspace.workspaceId, visible);
          return visible;
        };
        const nodes = [];
        const pinned = renderPinnedSection();
        if (pinned) nodes.push(pinned);
        const renderPathNode = (workspace, depth) => {
          if (state.archived === 'only' && !hasVisibleSubtree(workspace)) return null;
          const expanded = state.collapsed.projects[workspace.workspaceId] !== true;
          const childNodes = expanded
            ? (children.get(workspace.workspaceId) || EMPTY_LIST).map((child) => renderPathNode(child, depth + 1)).filter(Boolean)
            : [];
          const sessionNodes = expanded ? projectSessionNodes(workspace, depth + 1, childNodes.length === 0) : [];
          const body = expanded ? [...childNodes, ...sessionNodes] : null;
          return h(Fragment, { key: 'project:' + workspace.workspaceId }, [
            projectHeader(workspace, depth),
            body,
          ]);
        };
        for (const workspace of roots) {
          const node = renderPathNode(workspace, 0);
          if (node) nodes.push(node);
        }
        const ungrouped = renderUngroupedGroup();
        if (ungrouped) nodes.push(ungrouped);
        if (nodes.length === 0) {
          return h(EmptyState, {
            title: t('emptyTitle'),
            hint: t('emptyHint'),
            actionLabel: t('addProject'),
            onAction: handleAddProject,
            t,
          });
        }
        return nodes;
      }

      function renderFlatView() {
        const nodes = [];
        const pinned = renderPinnedSection();
        if (pinned) nodes.push(pinned);
        const rows = sortSessions(
          data.visible.filter((summary) => !data.pinnedSectionIds.has(summary.id)),
          state.sort,
        );
        const buckets = [];
        if (state.sort === 'name') {
          if (rows.length > 0) buckets.push({ key: 'all', label: t('allChats'), rows });
        } else {
          const grouped = new Map();
          for (const summary of rows) {
            const key = bucketOf(summary.updatedAt);
            if (!grouped.has(key)) grouped.set(key, []);
            grouped.get(key).push(summary);
          }
          for (const key of ['today', 'yesterday', 'week', 'month', 'older']) {
            const found = grouped.get(key);
            if (found && found.length > 0) {
              buckets.push({ key, label: t(key), rows: found });
            }
          }
        }
        for (const bucket of buckets) {
          const expanded = state.collapsed.buckets[bucket.key] !== true;
          const extraKey = 'flat:' + bucket.key;
          const extraCount = extra[extraKey] || 0;
          const shown = bucket.rows.slice(0, BUCKET_BASE + extraCount);
          const bucketNodes = [
            h(GroupRow, {
              key: 'head',
              depth: 0,
              expanded,
              icon: 'calendar',
              label: bucket.label,
              count: bucket.rows.length,
              onToggle: () => toggleBucket(bucket.key),
              t,
            }),
          ];
          if (expanded) {
            for (const summary of shown) {
              bucketNodes.push(renderSessionRow(summary, {
                key: bucket.key + ':' + summary.id,
                depth: 1,
                showContext: true,
              }));
            }
            if (bucket.rows.length > BUCKET_BASE) {
              bucketNodes.push(h(MoreRows, {
                key: 'more',
                depth: 1,
                remaining: bucket.rows.length - shown.length,
                canLess: extraCount > 0,
                onMore: () => showMoreRows(extraKey),
                onLess: () => showLessRows(extraKey),
                t,
              }));
            }
          }
          nodes.push(h(Fragment, { key: 'bucket:' + bucket.key }, bucketNodes));
        }
        if (nodes.length === 0) {
          return h(EmptyState, {
            title: t('emptyTitle'),
            hint: t('emptyHint'),
            actionLabel: t('addProject'),
            onAction: handleAddProject,
            t,
          });
        }
        return nodes;
      }

      function renderSearchView() {
        const metadataRows = search.metadata.map((summary) => renderSessionRow(summary, {
          key: 'search:' + summary.id,
          depth: 0,
          showContext: true,
          allowRestore: true,
        }));
        const contentRows = search.content.map((item) => renderSessionRow(item.session, {
          key: 'search-content:' + item.session.id,
          depth: 0,
          showContext: true,
          allowRestore: true,
          snippet: item.snippet,
        }));
        const searching = contentSearch.status === 'loading' || contentSearch.query !== trimmedQuery;
        if (metadataRows.length === 0 && contentRows.length === 0) {
          if (searching) {
            return h('div', { className: 'dso-loading', role: 'status' }, t('searchingMessages'));
          }
          return h(EmptyState, {
            title: t('noResults'),
            hint: t('noResultsHint'),
            icon: 'search',
            t,
          });
        }
        const summaryText = t('results', { n: search.total })
          + ((search.metadataHasMore || search.contentHasMore) ? ' · ' + t('refineSearch') : '');
        return [
          h('div', { key: 'search-summary', className: 'dso-search-summary' }, summaryText),
          ...metadataRows,
          contentRows.length > 0 ? h('div', { key: 'search-content-head', className: 'dso-subhead' }, t('messageMatches')) : null,
          ...contentRows,
          searching ? h('div', { key: 'search-loading', className: 'dso-hint' }, t('searchingMessages')) : null,
        ];
      }

      function openViewMenu(event) {
        openMenuAt(event, { kind: 'workspaceCollections.view', value: {} }, true);
      }

      let body = null;
      const loading = (workspaceSnap.phase !== undefined && workspaceSnap.phase !== 'ready')
        || (list.phase !== undefined && list.phase !== 'ready');
      if (trimmedQuery !== '') {
        body = renderSearchView();
      } else if (loading) {
        body = h('div', { key: 'loading', className: 'dso-loading', role: 'status' }, t('loading'));
      } else if (state.archived === 'only' && data.visible.length === 0) {
        body = h(EmptyState, {
          title: t('noArchived'),
          icon: 'folder',
          actionLabel: t('viewAll'),
          onAction: () => updateOrganizer((previous) => ({ ...previous, archived: 'default' })),
          t,
        });
      } else if (state.grouping === 'flat') {
        body = renderFlatView();
      } else if (state.grouping === 'path') {
        body = renderPathView();
      } else {
        body = renderCollectionsView();
      }

      const searchBox = h('div', { key: 'search', className: 'dso-search' }, [
        h('span', { key: 'icon', className: 'dso-search-icon' }, h(Icon, { name: 'search', size: 14 })),
        h('input', {
          key: 'input',
          ref: searchInputRef,
          className: 'dso-search-input',
          type: 'text',
          value: query,
          maxLength: 200,
          placeholder: t('searchPlaceholder'),
          'aria-label': t('searchAria'),
          autoComplete: 'off',
          spellCheck: false,
          onChange: (event) => setQuery(event.target.value),
          onKeyDown: (event) => {
            if (event.key === 'Escape') {
              event.stopPropagation();
              if (query !== '') setQuery('');
              else if (event.currentTarget && typeof event.currentTarget.blur === 'function') event.currentTarget.blur();
              return;
            }
            if (event.key === 'Enter' && trimmedQuery !== '') {
              event.preventDefault();
              const first = search.metadata[0] || (search.content[0] && search.content[0].session) || null;
              if (first) openSessionById(first.id);
            }
          },
        }),
        query !== '' ? h('button', {
          key: 'clear',
          type: 'button',
          className: 'dso-search-clear',
          title: t('clearSearch'),
          'aria-label': t('clearSearch'),
          onClick: () => {
            setQuery('');
            if (searchInputRef.current && typeof searchInputRef.current.focus === 'function') searchInputRef.current.focus();
          },
        }, h(Icon, { name: 'x', size: 12 })) : null,
      ]);

      const toolButton = (key, icon, label, onClick, disabled) => h('button', {
        key,
        type: 'button',
        className: 'dso-icon-btn',
        title: label,
        'aria-label': label,
        onClick,
        disabled: Boolean(disabled),
      }, h(Icon, { name: icon, size: 16 }));

      const toolbar = h('div', { key: 'toolbar', className: 'dso-toolbar' }, [
        searchBox,
        toolButton('new-folder', 'folderPlus', t('newFolder'), () => dialogs.set({ kind: 'new-collection' })),
        toolButton('add-project', 'squarePlus', t('addProject'), handleAddProject, adding),
        toolButton('view-options', 'sliders', t('viewOptions'), openViewMenu),
      ]);

      const tabs = h('div', {
        key: 'tabs',
        className: 'dso-tabs',
        role: 'tablist',
        'aria-label': t('viewModesAria'),
      }, [
        ['collections', t('folders')],
        ['path', t('paths')],
        ['flat', t('chats')],
      ].map(([id, label]) => h('button', {
        key: id,
        type: 'button',
        role: 'tab',
        'aria-selected': state.grouping === id,
        className: 'dso-tab' + (state.grouping === id ? ' dso-tab-active' : ''),
        onClick: () => updateOrganizer((previous) => ({ ...previous, grouping: id })),
      }, label)));

      const header = h('div', { key: 'header', className: 'dso-header', 'data-sidebar-workspace-header': '' }, [toolbar, tabs]);

      const rail = h('div', { key: 'rail', className: 'dso-rail-actions' }, [
        h('button', {
          key: 'search',
          type: 'button',
          className: 'dso-icon-btn',
          title: t('searchAria'),
          'aria-label': t('searchAria'),
          onClick: () => {
            if (typeof expandSidebar === 'function') expandSidebar();
            setFocusSearchPending(true);
          },
        }, h(Icon, { name: 'search', size: 17 })),
        h('button', {
          key: 'add',
          type: 'button',
          className: 'dso-icon-btn',
          title: t('addProject'),
          'aria-label': t('addProject'),
          disabled: adding,
          onClick: handleAddProject,
        }, h(Icon, { name: 'squarePlus', size: 17 })),
      ]);

      const closeDialog = () => dialogs.set(null);
      const overlays = [];
      if (dialog) {
        overlays.push(h(DialogHost, {
          key: dialogKey(dialog),
          dialog,
          t,
          closeDialog,
          updateOrganizer,
          organizer,
          workspaceApi,
        }));
      }
      if (toast) {
        overlays.push(h(ToastHost, {
          key: 'toast:' + toast.seq,
          toast,
          t,
          onDismiss: () => toastStore.set(null),
        }));
      }

      return h('div', {
        className: 'dso-root' + (wideMode ? '' : ' dso-rail') + (wideMode && state.density === 'comfortable' ? ' dso-comfortable' : ''),
      }, [
        h('style', { key: 'style' }, CSS),
        wideMode ? header : rail,
        h('div', {
          key: 'list',
          ref: wideMode ? bindScrollerRef : undefined,
          className: 'dso-list-area',
          'data-sidebar-list-area': '',
          'aria-label': t('workspacesAria'),
        }, wideMode ? body : null),
        ...overlays,
      ]);
    }

    function apply(ctx) {
      const locale = ctx.locale;
      ctx.effect(() => locale.register(NS, { en: EN, zh: ZH }), 'workspace-collections: dictionaries');
      const t = locale.bind(NS);
      const organizer = createObservable(loadState());
      const dialogs = createObservable(null);
      const toastStore = createObservable(null);
      let toastSeq = 0;
      const pushToast = (message, tone) => {
        toastStore.set({ seq: ++toastSeq, message, tone: tone || 'info' });
      };
      const updateOrganizer = (updater) => {
        const previous = organizer.get();
        const next = typeof updater === 'function' ? updater(previous) : updater;
        if (!next || next === previous) return;
        organizer.set(next);
        if (!saveState(next)) pushToast(t('storageError'), 'error');
      };
      const workspaces = ctx.workspaces;
      const sessions = ctx.sessions;
      const uiWorkspace = ctx.uiWorkspace;
      const menus = ctx.contextMenus;

      const searchSessions = async (query, signal) => {
        const result = await sessions.search(query, signal);
        if (!result || !result.ok) {
          throw new Error(result && result.error ? result.error.message : 'search failed');
        }
        return result.value;
      };

      const assignWorkspace = (workspaceId, collectionId) => {
        updateOrganizer((previous) => {
          const assignments = { ...previous.assignments };
          if (collectionId) assignments[workspaceId] = collectionId;
          else delete assignments[workspaceId];
          const collections = { ...previous.collapsed.collections };
          if (collectionId) collections[collectionId] = false;
          else collections[UNFILED_KEY] = false;
          return {
            ...previous,
            assignments,
            grouping: 'collections',
            collapsed: { ...previous.collapsed, collections },
          };
        });
      };

      ctx.effect(() => menus.register({
        id: 'workspace-collections.workspace',
        target: 'workspaceCollections.workspace',
        order: 100,
        resolve: (target) => {
          const state = organizer.get();
          const currentFolderId = state.assignments[target.workspaceId];
          const moveChildren = [];
          if (currentFolderId) {
            moveChildren.push({
              id: 'move-unfiled',
              label: '\u2713 ' + t('unfiled'),
              run: () => { assignWorkspace(target.workspaceId, null); },
            });
          }
          for (const folder of state.collections) {
            const selected = currentFolderId === folder.id;
            moveChildren.push({
              id: 'move-' + folder.id,
              label: (selected ? '\u2713 ' : '') + folder.name,
              run: () => { assignWorkspace(target.workspaceId, folder.id); },
            });
          }
          moveChildren.push({
            id: 'move-new-folder',
            label: t('newFolderEllipsis'),
            separatorBefore: moveChildren.length > 0,
            run: () => { dialogs.set({ kind: 'new-collection', assignWorkspaceId: target.workspaceId }); },
          });
          return [
            {
              id: 'new-chat',
              label: t('newChatInProject'),
              run: () => { uiWorkspace.startSession(target.workspaceId); },
            },
            {
              id: 'move',
              label: t('moveToFolder'),
              children: moveChildren,
            },
            {
              id: 'rename',
              label: t('rename'),
              icon: { key: 'workspace.rename' },
              separatorBefore: true,
              run: () => { dialogs.set({ kind: 'rename-workspace', workspaceId: target.workspaceId, title: target.displayTitle || '' }); },
            },
            {
              id: 'delete',
              label: t('deleteProject'),
              icon: { key: 'workspace.delete' },
              danger: true,
              separatorBefore: true,
              run: () => { dialogs.set({ kind: 'delete-workspace', workspaceId: target.workspaceId, title: target.displayTitle || '' }); },
            },
          ];
        },
      }), 'workspace-collections: workspace menu');

      ctx.effect(() => menus.register({
        id: 'workspace-collections.folder',
        target: 'workspaceCollections.folder',
        order: 100,
        resolve: (target) => [
          {
            id: 'rename',
            label: t('rename'),
            icon: { key: 'workspace.rename' },
            run: () => { dialogs.set({ kind: 'rename-collection', collectionId: target.collectionId, name: target.name || '' }); },
          },
          {
            id: 'delete',
            label: t('delete'),
            icon: { key: 'workspace.delete' },
            danger: true,
            separatorBefore: true,
            run: () => { dialogs.set({ kind: 'delete-collection', collectionId: target.collectionId, name: target.name || '' }); },
          },
        ],
      }), 'workspace-collections: folder menu');

      ctx.effect(() => menus.register({
        id: 'workspace-collections.view',
        target: 'workspaceCollections.view',
        order: 100,
        resolve: () => {
          const state = organizer.get();
          const mark = (on) => on ? '\u2713 ' : '';
          return [
            {
              id: 'group',
              label: t('groupBy'),
              children: [
                { id: 'group-collections', label: mark(state.grouping === 'collections') + t('folders'), run: () => { updateOrganizer((previous) => ({ ...previous, grouping: 'collections' })); } },
                { id: 'group-path', label: mark(state.grouping === 'path') + t('paths'), run: () => { updateOrganizer((previous) => ({ ...previous, grouping: 'path' })); } },
                { id: 'group-flat', label: mark(state.grouping === 'flat') + t('chats'), run: () => { updateOrganizer((previous) => ({ ...previous, grouping: 'flat' })); } },
              ],
            },
            {
              id: 'sort',
              label: t('sortChatsBy'),
              children: [
                { id: 'sort-updated', label: mark(state.sort === 'updated') + t('newestFirst'), run: () => { updateOrganizer((previous) => ({ ...previous, sort: 'updated' })); } },
                { id: 'sort-name', label: mark(state.sort === 'name') + t('titleAsc'), run: () => { updateOrganizer((previous) => ({ ...previous, sort: 'name' })); } },
              ],
            },
            {
              id: 'density',
              label: t('rowDensity'),
              children: [
                { id: 'density-compact', label: mark(state.density === 'compact') + t('compact'), run: () => { updateOrganizer((previous) => ({ ...previous, density: 'compact' })); } },
                { id: 'density-comfortable', label: mark(state.density === 'comfortable') + t('comfortable'), run: () => { updateOrganizer((previous) => ({ ...previous, density: 'comfortable' })); } },
              ],
            },
            {
              id: 'archived',
              label: t('archivedChats'),
              children: [
                { id: 'archive-hide', label: mark(state.archived === 'default') + t('hideArchived'), run: () => { updateOrganizer((previous) => ({ ...previous, archived: 'default' })); } },
                { id: 'archive-show', label: mark(state.archived === 'show') + t('showArchived'), run: () => { updateOrganizer((previous) => ({ ...previous, archived: 'show' })); } },
                { id: 'archive-only', label: mark(state.archived === 'only') + t('onlyArchived'), run: () => { updateOrganizer((previous) => ({ ...previous, archived: 'only' })); } },
              ],
            },
            {
              id: 'collapse-all',
              label: t('collapseAll'),
              separatorBefore: true,
              run: () => {
                updateOrganizer((previous) => {
                  const projects = {};
                  for (const workspace of workspaces.list.getSnapshot().items) projects[workspace.workspaceId] = true;
                  const collections = {};
                  for (const folder of previous.collections) collections[folder.id] = true;
                  const buckets = {};
                  for (const key of BUCKET_KEYS) buckets[key] = true;
                  return {
                    ...previous,
                    collapsed: {
                      projects,
                      collections,
                      buckets,
                      pinned: true,
                    },
                  };
                });
              },
            },
            {
              id: 'expand-all',
              label: t('expandAll'),
              run: () => {
                updateOrganizer((previous) => ({
                  ...previous,
                  collapsed: { projects: {}, collections: {}, buckets: {}, pinned: false },
                }));
              },
            },
          ];
        },
      }), 'workspace-collections: view menu');

      const browserInjected = () => ({
        organizer,
        updateOrganizer,
        dialogs,
        toastStore,
        pushToast,
        uiWorkspace,
        workspaceApi: workspaces,
        searchSessions,
        openMenu: (target, point) => { menus.open(target, point); },
      });

      const OrganizerSurface = (surfaceProps) => h(OrganizerBoundary, { t: surfaceProps.t }, h(WorkspaceOrganizer, surfaceProps));

      ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register({
        name: 'sidebar.workspaces',
        priority: -100,
        inject: browserInjected,
        locale: NS,
      }, OrganizerSurface));
    }

    return {
      inject: ['slots', 'locale', 'contextMenus', 'uiWorkspace', 'workspaces', 'sessions'],
      apply,
    };
  },
});
