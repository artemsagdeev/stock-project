import { yupResolver } from '@hookform/resolvers/yup'
import { type JSX } from 'react'
import { useForm } from 'react-hook-form'
import CreateProductSchema from '../../../entity/product/models/product-create-schema'
import productAPI from '../../../entity/product/api/prodict-api'
import type { ProductCreateType } from '../../../entity/product/types/product-types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import productTypeAPI from '../../../entity/product-type/api/product-type-api'
import type { ProductTypesType } from '../../../entity/product-type/types/product-type'
import type { ProductType } from '../../../entity/product/types/product-types'

function ProductCreateForm() : JSX.Element {

    const { data : prodictsTypeList = []} = useQuery({
        queryKey: ['product-type'],
        queryFn: () => productTypeAPI.getAllProductType()
    })
const { data: products = [] } = useQuery<ProductType[]>({
  queryKey: ['products'],
  queryFn: () => productAPI.getAllProducts(), 
});

const {
    register,
    handleSubmit,
    formState : { errors }
} = useForm({
    resolver : yupResolver(CreateProductSchema)
})

const queryClient = useQueryClient()

const mutationCreateProduct = useMutation({
    mutationFn: (newProduct : ProductCreateType) => productAPI.createProducts(newProduct),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['products']})
    }
})

const submit = (data : ProductCreateType) => {
    try {
        mutationCreateProduct.mutate(data)
    } catch (error) {
        console.log(error)
    }
}

return (
    <form onSubmit={handleSubmit(submit)}>
        <label>
            <input type="text" placeholder='name' {...register('name')}/>
            {errors.name && <p style={{color : 'red'}}>{errors?.name.message}</p>}
        </label>

        <label>
            <select id="typeId" {...register('typeId')}>
                <option value=""></option>
                {
                    prodictsTypeList.map((typeOption : ProductTypesType) => (
                        <option value={typeOption.id}>{typeOption.name}</option>
                    ))
                }
            </select>
            {errors.typeId && <p style={{color : 'red'}}>{errors?.typeId.message}</p>}
        </label>

        <label>
            <select id='parentId' {...register('parentId')}>
                <option value=""></option>
                {products.map((el) => (
                    <option value={el.id}>{el.name}</option>
                ) )}
            </select>
        </label>

        <button type='submit'>Создать продукт</button>
    </form>
)
}

export default ProductCreateForm
