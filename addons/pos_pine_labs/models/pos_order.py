from odoo import models


class PosOrder(models.Model):
    _inherit = 'pos.order'

    def _get_extra_fields_data_for_payments(self, payment_data):
        return {**super()._get_extra_fields_data_for_payments(payment_data), 'pine_labs_plutus_transaction_ref': payment_data.get('pine_labs_plutus_transaction_ref')}
