# Git 中文版（git-zh）

这是基于 [Vinzent03/obsidian-git](https://github.com/Vinzent03/obsidian-git) `2.44.0` 的简体中文版本。

项目目标是只翻译界面和提示，不重写 Git 同步逻辑，保持 Windows、macOS 和 Obsidian Mobile（iOS / HTTPS Git）的行为与上游一致。

## 当前状态

- 插件 ID：`git-zh`
- 显示名称：`Git 中文版`
- 基线版本：`2.44.0`
- 当前版本：`2.44.0-zh.1`
- 移动端：保留上游的实验性支持；使用 HTTPS，不支持 SSH、rebase 和子模块
- 设置迁移：首次启用时读取 `obsidian-git` 的 `data.json` 和本地设置，不删除旧设置

## 开发

环境要求：Node.js `>=24`、pnpm `>=11`。

```sh
pnpm install
pnpm run tsc
pnpm run svelte
pnpm run lint
pnpm run test
pnpm run build
```

构建后将根目录的 `main.js`、`manifest.json` 和 `styles.css` 复制到测试库：

```text
<测试库>/.obsidian/plugins/git-zh/
```

然后在 Obsidian 的第三方插件中启用 `Git 中文版`。测试时先禁用原版 `obsidian-git`，避免两个插件同时注册 Git 事件。

## 更新上游

当前仓库保留上游远程 `upstream`，每次升级前先在独立分支合并上游，再补充翻译和回归测试：

```sh
git fetch upstream --tags
git switch -c upstream-<version>
git merge <version>
```

发布前至少在桌面端和 iPhone 真机验证：启动时拉取、手动 Pull、Commit、Push、自动同步、网络失败提示和冲突保护。

## 许可证

本项目继承上游 MIT License。原作者版权和许可证文件保留在仓库中。
