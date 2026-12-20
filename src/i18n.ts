import type { SettingDefinitionItem } from "obsidian";

type LocalizableSetting = {
    name?: unknown;
    desc?: unknown;
    heading?: unknown;
    items?: unknown;
    control?: unknown;
};

type LocalizableControl = {
    options?: unknown;
};

const translations: Record<string, string> = {
    "Git is not ready": "Git 尚未就绪",
    "When the repository is ready, automatic routines, commit, sync, and editor settings become available. Check the repository paths and Git configuration under Advanced.":
        "仓库就绪后，自动任务、提交、同步和编辑器设置才会可用。请在“高级”中检查仓库路径和 Git 配置。",
    Automatic: "自动任务",
    "Scheduled commit, pull, and push routines.": "定时提交、拉取和推送任务。",
    Commit: "提交",
    "Commit messages and placeholders.": "提交信息和占位符。",
    Sync: "同步",
    "Pull, merge, and commit-and-sync behavior.":
        "拉取、合并以及“提交并同步”的行为。",
    Editor: "编辑器",
    "Merge conflict resolution, hunk controls, and line author information.":
        "合并冲突解决、代码块操作和行作者信息。",
    Views: "视图",
    "History, source control, and diff views.":
        "历史记录、源代码管理和差异视图。",
    Interface: "界面",
    "Notifications, status bar, and file menu.": "通知、状态栏和文件菜单。",
    Identity: "身份",
    "Authentication and commit author.": "身份验证和提交作者。",
    Advanced: "高级",
    "Repository paths, Git environment, and device options.":
        "仓库路径、Git 环境和设备选项。",
    Support: "支持",
    Donate: "捐赠",
    "Support continued development of the plugin.": "支持插件持续开发。",
    "Use separate commit and push intervals": "分别设置提交和推送间隔",
    "Enable to use one interval for commits and another for pushes.":
        "启用后，提交和推送可以使用不同的时间间隔。",
    "Auto push interval (minutes)": "自动推送间隔（分钟）",
    "Push commits every X minutes. Set to 0 to disable.":
        "每隔 X 分钟推送提交。设置为 0 可禁用。",
    "Auto pull interval (minutes)": "自动拉取间隔（分钟）",
    "Pull changes every X minutes. Set to 0 to disable.":
        "每隔 X 分钟拉取变更。设置为 0 可禁用。",
    "Exclude matches": "排除匹配项",
    "Include matches": "仅包含匹配项",
    "Shows a prompt to specify your message.": "显示提示框，让你填写提交信息。",
    "Commit message on manual commit": "手动提交时的提交信息",
    "Commit message script": "提交信息脚本",
    "Preview commit message": "预览提交信息",
    Preview: "预览",
    "List filenames affected by commit in the commit body":
        "在提交正文中列出受影响的文件名",
    Pull: "拉取",
    "Merge strategy": "合并策略",
    Merge: "合并",
    Rebase: "变基",
    "Other sync service (update HEAD only)": "其他同步服务（仅更新 HEAD）",
    "Auto-stash changes when rebasing": "变基时自动暂存变更",
    Enabled: "启用",
    Disabled: "禁用",
    "Use Git configuration": "使用 Git 配置",
    "Merge strategy on conflicts": "冲突时的合并策略",
    None: "无（使用 Git 默认值）",
    "Our changes": "保留我们的变更",
    "Their changes": "保留对方的变更",
    "Pull on startup": "启动时拉取",
    "Automatically pull commits when Obsidian starts.":
        "Obsidian 启动时自动拉取提交。",
    "Commit-and-sync": "提交并同步",
    "Push on commit-and-sync": "提交并同步时推送",
    "Pull on commit-and-sync": "提交并同步时先拉取",
    "Squash commits before push": "推送前压缩提交",
    "Show merge conflict resolution": "显示合并冲突解决界面",
    "Both editing modes": "两种编辑模式",
    "Live Preview only": "仅实时预览",
    "Source mode only": "仅源码模式",
    "Hunk management": "代码块管理",
    Signs: "变更标记",
    "Hunk commands": "代码块命令",
    "Show line changes in the status bar": "在状态栏显示行变更",
    Colored: "彩色",
    Monochrome: "单色",
    "Line author information": "行作者信息",
    "Source control view": "源代码管理视图",
    "Diff view": "差异视图",
    "History view": "历史记录视图",
    "Show author": "显示作者",
    Hide: "隐藏",
    Full: "完整信息",
    Initials: "姓名首字母",
    "Show date": "显示日期",
    "Show informational notifications": "显示信息通知",
    "Show error notifications": "显示错误通知",
    "Show notifications when nothing changed": "没有变更时也显示通知",
    "Show status bar": "显示状态栏",
    "File menu integration": "集成到文件菜单",
    "Show branch status bar": "显示分支状态栏",
    "Username on your Git server": "Git 服务器用户名",
    "Git server password or access token": "Git 服务器密码或访问令牌",
    "Repository author name": "仓库作者姓名",
    "Repository author email": "仓库作者邮箱",
    "Update submodules": "更新子模块",
    "Submodule recurse checkout/switch": "切换时递归处理子模块",
    "Limit file operations to the vault": "将文件操作限制在当前库内",
    "Git inactivity timeout (seconds)": "Git 无输出超时（秒）",
    "Custom Git binary path": "自定义 Git 程序路径",
    "Additional environment variables": "额外环境变量",
    "Additional PATH environment variable paths": "额外 PATH 环境变量路径",
    "Reload with new environment variables": "使用新的环境变量重新加载",
    Reload: "重新加载",
    "Repository folder within the vault": "库内的仓库文件夹",
    "Custom Git directory path (instead of .git)":
        "自定义 Git 目录路径（替代 .git）",
    "Disable on this device": "在此设备上禁用",
    Debugging: "调试",
    "Copy debug information": "复制调试信息",
    Copy: "复制",
    "Debugging and logging": "调试和日志",
    "Open source control view": "打开源代码管理视图",
    "Open history view": "打开历史记录视图",
    "Open diff view": "打开差异视图",
    "Open file on GitHub": "在 GitHub 打开文件",
    "Open file history on GitHub": "在 GitHub 打开文件历史",
    "Edit .gitignore": "编辑 .gitignore",
    "Add file to .gitignore": "将文件加入 .gitignore",
    Fetch: "获取远端更新",
    Push: "推送",
    "Commit-and-sync and then close Obsidian": "提交并同步，然后关闭 Obsidian",
    "Commit-and-sync with specific message": "使用指定信息提交并同步",
    "Commit all changes": "提交全部变更",
    "Commit all changes with specific message": "使用指定信息提交全部变更",
    "Commit staged": "提交已暂存变更",
    "Amend staged": "修订已暂存提交",
    "Commit with specific message": "使用指定信息提交",
    "Switch to remote branch": "切换到远程分支",
    "Stage current file": "暂存当前文件",
    "Unstage current file": "取消暂存当前文件",
    "Edit remotes": "编辑远程仓库",
    "Remove remote": "删除远程仓库",
    "Set upstream branch": "设置上游分支",
    "Switch branch": "切换分支",
    "Create new branch": "创建新分支",
    "Delete branch": "删除分支",
    "Clone an existing remote repo": "克隆已有远程仓库",
    "Initialize a new repo": "初始化新仓库",
    "List changed files": "列出变更文件",
    "Discard all changes": "丢弃全部变更",
    "CAUTION: Delete repository": "注意：删除仓库",
    "CAUTION: Discard all changes": "注意：丢弃全部变更",
    "Pause/Resume automatic routines": "暂停/恢复自动任务",
    "Raw command": "原始 Git 命令",
    "Toggle line author information": "切换行作者信息",
    "Reset hunk": "重置代码块",
    "Stage hunk": "暂存代码块",
    "Preview hunk": "预览代码块",
    "Go to next hunk": "转到下一个代码块",
    "Go to previous hunk": "转到上一个代码块",
    "Source Control": "源代码管理",
    History: "历史记录",
    "File at commit": "提交中的文件",
    "Diff View": "差异视图",
    "No Git repository found.": "未找到 Git 仓库。",
    "Initialize repository": "初始化仓库",
    "Clone repository": "克隆仓库",
    "More commit actions": "更多提交操作",
    "Stage all": "暂存全部",
    "Unstage all": "取消暂存全部",
    Unstage: "取消暂存",
    "Stage all and commit": "暂存全部并提交",
    "Commit staged and sync": "提交已暂存变更并同步",
    "Change Layout": "切换布局",
    Refresh: "刷新",
    "Rebase in progress — select for help continuing or aborting in a terminal":
        "正在变基——点击查看如何在终端继续或中止",
    "Merge in progress — select for help": "正在合并——点击查看帮助",
    "Commit Message": "提交信息",
    Clear: "清除",
    Conflicts: "冲突",
    "Staged Changes": "已暂存的变更",
    "Staged outside vault": "库外已暂存变更",
    "Conflicts outside vault": "库外冲突",
    Changes: "变更",
    Discard: "丢弃",
    Stage: "暂存",
    "Recently Pulled Files": "最近拉取的文件",
    "Resolve conflicts before committing": "提交前请先解决冲突",
    "Finish merge and sync": "完成合并并同步",
    "Finish merge": "完成合并",
    "Sync (no changes to commit)": "同步（没有需要提交的变更）",
    "No changes to commit": "没有需要提交的变更",
    "Commit all changes and sync": "提交全部变更并同步",
    "Nothing staged — stage changes before committing":
        "没有已暂存的变更——请先暂存变更再提交",
    "Stage and commit all": "暂存并提交全部",
    "Open file at this commit": "打开此提交中的文件",
    "Open File": "打开文件",
    "Keep ours": "保留我方版本",
    "Keep theirs": "保留对方版本",
    "Keep both": "保留双方版本",
    "Keep base": "保留基础版本",
    "Keep all ours": "全部保留我方版本",
    "Keep all theirs": "全部保留对方版本",
    "Keep all base": "全部保留基础版本",
    "Copy commit hash": "复制提交哈希",
    "Show commit hash": "显示提交哈希",
    "Close hunk": "关闭代码块",
    "Git diff of the current editor": "当前编辑器的 Git 差异",
    "Initialized new repo": "已初始化新仓库",
    "Successfully deleted repository. Reloading plugin...":
        "已成功删除仓库，正在重新加载插件……",
    "No repository found": "未找到仓库",
    "Enter remote URL": "输入远程仓库地址",
    "Vault Root": "库根目录",
    "Enter directory for clone. It needs to be empty or not existent.":
        "输入克隆目录。该目录必须为空或不存在。",
    "DELETE ALL YOUR LOCAL CONFIG AND PLUGINS": "删除你本地的全部配置和插件",
    "Abort clone": "中止克隆",
    "Specify depth of clone. Leave empty for full clone.":
        "指定克隆深度。留空表示完整克隆。",
    "Cloned new repo.": "已克隆新仓库。",
    "Please restart Obsidian": "请重启 Obsidian",
    "Aborted clone": "已中止克隆",
    "Invalid depth. Aborting clone.": "克隆深度无效，正在中止。",
    "Too many changes to display": "变更太多，无法显示",
    "Pull: Everything is up-to-date": "拉取：所有内容均已是最新",
    "Automatic commit stopped because of unresolved conflicts":
        "由于存在未解决的冲突，自动提交已停止",
    "No commits to push": "没有需要推送的提交",
    "Pushed to remote": "已推送到远程仓库",
    "Fetched from remote": "已从远程仓库获取更新",
    "Fetching remote branches": "正在获取远程分支",
    "No upstream branch is set. Please select one.":
        "尚未设置上游分支，请选择一个。",
    "Aborted. No upstream-branch is set!": "已中止：尚未设置上游分支！",
    "Discarded all files.": "已丢弃全部文件变更。",
    "Discarded all changes in tracked files.": "已丢弃所有已跟踪文件的变更。",
    "Authentication failed. Please try with different credentials":
        "身份验证失败，请尝试使用其他凭据",
    "Specify your username": "输入用户名",
    "Specify your password/personal access token": "输入密码/个人访问令牌",
    "Cannot pull because a merge is still in progress. Commit or abort it first.":
        "无法拉取，因为合并仍在进行中。请先提交或中止合并。",
    "No current branch found. Cannot pull.": "未找到当前分支，无法拉取。",
    "No current branch found. Cannot push.": "未找到当前分支，无法推送。",
    "Cannot push while a merge is still in progress":
        "合并仍在进行中，无法推送",
    "Git author name and email are not set. Please set both fields in the settings.":
        "尚未设置 Git 作者姓名和邮箱，请在设置中填写这两项。",
    Aborted: "已中止",
    Working: "处理中",
    Fetching: "正在获取",
    Pushing: "正在推送",
    Pulling: "正在拉取",
    Cloning: "正在克隆",
    "Checking out": "正在检出",
    "Auto backup: Please enter a custom commit message. Leave empty to abort":
        "自动备份：请输入自定义提交信息。留空可中止",
    "Stdout from commit message script is empty. Using default message.":
        "提交信息脚本没有输出，正在使用默认信息。",
    "Nothing staged. Stage changes first or use Commit all changes.":
        "没有已暂存的变更。请先暂存变更，或使用“提交全部变更”。",
    "Did not commit automatically because a merge is in progress. Commit it manually.":
        "由于合并正在进行中，未自动提交。请手动完成提交。",
    "No tracking branch found. Ignoring pull.": "未找到跟踪分支，忽略拉取。",
    "No tracking branch found. Ignoring push.": "未找到跟踪分支，忽略推送。",
    "No push target found. Ignoring push of main repo and updating submodules only.":
        "未找到推送目标，忽略主仓库推送，仅更新子模块。",
    "Applying a patch is only supported on desktop": "仅桌面端支持应用补丁",
    "Raw Git commands are only supported on desktop":
        "仅桌面端支持原始 Git 命令",
    "This branch isn't merged into HEAD. Force delete?":
        "此分支尚未合并到 HEAD，确定要强制删除吗？",
    "Select or create a new remote by typing its name and selecting it":
        "输入远程仓库名称并选择，以选择或创建远程仓库",
    "Select or create a new remote branch by typing its name and selecting it":
        "输入远程分支名称并选择，以选择或创建远程分支",
    "Select a remote": "选择远程仓库",
    "This takes longer: Getting status": "这需要一些时间：正在获取状态",
    "Missing object IDs in both Git trees while comparing file:":
        "比较文件时，两个 Git 树都缺少对象 ID：",
    "Merge conflict was not reproduced.": "未能重现合并冲突。",
    "Pull did not produce a commit to check out.": "拉取没有产生可检出的提交。",
    "Push rejected because the tag already exists on the remote.":
        "推送被拒绝，因为远程仓库中已存在该标签。",
    "Push rejected. Pull changes from the remote, resolve any conflicts, then push again.":
        "推送被拒绝。请先从远程拉取变更、解决冲突，然后再次推送。",
    "Git: Going into offline mode. Future network errors will no longer be displayed.":
        "Git：正在进入离线模式，后续网络错误将不再显示。",
    "ObsidianGit: Base path does not exist": "ObsidianGit：基础路径不存在",
    "Cannot find a Git repository. Please create one via the given command, clone an existing repo or configure repo location.":
        "找不到 Git 仓库。请使用给出的命令创建仓库、克隆已有仓库，或配置仓库位置。",
    "Paused automatic routines.": "自动任务已暂停。",
    "Resumed automatic routines.": "自动任务已恢复。",
    "Open in default app": "用默认应用打开",
    "Show in system explorer": "在系统文件管理器中显示",
    "Automatic routines are currently paused.": "自动任务当前已暂停。",
    "It seems like you are not using GitHub": "看起来你没有使用 GitHub",
    Show: "显示",
    date: "日期",
    "Moment.js documentation": "Moment.js 文档",
    "Feature guide and quick examples": "功能指南和快速示例",
    "Hide everything, to only show the age-colored sidebar.":
        "隐藏所有内容，仅显示按时间着色的侧栏。",
    "By default (deactivated), each line only shows the newest commit where it was changed.":
        "默认（未启用）时，每一行只显示它最近一次变更所属的提交。",
    "With ": "使用",
    "same commit": "同一提交",
    "all commits": "所有提交",
    "It uses ": "它使用",
    "the originating": "最初的",
    "The time-zone in which the authoring date should be shown.\nEither your local time-zone (default),\nthe author's time-zone during commit creation or\n":
        "显示作者日期时使用的时区。\n可以是本地时区（默认）、\n创建提交时作者所在的时区，或\n",
    "The CSS color of the gutter text.": "侧栏文字的 CSS 颜色。",
    "It is highly recommended to use ": "强烈建议使用",
    "CSS variables": "CSS 变量",
    "See: ": "参见：",
    "List of available CSS variables in Obsidian": "Obsidian 可用 CSS 变量列表",
    "Format string": "格式字符串",
    "Commit message": "提交信息",
    "Type your commit message": "输入提交信息",
    "Prefix date": "日期前置",
    "Suffix date": "日期后置",
    "Commit with the date prefixed": "提交信息前置日期",
    "Commit with the date suffixed": "提交信息后置日期",
    Cancel: "取消",
    Save: "保存",
    "Mark resolved": "标记为已解决",
    "No conflicts left": "没有剩余冲突",
    Cut: "剪切",
    Paste: "粘贴",
    "Paste as plain text": "以纯文本粘贴",
    "Select all": "全选",
    "Merge in progress": "正在合并",
    "Git is combining the version in your vault with changes from another version. The merge must be committed before the plugin can push or resume automatic commits.":
        "Git 正在将库中的版本与另一个版本的变更合并。必须先提交合并结果，插件才能推送或恢复自动提交。",
    "Resolve the conflicts": "解决冲突",
    "Git could not combine some parts automatically. Open each conflicted file and review every highlighted conflict block.":
        "Git 无法自动合并部分内容。请打开每个冲突文件，检查所有高亮的冲突块。",
    "Choose “Keep ours” for your local text, “Keep theirs” for the incoming text, “Keep both”, or edit the block manually.":
        "选择“保留我方”使用本地文本，选择“保留对方”使用传入文本，也可以“保留双方”或手动编辑冲突块。",
    "When the file's conflict count reaches zero, select the plus icon next to it to mark it as resolved.":
        "文件的冲突数量变为零后，点击旁边的加号图标将其标记为已解决。",
    "Repeat this for every file in the Conflicts section.":
        "对“冲突”区域中的每个文件重复此操作。",
    "All conflicts have been marked as resolved.": "所有冲突都已标记为已解决。",
    "The merge is still active until you commit the staged changes.":
        "在提交已暂存的变更前，合并仍处于进行中。",
    "Finish the merge": "完成合并",
    "After the Conflicts section is empty, enter a commit message and commit the staged changes. This finishes the merge. You can then push normally.":
        "“冲突”区域清空后，输入提交信息并提交已暂存的变更。这样就完成了合并，之后可以正常推送。",
    "Got it": "知道了",
    "Rebase in progress": "正在变基",
    "Git is replaying commits on top of another version. Automatic commits wait until the rebase is finished or aborted. The plugin can help resolve and stage conflicts, but cannot continue or abort a rebase.":
        "Git 正在另一个版本之上重放提交。变基完成或中止前，自动提交会等待。插件可以帮助解决并暂存冲突，但不能继续或中止变基。",
    "Continue the rebase": "继续变基",
    "Resolve each conflicted file and select the plus icon to stage it. Then open a terminal in the repository and run:":
        "解决每个冲突文件并点击加号暂存，然后在仓库中打开终端并运行：",
    "Repeat if Git stops at another conflict. Use rebase --continue rather than a normal commit to finish the rebase.":
        "如果 Git 在另一个冲突处停止，请重复操作。使用 rebase --continue，而不是普通提交，来完成变基。",
    "Abort the rebase": "中止变基",
    "To cancel the rebase and return to the original branch state, run in the same terminal:":
        "要取消变基并返回原分支状态，请在同一终端中运行：",
    "Refresh Source Control after continuing or aborting to update the repository status.":
        "继续或中止后刷新源代码管理，以更新仓库状态。",
};

