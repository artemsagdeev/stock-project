import { yupResolver } from "@hookform/resolvers/yup"
import type { JSX } from "react"
import { useForm } from "react-hook-form"
import CreateProductTypeSchema from "../../../entity/product-type/models/product-type-schema"
import type { CreateProductTypeType } from "../../../entity/product-type/types/product-type"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import productTypeAPI from "../../../entity/product-type/api/product-type-api"


function ProductTypeCreateForm() : JSX.Element{
const {
    register,
    handleSubmit,
    formState : { errors }
} = useForm({
    resolver : yupResolver(CreateProductTypeSchema)
})

const queryClient = useQueryClient()

const mutationCreateProductType = useMutation({
    mutationFn: (newProductType : CreateProductTypeType) => productTypeAPI.createProductType(newProductType),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['product-type']})
    }
})

const submit = (data : CreateProductTypeType) => {
    try {
        mutationCreateProductType.mutate(data)
    } catch (error) {
        console.log(error)
    }
}

return (
    <form onSubmit={handleSubmit(submit)}>
        <label>
            <input type="text" placeholder="name" {...register('name')}/>
            {errors?.name && <p style={{color : 'red'}}>{errors.name.message}</p>}
        </label>

        <button type="submit">Создать тип продукта</button>
    </form>
)
}

export default ProductTypeCreateForm
