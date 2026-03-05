import api from "../../api";

export const GetRegions = () => {
    return api.get("/api/cities");
};