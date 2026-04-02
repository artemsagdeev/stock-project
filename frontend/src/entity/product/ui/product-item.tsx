import type { JSX } from "react"
import type { ProductType } from "../types/product-types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import productAPI from "../api/prodict-api"
import { Link } from "react-router"



function ProductItem({ product } : { product : ProductType }) : JSX.Element {


    const queryClient = useQueryClient()

const deleteMutation = useMutation({
    mutationFn: () => productAPI.deleteProducts(product.id),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey : ['products']})
    }
})

return (
    <div key={product.id}>
        <Link to={`/products/${product.id}`}><h3>name : {product.name}</h3></Link>
        <button onClick={() => deleteMutation.mutate()}>Удалить</button>
    </div>
)
}

export default ProductItem
