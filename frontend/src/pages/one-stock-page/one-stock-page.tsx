import type { JSX } from "react"
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getlines } from "../../entity/stock/api/stockApi";
import type { StockItemType } from "../../entity/stock/types/Stock-types";
import Loader from "../../widgets/loader/loader";

type Params = {
    id: string;
};

function OneStockPage() : JSX.Element {

    const { id } = useParams<Params>();

    if (!id) return <>Неверный ID</>;

const { data: stock, isLoading, isError, error } = useQuery<StockItemType>({
    queryKey: ['stock', id], 
    queryFn: () => getlines(id),
    enabled: !!id
});

if (isLoading) {
    return <Loader/>
}

if (isError) {
    return <>{String(error.message)}</>
}

return (
    <div>
        {
            <div>
                <h3>Дата : {stock?.documentDate}</h3>
                <p>Перемещение : {stock?.kind}</p>
                <p>{stock?.lines?.map((line) => (
                    <div>
                        <h4>Комментарий : {line.comment}</h4>
                        <p>Статус : {line.inStock ? 'В наличии' : 'Не в наличии'}</p>
                        <p>Название : {line.productName}</p>
                        <p>Количество : {line.quantity}</p>
                    </div>
                ))}</p>
            </div>
        }
    </div>
)
}

export default OneStockPage

