import { BaseOptionComponent } from "@html_builder/core/base_option_component";
import { useDomState } from "@html_builder/core/utils";
import { isImageSupportedForStyle } from "@html_builder/plugins/image/replace_media_option";
import { registry } from "@web/core/registry";

<<<<<<< a84777bc974e5d9352dde629492241c78bb7eaa8
/**
 * @typedef {((el: HTMLElement) => boolean | undefined)[]} can_have_hover_effect_predicates
 */

||||||| 3b9e5bb8f71eb8ad7cf906629337ed7949143b35
/**
 * @typedef {((el: HTMLElement) => Promise<boolean>)[]} hover_effect_allowed_predicates
 */

=======
>>>>>>> c76d451f17c67bd3782071b7eb4b62b64e5d3733
export class AnimateOption extends BaseOptionComponent {
    static id = "animate_option";
    static template = "website.AnimateOption";
    static dependencies = ["animateOption"];
    static props = {
        dropdownClass: { type: String, optional: true },
        requireAnimation: { type: Boolean, optional: true },
        slots: { type: Object, optional: true },
    };
    static defaultProps = {
        dropdownClass: "o-hb-select-dropdown",
        requireAnimation: false,
    };

    setup() {
        super.setup();
        this.state = useDomState(async (editingElement) => {
            const hasAnimateClass = editingElement.classList.contains("o_animate");
            this.getDirectionsItems = this.dependencies.animateOption.getDirectionsItems;
            const { getEffectsItems } = this.dependencies.animateOption;

            return {
                isOptionActive: this.isOptionActive(editingElement),
                hasAnimateClass: hasAnimateClass,
                canHover: await this.canHaveHoverEffect(editingElement),
                isLimitedEffect: this.limitedEffects.some((className) =>
                    editingElement.classList.contains(className)
                ),
                showIntensity: this.shouldShowIntensity(editingElement, hasAnimateClass),
                effectItems: getEffectsItems(this.isActiveItem),
                directionItems: this.getDirectionsItems(editingElement).filter(
                    (i) => !i.check || i.check(editingElement)
                ),
                isInDropdown: editingElement.closest(".dropdown"),
            };
        });
    }
    get limitedEffects() {
        // Animations for which the "On Scroll" and "Direction" options are not
        // available.
        return [
            "o_anim_flash",
            "o_anim_pulse",
            "o_anim_shake",
            "o_anim_tada",
            "o_anim_flip_in_x",
            "o_anim_flip_in_y",
        ];
    }

    isOptionActive(editingElement) {
        if (editingElement.matches("img")) {
            return isImageSupportedForStyle(editingElement);
        }
        return true;
    }

    shouldShowIntensity(editingElement, hasAnimateClass) {
        if (!hasAnimateClass) {
            return false;
        }
        if (!editingElement.classList.contains("o_anim_fade_in")) {
            return true;
        }

        const possibleDirections = this.getDirectionsItems()
            .map((i) => i.className)
            .filter(Boolean);
        const hasDirection = possibleDirections.some((direction) =>
            editingElement.classList.contains(direction)
        );

        return hasDirection;
    }
    // This is done as a stable fix
    // TODO: remove in master
    async canHaveHoverEffect(el) {
<<<<<<< a84777bc974e5d9352dde629492241c78bb7eaa8
        const proms = this.getResource("hover_effect_image_dataset_providers").map((p) => p(el));
        const datasets = await Promise.all(proms);
        const dataset = Object.assign({}, ...datasets);
        return this.checkPredicates("can_have_hover_effect_predicates", el, dataset) ?? false;
||||||| 3b9e5bb8f71eb8ad7cf906629337ed7949143b35
        const proms = this.getResource("hover_effect_allowed_predicates").map((p) => p(el));
        const settledProms = await Promise.all(proms);
        return settledProms.length && settledProms.every(Boolean);
=======
        return this.dependencies.animateOption.canHaveHoverEffect(el);
>>>>>>> c76d451f17c67bd3782071b7eb4b62b64e5d3733
    }
}

registry.category("website-options").add(AnimateOption.id, AnimateOption);
