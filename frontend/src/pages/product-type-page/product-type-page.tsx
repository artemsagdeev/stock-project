import type { JSX } from "react"
import productTypeAPI from "../../entity/product-type/api/product-type-api"
import Loader from "../../widgets/loader/loader"
import type { ProductTypesType } from "../../entity/product-type/types/product-type"
import { useQuery } from "@tanstack/react-query"
import ProductTypeCreateForm from "../../features/product-type/product-type-create-form/product-type-create-form"
import ProductTypeItem from "../../entity/product-type/ui/product-type-item/product-type-item"


function ProductTypePage() : JSX.Element{

    const { data : prodictsTypeList = [], isLoading, isError, error } = useQuery({
        queryKey: ['product-type'],
        queryFn: () => productTypeAPI.getAllProductType()
    })


if(isLoading) {
    return <Loader/>
}

if(isError){
    return <>{String(error.message)}</>
}
    
return (
    <>
    <ProductTypeCreateForm/>
        {
            prodictsTypeList.map((type : ProductTypesType) => (
                <ProductTypeItem type={type}/>
            ))
        }
    </>
)
}

export default ProductTypePage
