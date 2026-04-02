import { useQuery } from "@tanstack/react-query"
import type { JSX } from "react"
import productAPI from "../../entity/product/api/prodict-api"
import { useParams } from "react-router"
import Loader from "../../widgets/loader/loader"
import ProductChangeParent from "../../features/product/product-change-parent/product-change-parent"
import type { ProductType } from "../../entity/product/types/product-types"
import {Link} from 'react-router'


type Params = {
    id: string;
};

function OneProductPage(): JSX.Element {
    const { id } = useParams<Params>();

    const { data: product, isLoading, isError, error } = useQuery<ProductType>({
        queryKey: ['product', id], 
        queryFn: () => productAPI.getOneProduct(id!), 
        enabled: !!id
    });

    if (isLoading) return <Loader />;
    
    if (isError || !product) {
        return <>{error instanceof Error ? error.message : 'Ошибка загрузки'}</>;
    }

    return (
        <>
            <div>
                <h3>name: {product.name}</h3>
                <p>parentName: {product.parentName}</p>
                <p>typeName: {product.typeName}</p>
            </div>
            <Link to={`/products/${product.id}/status`}><button>Перейти на склад</button></Link>
            <ProductChangeParent product={product} />
        </>
    );
}

export default OneProductPage