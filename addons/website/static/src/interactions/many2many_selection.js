import { Interaction } from "@web/public/interaction";
import { registry } from "@web/core/registry";

export class Many2ManySelection extends Interaction {
    static selector = ".s_website_form_m2m_selection";

    dynamicContent = {
        ".dropdown-item": { "t-on-click": this.onOptionClick },
        ".s_website_form_m2m_pill_remove": { "t-on-click": this.onPillRemove },
    };

    setup() {
        this.selectEl = this.el.querySelector("select.s_website_form_input");
        this.pillsContainer = this.el.querySelector(".s_website_form_m2m_pills_container");
        this.initialSelectedStates = [...this.selectEl.options].map((opt) =>
            opt.hasAttribute("selected")
        );
        this.bsDropdown = Dropdown.getOrCreateInstance(this.pillsContainer);
        this.resizeObserver = new ResizeObserver(() => this.bsDropdown.update());
        this.resizeObserver.observe(this.pillsContainer);
        this.registerCleanup(() => {
            this.resizeObserver.disconnect();
            this.bsDropdown.hide();
            this.bsDropdown.dispose();
            [...this.selectEl.options].forEach((opt, i) => {
                this.setOptionSelected(opt.value, this.initialSelectedStates[i]);
            });
        });
    }

    /**
     * Sets the option's selection state and syncs the matching pill and
     * dropdown checkbox.
     *
     * @param {string} value Option value (record id).
     * @param {boolean} selected Whether the option should be selected.
     */
    setOptionSelected(value, selected) {
        const escaped = CSS.escape(value);
        const optionEl = this.selectEl.querySelector(`option[value="${escaped}"]`);
        optionEl.selected = selected;
        const pillEl = this.pillsContainer.querySelector(
            `.s_website_form_m2m_pill[data-value="${escaped}"]`
        );
        pillEl?.classList.toggle("d-none", !selected);
        const checkboxEl = this.el.querySelector(
            `.dropdown-item[data-value="${escaped}"] input[type=checkbox]`
        );
        if (checkboxEl) {
            checkboxEl.checked = selected;
        }
        const hasVisiblePill = !!this.pillsContainer.querySelector(
            ".s_website_form_m2m_pill:not(.d-none)"
        );
        this.pillsContainer
            .querySelector(".s_website_form_m2m_placeholder")
            .classList.toggle("d-none", hasVisiblePill);
    }

    /**
     * @param {Event} ev
     */
    onOptionClick(ev) {
        const dropdownItemEl = ev.currentTarget;
        const checkboxEl = dropdownItemEl.querySelector("input[type=checkbox]");
        this.setOptionSelected(dropdownItemEl.dataset.value, !checkboxEl.checked);
        this.selectEl.dispatchEvent(new Event("input", { bubbles: true }));
    }

    /**
     * @param {Event} ev
     */
    onPillRemove(ev) {
        const pillEl = ev.target.closest(".s_website_form_m2m_pill");
        this.setOptionSelected(pillEl.dataset.value, false);
        this.selectEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
}

registry.category("public.interactions").add("website.many2many_selection", Many2ManySelection);
