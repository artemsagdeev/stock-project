import { useQuery } from "@tanstack/react-query"
import type { JSX } from "react"
import productAPI from "../../entity/product/api/prodict-api"
import type { ProductType } from "../../entity/product/types/product-types"
import Loader from "../../widgets/loader/loader"
import ProductCreateForm from "../../features/product/product-create-form/product-create-form"
import ProductItem from "../../entity/product/ui/product-item"


function ProductPage() : JSX.Element {

    const { data : prodictsList = [], isLoading, isError, error } = useQuery({
        queryKey: ['products'],
        queryFn: () => productAPI.getAllProducts()
    })


if(isLoading) {
    return <Loader/>
}

if(isError){
    return <>{String(error.message)}</>
}



return (
    <>
    <ProductCreateForm/>
    {
        prodictsList.map((product : ProductType) => (
            <ProductItem product={product} key={product.id}/>
        ))
    }
    </>
)
}

export default ProductPage
