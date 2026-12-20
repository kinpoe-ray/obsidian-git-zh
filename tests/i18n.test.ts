import { describe, expect, it } from "vitest";
import { localizeSettingDefinitions, zh } from "src/i18n";

describe("Chinese localization", () => {
    it("translates commands without changing command IDs", () => {
        expect(zh("Commit-and-sync")).toBe("提交并同步");
        expect(zh("Stage current file")).toBe("暂存当前文件");
        expect(zh("Open source control view")).toBe("打开源代码管理视图");
        expect(zh("No Git repository found.")).toBe("未找到 Git 仓库。");
        expect(zh("Paste as plain text")).toBe("以纯文本粘贴");
    });

    it("translates dynamic setting labels and descriptions", () => {
        expect(zh("Auto commit interval (minutes)")).toBe(
            "自动提交间隔（分钟）"
        );
        expect(zh("Commit changes every X minutes. Set to 0 to disable.")).toBe(
            "提交变更每隔 X 分钟。设置为 0 可禁用。"
        );
    });

    it("walks nested setting pages, groups, and dropdown options", () => {
        const definitions = localizeSettingDefinitions([
            {
                name: "Sync",
                desc: "Pull, merge, and commit-and-sync behavior.",
                items: [
                    {
                        heading: "Pull",
                        control: {
                            options: {
                                merge: "Merge",
                                reset: "Other sync service (update HEAD only)",
                            },
                        },
                    },
                ],
            },
        ] as never);

        expect(definitions[0]).toMatchObject({
            name: "同步",
            desc: "拉取、合并以及“提交并同步”的行为。",
        });
        expect(
            (definitions[0] as never as { items: never[] }).items[0]
        ).toMatchObject({
            heading: "拉取",
            control: {
                options: {
                    merge: "合并",
                    reset: "其他同步服务（仅更新 HEAD）",
                },
            },
        });
    });
});
