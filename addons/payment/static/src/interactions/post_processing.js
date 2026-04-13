import { rpc } from "@web/core/network/rpc";
import { registry } from "@web/core/registry";
import { Interaction } from "@web/public/interaction";

export class PaymentPostProcessing extends Interaction {
    static selector = "div[name='o_payment_status']";

    setup() {
        // Create a bus listener to trigger post-processing
        this.notificationType = "payment.notify_transaction_processed";
        this.notificationChannel = this.el.dataset.notificationChannel;
        this.busService = this.services.bus_service;
        this.busService.addChannel(this.notificationChannel);
        this.triggerPostProcessingBind = this.triggerPostProcessing.bind(this);
        this.busService.subscribe(this.notificationType, this.triggerPostProcessingBind);
        this.landingRoute = this.el.dataset.landingRoute;

        // Redirect automatically after 5 seconds
        this.redirectTimeout = this.waitForTimeout(() => {
            this.cleanupAndRedirect();
        }, 5000);
    }

    async willStart() {
        // Call the postprocessing rpc in case the notification was received before creating the
        // channel.
        await this.callPostProcessingRPC(true);
    }

    async triggerPostProcessing() {
        clearTimeout(this.redirectTimeout);
        await this.callPostProcessingRPC();
        this.cleanupAndRedirect();
    }

    /**
     * Call the post-processing RPC and update the landing route.
     *
     * If `checkFinalState` is true checks if the transaction reached a final state and redirects,
     * used when it’s uncertain whether the RPC trigger notification was received.
     *
     * Ignores `ValidationError` it is most likely a concurrency error because the same rpc that
     * trigger post-processing is called twice in a row.
     *
     * @param {boolean} [checkFinalState=false] - Whether to verify final state and redirect.
     * @returns {Promise<void>}
     */
    async callPostProcessingRPC(checkFinalState = false) {
        try {
            const postProcessingData = await rpc(
                "/payment/post_process",
                { csrf_token: odoo.csrf_token },
            );
            this.landingRoute = postProcessingData.landing_route;
            if (checkFinalState) {
                const finalStates = new Set(["authorized", "done", "cancel", "error"]);
                if (finalStates.has(postProcessingData.state)) {
                    this.cleanupAndRedirect();
                }
            }
        } catch (error) {
            if (error.exceptionName !== "odoo.exceptions.ValidationError") {
                throw error;
            }
        };

    }

    /**
     * Clean up bus subscriptions and redirect to the landing route.
     */
    cleanupAndRedirect() {
        // Make sure bus listener is disposed properly on redirect
        if (this.landingRoute) {
            this.busService.unsubscribe(this.notificationType, this.triggerPostProcessingBind);
            this.busService.deleteChannel(this.notificationChannel);
            window.location = this.landingRoute;
        }
    }
}

registry
    .category("public.interactions")
    .add("payment.payment_post_processing", PaymentPostProcessing);
