import { animationFrame } from "@odoo/hoot-mock";
import { registry } from "@web/core/registry";
import { buildEditableInteractions } from "@website/core/website_edit_service";
import { setupInteractionWhiteList, startInteractions } from "@web/../tests/public/helpers";
import { Website } from "./mock_server/mock_models/website";
import { WebsitePage } from "./mock_server/mock_models/website_page";
import { WebsiteTrack, WebsiteVisitor } from "./mock_server/mock_models/website_visitor";
import { getStructureSnippet } from "./builder/website_helpers";

export async function switchToEditMode(core) {
    core.stopInteractions();
    const activeInteractions = setupInteractionWhiteList.getWhiteList();
    const unmatchedInteractions = activeInteractions ? new Set(activeInteractions) : new Set();
    const builders = registry.category("public.interactions.edit").getEntries();
    for (const [key, builder] of builders) {
        if (activeInteractions && !activeInteractions.includes(key)) {
            builder.isAbstract = true;
        }
        unmatchedInteractions.delete(key);
    }
    if (unmatchedInteractions.size) {
        throw new Error(`White-listed Interaction does not exist: ${[...unmatchedInteractions]}.`);
    }
    const Interactions = builders.map((builder) => builder[1]);
    const editableInteractions = buildEditableInteractions(Interactions);
    core.activate(editableInteractions);
    await animationFrame();
}

/**
 * @param {string | string[]} snippetName
 * @param {Object} [options]
 * @param {function(HTMLElement): void} [options.modifyEl] - callback to modify the snippet
 *   element before the interaction starts. Receives the root snippet element.
 */
export async function startInteractionsWithSnippet(snippetName, options = {}) {
    const { modifyEl, ...startOptions } = options;
    let html = "";
    const snippetNames = Array.isArray(snippetName) ? snippetName : [snippetName];
    for (const name of snippetNames) {
        debugger;
        const el = await getStructureSnippet(name);
        if (modifyEl) {
            modifyEl(el);
        }
        html += el.outerHTML;
    }
    return startInteractions(html, startOptions);
}

export const websiteModels = {
    Website,
    WebsitePage,
    WebsiteTrack,
    WebsiteVisitor,
};
