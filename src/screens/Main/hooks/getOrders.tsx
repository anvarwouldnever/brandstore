import { useEffect, useState } from "react";
import { GetOrders } from "../../../api/methods/order/order";
import { alertHandler } from "../../../network/alertHandler";
import { checkNetwork } from "../../../network/checkNetwork";

let cachedOrders: any[] = [];
let cachedMeta = { current_page: 1, last_page: 1 };
let cachedRegionCounts: Record<string, number> = {};

export const getOrders = (type = "on_the_way") => {
    
    const [orders, setOrders] = useState<any[]>(cachedOrders);
    const [regionCounts, setRegionCounts] = useState<Record<string, number>>(cachedRegionCounts);
    const [page, setPage] = useState(cachedMeta.current_page);
    const [lastPage, setLastPage] = useState(cachedMeta.last_page);

    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    const countOrdersByRegion = (ordersList: any[]) => {
        const counts: Record<string, number> = {};
        ordersList.forEach(order => {
            const regionName = order?.address?.region?.name || "Не указан";
            counts[regionName] = (counts[regionName] || 0) + 1;
        });
        return counts;
    };

    const fetchOrders = async (pageNumber = 1, isRefresh = false) => {
        if (pageNumber > lastPage && !isRefresh) return;

        try {
            
            const network = await checkNetwork()
            if (!network) { alertHandler(); return; }

            isRefresh ? setRefreshing(true) : setLoadingMore(true);

            const res = await GetOrders(pageNumber, type);
            const { data, meta } = res.data;

            const newOrders = pageNumber === 1 ? data : [...cachedOrders, ...data];

            cachedOrders = newOrders;
            cachedMeta = meta;

            const counts = countOrdersByRegion(newOrders);
            cachedRegionCounts = counts;

            setOrders(newOrders);
            setRegionCounts(counts);
            setPage(meta.current_page);
            setLastPage(meta.last_page);
        } catch (e: any) {
            console.log(e?.response?.data);
        } finally {
            isRefresh ? setRefreshing(false) : setLoadingMore(false);
        }
    };

    useEffect(() => {
        if (cachedOrders.length === 0) fetchOrders(1, true);
        else setRegionCounts(cachedRegionCounts);
    }, [type]);

    return { orders, regionCounts, refreshing, loadingMore, loadMore: () => !loadingMore && fetchOrders(page + 1), refresh: () => fetchOrders(1, true) };
};