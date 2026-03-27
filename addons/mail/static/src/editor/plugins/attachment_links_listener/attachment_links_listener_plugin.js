import { Plugin } from "@html_editor/plugin";

export class AttachmentLinksListenerPlugin extends Plugin {
    static id = "attachmentLinkListener";
    static dependencies = ["history"];

    resources = {
        ...(typeof this.config.onAttachmentLinksChange === "function" && {
            on_step_added_handlers: this.onStepAdded.bind(this),
        }),
    };

    onStepAdded({ step, isPreviewing }) {
        if (isPreviewing) {
            return;
        }
        const actions = {};
        for (const mutation of step?.mutations || []) {
            if (!["add", "remove"].includes(mutation?.type)) {
                continue;
            }
            const attachmentIds = this.extractAttachments(mutation.serializedNode);
            const isAdding = mutation.type === "add";
            for (const attachmentId of attachmentIds) {
                actions[attachmentId] = (actions[attachmentId] ?? 0) + (isAdding ? 1 : -1);
            }
        }
        const addedAttachments = [];
        const removedAttachments = [];
        for (const [attachmentId, count] of Object.entries(actions)) {
            if (count > 0) {
                addedAttachments.push(Number(attachmentId));
            } else if (count < 0) {
                removedAttachments.push(Number(attachmentId));
            }
        }
        if (addedAttachments.length || removedAttachments.length) {
            this.config.onAttachmentLinksChange({ addedAttachments, removedAttachments });
        }
    }

    extractAttachments(rootNode) {
        const attachmentIds = [];

        function visit(node) {
            if (!node) {
                return;
            }
            const { attributes = {}, children = [] } = node;
            const id = Number(attributes["data-attachment-id"]);
            if (id) {
                attachmentIds.push(id);
            }
            for (const child of children) {
                visit(child);
            }
        }

        visit(rootNode);
        return attachmentIds;
    }
}
