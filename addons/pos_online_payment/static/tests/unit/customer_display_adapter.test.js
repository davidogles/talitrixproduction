import { test, expect } from "@odoo/hoot";
import { CustomerDisplayPosAdapter } from "@point_of_sale/app/customer_display/customer_display_adapter";
import { setupPosEnv } from "@point_of_sale/../tests/unit/utils";
import { definePosModels } from "@point_of_sale/../tests/unit/data/generate_model_definitions";
import "@pos_online_payment/overrides/customer_display_overrides/customer_display_adapter";

definePosModels();

test("formatOrderData includes online payment data for customer display", async () => {
    const store = await setupPosEnv();
    const order = store.addNewOrder();
    order.onlinePaymentData = {
        formattedAmount: "$ 17.85",
        qrCode: "https://example.com/qr",
        orderName: "Order 0001",
    };

    const adapter = new CustomerDisplayPosAdapter();
    adapter.formatOrderData(order);

    expect(adapter.data.onlinePaymentData).toEqual(order.onlinePaymentData);
    expect(adapter.data.onlinePaymentData).not.toBe(order.onlinePaymentData);
});
