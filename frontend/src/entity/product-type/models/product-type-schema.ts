import * as y from 'yup'

const CreateProductTypeSchema = y.object({
    name : y.string().min(2, 'Минимум 2 символа!').required('Обязательное поле!'),
})

export default CreateProductTypeSchema