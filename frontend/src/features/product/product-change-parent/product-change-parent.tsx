import { yupResolver } from '@hookform/resolvers/yup'
import { type JSX } from 'react'
import { useForm } from 'react-hook-form'
import { ProductUpdateShema } from '../../../entity/product/models/product-schema' 
import productAPI from '../../../entity/product/api/prodict-api'
import type { ProductCreateType, ProductType } from '../../../entity/product/types/product-types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import productTypeAPI from '../../../entity/product-type/api/product-type-api'
import type { ProductTypesType } from '../../../entity/product-type/types/product-type'

interface Props {
    product: ProductType;
}

function ProductUpdateForm({ product }: Props): JSX.Element {
    const queryClient = useQueryClient()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<ProductCreateType>({
        resolver: yupResolver(ProductUpdateShema) as any,
        defaultValues: {
            name: product.name,
            typeId: product.typeId,
            parentId: product.parentId
        }
    })

    const mutationUpdateProduct = useMutation({
        mutationFn: (updateData: ProductCreateType) => 
            productAPI.patchProduct(product.id, updateData as any), 
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['product', product.id] })
        }
    })

    const { data: prodictsTypeList = [] } = useQuery<ProductTypesType[]>({
        queryKey: ['product-type'],
        queryFn: () => productTypeAPI.getAllProductType()
    })

    const { data: products = [] } = useQuery<ProductType[]>({
        queryKey: ['products'],
        queryFn: () => productAPI.getAllProducts()
    })

    const submit = (data: ProductCreateType) => {
        mutationUpdateProduct.mutate(data)
    }

    return (
        <form onSubmit={handleSubmit(submit)}>
            <label>
                Имя:
                <input type="text" {...register('name')} />
                {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
            </label>

            <label>
                Тип:
                <select {...register('typeId')}>
                    {prodictsTypeList.map((type) => (
                        <option key={type.id} value={type.id}>
                            {type.name}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Родитель:
                <select {...register('parentId')}>
                    <option value="">Без родителя</option>
                    {products
                        .filter(el => el.id !== product.id) 
                        .map(el => (
                            <option key={el.id} value={el.id}>
                                {el.name}
                            </option>
                        ))
                    }
                </select>
            </label>

            <button type='submit' disabled={mutationUpdateProduct.isPending}>
                {mutationUpdateProduct.isPending ? 'Сохранение...' : 'Обновить продукт'}
            </button>
            
            {mutationUpdateProduct.isError && (
                <p style={{ color: 'orange' }}>Ошибка при сохранении</p>
            )}
        </form>
    )
}

export default ProductUpdateForm
