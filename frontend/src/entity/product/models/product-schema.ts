import * as y from 'yup'

const ProductSchema = y.object({
    id : y.string(),
    name : y.string().min(2, 'Минимум 2 символа!'),
    typeId : y.string(),
    parentId : y.string(),
    typeName : y.string(),
})

export default ProductSchema
export const ProductUpdateShema = y.object({
    id : y.string(),
    name : y.string().min(2, 'Минимум 2 символа!'),
    typeId : y.string(),
    parentId : y.string(),
    typeName : y.string(),
})


// id : string,
//     name : string,
//     typeId : string,
//     typeName : string,
//     parentId : string,
//     parentName : string