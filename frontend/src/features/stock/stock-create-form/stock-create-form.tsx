import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CreateStockSchema from "../../../entity/stock/models/stock-schema";
import type { JSX } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createStock } from "../../../entity/stock/api/stockApi";
import productAPI from "../../../entity/product/api/prodict-api";
import type { ProductType } from "../../../entity/product/types/product-types";
import toast from "react-hot-toast";
import type { StockCreateType } from "../../../entity/stock/types/Stock-types";

function StockCreateForm() : JSX.Element {
const {
    register,
    control, 
    handleSubmit,
    formState: { errors }
} = useForm({
    resolver: yupResolver(CreateStockSchema),
    defaultValues: {
        documentDate: "",
        kind: "RECEIPT",
        lines: [{ productId: "", quantity: 0, inStock: true, comment: "" }] 
    }
    });

  // Инициализируем работу с массивом lines
    const { fields, append, remove } = useFieldArray({
    control,
    name: "lines"
});

const { data : prodictsList = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => productAPI.getAllProducts()
})

const queryClient = useQueryClient()

const mutationCreateStock = useMutation({
    mutationFn: (newStock : StockCreateType) => createStock(newStock),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['stock']})
    }
})

const submit = (data: any) => {
    mutationCreateStock.mutate(data, {
    onSuccess: () => {
        toast.success('Создалось Успешно!');
    },
    onError: (error: any) => {
        const message = error?.response?.data?.message || error.response.data.error|| 'Ошибка сервера';
        toast.error(message);
    },
    });
};



return (
    <form onSubmit={handleSubmit(submit)}>
        <input {...register('documentDate')} placeholder="Дата документа" type="date"/>
        {/* <input {...register('kind')} placeholder="Тип" /> */}
        <select {...register('kind')}>
            <option value=""></option>
            <option value="RECEIPT">RECEIPT</option>
            <option value="EXPENSE">EXPENSE</option>
            <option value="WRITEOFF">WRITEOFF</option>
            <option value="RETURN">RETURN</option>
            <option value="TRANSFER">TRANSFER</option>
        </select>

        <h3>Позиции (Lines)</h3>
        
        {fields.map((field, index) => (
        <div key={field.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>

                <select {...register(`lines.${index}.productId`)} >
                    <option value=""></option>
                    {
                        prodictsList.map((product : ProductType) => (
                            <option value={product.id}>{product.name}</option>
                        ))
                    }
                </select>

            <input 
            type="number" 
            {...register(`lines.${index}.quantity`)} 
            placeholder="Кол-во" 
            />
            <label>
                inStock : 
                <input type="checkbox" {...register(`lines.${index}.inStock`)} />
            </label>
            <input 
            {...register(`lines.${index}.comment`)} 
            placeholder="Комментарий" 
            />

            <button type="button" onClick={() => remove(index)}>Удалить строку</button>
            
          {/* Вывод ошибок для конкретной строки */}
            {errors.lines?.[index]?.productId && (
            <p>{errors.lines[index].productId?.message}</p>
            )}
        </div>
        ))}

        <button type="button" onClick={() => append({ productId: "", quantity: 1, inStock: true, comment: "" })}>
        Добавить продукт
        </button>

        <hr />
        <button type="submit">Создать сток</button>
    </form>
    );
}

export default StockCreateForm

// RECEIPT,
//     EXPENSE,
//     WRITEOFF,
//     RETURN,
//     TRANSFER