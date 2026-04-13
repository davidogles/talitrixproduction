import { _t } from "@web/core/l10n/translation";
import { patch } from '@web/core/utils/patch';
import { url } from '@web/core/utils/urls';

import { PaymentForm } from '@payment/interactions/payment_form';

patch(PaymentForm.prototype, {

    /**
     * Create an event listener for the payment submit buttons located outside the payment form.
     *
     * Buttons that are inside the payment form are ignored as they are already handled by the
     * payment form.
     *
     * @override
     */
    setup() {
        super.setup();
        const submitButtons = document.querySelectorAll('button[name="o_payment_submit_button"]');
        const boundSubmitForm = this.submitForm.bind(this);
        submitButtons.forEach(submitButton => {
            if (!this.el.contains(submitButton)) { // The button is outside the payment form.
                submitButton.addEventListener('click', boundSubmitForm);
                this.registerCleanup(
                    () => submitButton.removeEventListener('click', boundSubmitForm)
                );
            }
        });

        const params = new URLSearchParams(window.location.search);
        const errorMessage = params.get("payment_error_message")
        if (errorMessage) {
            params.delete("payment_error_message")
            // Avoid redirecting while cleaning url from error message
            history.replaceState(
                null, '', url(window.location.pathname, Object.fromEntries(params))
            );
            this._displayErrorDialog(
                _t("Payment processing failed"), errorMessage || defaultErrorMessage
            );
        }
    },
});
