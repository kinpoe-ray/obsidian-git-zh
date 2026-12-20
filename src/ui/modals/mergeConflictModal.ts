import { Modal } from "obsidian";
import { zh } from "src/i18n";
import type ObsidianGit from "src/main";

export class MergeConflictModal extends Modal {
    constructor(private readonly plugin: ObsidianGit) {
        super(plugin.app);
    }

    onOpen(): void {
        const { contentEl, titleEl } = this;
        const conflicts = this.plugin.cachedStatus?.conflicted ?? [];

        titleEl.setText(zh("Merge in progress"));
        contentEl.addClass("obsidian-git-merge-help");
        contentEl.createEl("p", {
            text: zh("Git is combining the version in your vault with changes from another version. The merge must be committed before the plugin can push or resume automatic commits."),
        });

        if (conflicts.length > 0) {
            contentEl.createEl("h3", { text: zh("Resolve the conflicts") });
            contentEl.createEl("p", {
                text: zh("Git could not combine some parts automatically. Open each conflicted file and review every highlighted conflict block."),
            });

            const steps = contentEl.createEl("ol");
            steps.createEl("li", {
                text: zh("Choose “Keep ours” for your local text, “Keep theirs” for the incoming text, “Keep both”, or edit the block manually."),
            });
            steps.createEl("li", {
                text: zh("When the file's conflict count reaches zero, select the plus icon next to it to mark it as resolved."),
            });
            steps.createEl("li", {
                text: zh("Repeat this for every file in the Conflicts section."),
            });
        } else {
            const resolved = contentEl.createDiv({
                cls: "obsidian-git-merge-help-resolved",
            });
            resolved.createEl("strong", {
                text: zh("All conflicts have been marked as resolved."),
            });
            resolved.createDiv({
                text: zh("The merge is still active until you commit the staged changes."),
            });
        }

        contentEl.createEl("h3", { text: zh("Finish the merge") });
        contentEl.createEl("p", {
            text: zh("After the Conflicts section is empty, enter a commit message and commit the staged changes. This finishes the merge. You can then push normally."),
        });

        const buttons = contentEl.createDiv({ cls: "modal-button-container" });
        const close = buttons.createEl("button", {
            cls: "mod-cta",
            text: zh("Got it"),
        });
        close.addEventListener("click", () => this.close());
    }

    onClose(): void {
        this.contentEl.empty();
    }
}
