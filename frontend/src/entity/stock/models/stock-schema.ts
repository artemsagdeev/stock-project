import * as y from 'yup'

const CreateStockSchema = y.object({
    documentDate: y.string().min(2, 'Минимум 2 символа!').required('Обязательное поле!'),
    kind: y.string().required('Обязательное поле!'), // Добавлено .required()
    lines: y.array().of(
        y.object({
            productId: y.string().required('ID товара обязателен'),
            quantity: y.number().typeError('Должно быть числом').min(0, 'Не может быть меньше 0').required('Введите количество'),
            inStock: y.boolean().required(),
            comment: y.string().ensure()
        }).defined() 
    ).required('Добавьте хотя бы одну позицию') 
})

export default CreateStockSchema