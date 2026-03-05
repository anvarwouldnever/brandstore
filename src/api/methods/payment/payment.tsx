import api from "../../api";

export const GetPayments = () => {
    return api.get("/api/order/payments", {
        params: {
            type: "carrier",
        },
    });
};

export const UpdatePayment = (orderId: number, paymentId: number, cashAmount?: number, cardAmount?: number) => {
    const body: any = {
        payment_id: paymentId
    };
  
    if (paymentId === 5) { 
        body.invoices = {};
    
        if (cashAmount && cashAmount > 0) {
            body.invoices["1"] = {
                price: cashAmount
            };
        }
    
        if (cardAmount && cardAmount > 0) {
            body.invoices["4"] = {
                price: cardAmount
            };
        }
    }
  
    return api.post(`/api/carrier/order/update/${orderId}`, body);
};

export const ChangeOrderStatus = (orderId: number, status: string) => {
    return api.post(`/api/carrier/order/change/${orderId}`, null, {
        params: { change: status }
    });
};