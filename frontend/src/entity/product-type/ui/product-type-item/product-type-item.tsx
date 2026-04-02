import { useState, type JSX } from "react"
import type { ProductTypesType } from "../../types/product-type"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import productTypeAPI from "../../api/product-type-api"
import ProductTypeUpdateForm from "../../../../features/product-type/Product-type-update-form/ProductTypeUpdateForm"



function ProductTypeItem({type} : {type : ProductTypesType}) : JSX.Element {
    const[onShow, setOnShow] = useState<boolean>(false)

    const queryClient = useQueryClient()

const deleteMutation = useMutation({
    mutationFn: (ID : string) => productTypeAPI.deleteProductType(ID),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey : ['product-type']})
    }
})



return (
    <div>
        <h3>{type.name}</h3>
        <button onClick={() => deleteMutation.mutate(type.id)}>Удалить</button>
        <button onClick={() => setOnShow(prev => !prev)}>{onShow ? 'Закрыть ': 'Обновить'}</button>
        {onShow && <ProductTypeUpdateForm productType={type} />}
    </div>
)
}

export default ProductTypeItem
