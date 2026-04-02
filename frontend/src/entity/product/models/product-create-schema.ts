import * as y from 'yup'

const CreateProductSchema = y.object({
    name : y.string().min(2, 'Минимум 2 символа!').required('Обязательное поле!'),
    typeId : y.string().required('Обязательное поле!'),
    parentId : y.string()
})

export default CreateProductSchema