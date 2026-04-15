from odoo import models


class PosOrder(models.Model):
    _inherit = 'pos.order'

    def _get_extra_fields_data_for_payments(self, payment_data):
        return {
            **super()._get_extra_fields_data_for_payments(payment_data),
            'razorpay_reverse_ref_no': payment_data.get('razorpay_reverse_ref_no'),
            'razorpay_p2p_request_id': payment_data.get('razorpay_p2p_request_id'),
        }
