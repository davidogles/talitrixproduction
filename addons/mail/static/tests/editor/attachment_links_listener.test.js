import { mailModels } from "../mail_test_helpers";
import { setupEditor } from "@html_editor/../tests/_helpers/editor";
import { insertText } from "@html_editor/../tests/_helpers/user_actions";
import { MAIN_PLUGINS } from "@html_editor/plugin_sets";
import { AttachmentLinksListenerPlugin } from "@mail/editor/plugins/attachment_links_listener/attachment_links_listener_plugin";
import { expect, test } from "@odoo/hoot";
import { animationFrame, press } from "@odoo/hoot-dom";
import { defineModels, patchWithCleanup } from "@web/../tests/web_test_helpers";

const patchUpload = (editor) => {
    return new Promise((resolve) => {
        patchWithCleanup(editor.services.uploadLocalFiles, {
            async upload() {
                resolve();
                return [{ id: 1, name: "file.txt" }];
            },
        });
    });
};

defineModels(mailModels);

test("Check html_editor AttachmentLinksListenerPlugin callback on adding and removing a file", async () => {
    const { editor } = await setupEditor("<p>[]<br></p>", {
        config: {
            Plugins: [...MAIN_PLUGINS, AttachmentLinksListenerPlugin],
            onAttachmentLinksChange: (addRemoveEvent) => {
                expect.step(addRemoveEvent);
            },
        },
    });
    const mockedUpload = patchUpload(editor);
    // Open powerbox.
    await insertText(editor, "/file");
    await animationFrame();
    // Select first command ("Upload a file")
    await press("Enter");
    await animationFrame();
    // Check that there's no media dialog.
    expect(".o_select_media_dialog").toHaveCount(0);
    await mockedUpload;
    // Check that the file card was inserted
    expect(".odoo-editor-editable .o_file_box").toHaveCount(1);
    // Remove the file card
    await press("Backspace");
    // Check that the file card was removed
    expect(".odoo-editor-editable .o_file_box").toHaveCount(0);
    // Verify that we have received the attachment add & remove events from the AttachmentLinksListenerPlugin
    expect.verifySteps([
        { addedAttachments: [1], removedAttachments: [] },
        { addedAttachments: [], removedAttachments: [1] },
    ]);
});
