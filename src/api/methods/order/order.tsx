import api from "../../api";

export const GetOrders = (page = 1, type = "on_the_way") => {
    return api.get("/api/carrier/order", {
        params: {
            page,
            type
        },
    });
};

