import { useParams } from 'react-router';
import { getStatus } from '../api/stockApi';
import { useQuery } from '@tanstack/react-query';

export function ProductStatus() {
const { productId } = useParams();

const { data: product, isLoading, isError, error } = useQuery({
    queryKey: ['status', productId],
    queryFn: () => getStatus(productId || ''),
    enabled: !!productId
});

if (isLoading) return <>Loading...</>;

if (isError) return <>Error: {error.message}</>;

if (!product) return <>Продукт не найден</>;

return (
<div>
<h1>Статус товара</h1>
<div>
<h2>Название: {product.productName}</h2>
<div><h2>{product.isStock ? 'В наличии' : 'Нет в наличии'}</h2></div>
<p>Количество: {product.quantity}</p>
<p>Обновлено: {new Date(product.updatedAt).toLocaleString()}</p>
</div>
</div>
);
}
