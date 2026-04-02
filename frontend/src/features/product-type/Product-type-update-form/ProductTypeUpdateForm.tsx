import { yupResolver } from "@hookform/resolvers/yup"
import type { JSX } from "react"
import { useForm } from "react-hook-form"
import CreateProductTypeSchema from "../../../entity/product-type/models/product-type-schema"
import type { ProductTypesType, CreateProductTypeType } from "../../../entity/product-type/types/product-type"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import productTypeAPI from "../../../entity/product-type/api/product-type-api"


interface Props {
    productType: ProductTypesType; 
    onSuccess?: () => void;
}

function ProductTypeUpdateForm({ productType, onSuccess }: Props): JSX.Element {
    const queryClient = useQueryClient()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<CreateProductTypeType>({
        resolver: yupResolver(CreateProductTypeSchema),
        defaultValues: {
            name: productType.name 
        }
    })

    const mutationUpdate = useMutation({
        mutationFn: (updateData: CreateProductTypeType) => 
            productTypeAPI.UpdateProductType(productType.id, updateData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['product-type'] })
            queryClient.invalidateQueries({ queryKey: ['product-type', productType.id] })
            onSuccess?.()
        }
    })

    const submit = (data: CreateProductTypeType) => {
        mutationUpdate.mutate(data)
    }

    return (
        <form onSubmit={handleSubmit(submit)}>
            <label>
                <input 
                    type="text" 
                    placeholder="Название типа" 
                    {...register('name')} 
                />
                {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
            </label>

            <button type="submit" disabled={mutationUpdate.isPending}>
                {mutationUpdate.isPending ? 'Сохранение...' : 'Обновить тип продукта'}
            </button>
            
            {mutationUpdate.isError && (
                <p style={{ color: 'orange' }}>Ошибка при обновлении</p>
            )}
        </form>
    )
}

export default ProductTypeUpdateForm