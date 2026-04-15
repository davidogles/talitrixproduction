import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { SelectionField, selectionField } from "@web/views/fields/selection/selection_field";

export class NullableSelectionField extends SelectionField {
    setup() {
        super.setup();
        this.props.record.fields[this.props.name].selection.unshift([false, _t('None')]);
    }
}

registry.category("fields").add("nullable_selection", {
    ...selectionField,
    component: NullableSelectionField,
});