const replacements = Object.entries({
    "Switched to ": "已切换到 ",
    "Deleted branch ": "已删除分支 ",
    "Auto commit and sync": "自动提交并同步",
    "Auto commit interval": "自动提交间隔",
    "Auto commit": "自动提交",
    "Commit and sync": "提交并同步",
    "Commit message": "提交信息",
    "Commit changes every X minutes.": "提交变更每隔 X 分钟。",
    "Commit changes": "提交变更",
    "Pull changes": "拉取变更",
    "Push commits": "推送提交",
    "Set to 0 to disable.": "设置为 0 可禁用。",
    "Set to 0 to disable": "设置为 0 可禁用",
    "。 ": "。",
    "every X minutes": "每隔 X 分钟",
    "(minutes)": "（分钟）",
    " （": "（",
    " (": "（",
    "interval (minutes)": "间隔（分钟）",
    "after stopping file edits": "停止编辑文件后",
    "Start the automatic": "启动自动",
    "latest commit": "最新提交",
    "glob mode": "匹配模式",
    "Globs for auto": "自动任务的匹配规则",
    "Specify custom": "指定自定义",
    Placeholders: "占位符",
    "Auto pull": "自动拉取",
    "Auto push": "自动推送",
    "Commit-and-sync": "提交并同步",
    Commit: "提交",
    Pull: "拉取",
    Push: "推送",
}).sort(([a], [b]) => b.length - a.length);

export function zh(text: string): string {
    const exact = translations[text];
    if (exact) return exact;

    return replacements.reduce(
        (translated, [source, target]) => translated.replaceAll(source, target),
        text
    );
}

export function localizeSettingDefinitions(
    definitions: SettingDefinitionItem[]
): SettingDefinitionItem[] {
    const visit = (items: unknown[]): void => {
        for (const raw of items) {
            const item = raw as LocalizableSetting;
            if (typeof item.name === "string") item.name = zh(item.name);
            if (typeof item.desc === "string") item.desc = zh(item.desc);
            if (typeof item.heading === "string")
                item.heading = zh(item.heading);
            if (Array.isArray(item.items)) visit(item.items);

            const control = item.control as LocalizableControl | undefined;
            if (control && typeof control.options === "object") {
                const options = control.options as Record<string, unknown>;
                for (const [key, value] of Object.entries(options)) {
                    if (typeof value === "string") options[key] = zh(value);
                }
            }
        }
    };

    visit(definitions);
    return definitions;
}
