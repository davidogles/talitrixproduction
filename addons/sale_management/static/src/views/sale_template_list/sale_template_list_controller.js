import { ListController } from "@web/views/list/list_controller";

import { SaleTemplateDropdown } from "./sale_template_dropdown";

export class SaleTemplateListController extends ListController {
    static components = {
        ...ListController.components,
        SaleTemplateDropdown,
    };
}