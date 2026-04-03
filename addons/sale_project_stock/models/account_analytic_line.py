# Part of Odoo. See LICENSE file for full copyright and licensing details.

from odoo import fields, models


class AccountAnalyticLine(models.Model):
    _inherit = 'account.analytic.line'

    billable_type = fields.Selection(selection_add=[('14_picking_entry', 'Inventory Transfer')])

    def _set_billable_cost(self):
        aals_delivery = self.filtered(lambda aal: aal.category == 'picking_entry')
        aals_delivery.billable_type = '14_picking_entry'
        super(AccountAnalyticLine, self - aals_delivery)._set_billable_cost()
