# Part of Odoo. See LICENSE file for full copyright and licensing details.
from odoo import api, SUPERUSER_ID


def migrate(cr, version):
    env = api.Environment(cr, SUPERUSER_ID, {})
    for company in env['res.company'].search([('chart_template', '=', 'ph')], order="parent_path"):
        l10n_ph_tax_purchase_vat_12_import = env['account.tax'].with_company(company).with_context(active_test=False).search([('name', '=', '12% I')])
        l10n_ph_tax_group_vat_12 = env['account.tax.group'].with_company(company).search([('name', '=', 'VAT 12%')])
        l10n_ph_tax_purchase_vat_12_import.tax_group_id = l10n_ph_tax_group_vat_12
