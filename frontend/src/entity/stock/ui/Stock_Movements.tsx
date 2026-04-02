import { getStock } from '../api/stockApi'
import { useQuery } from '@tanstack/react-query'
import './stock-movements.css'
import type { JSX } from 'react'
import { useNavigate } from 'react-router'
import Loader from '../../../widgets/loader/loader'
import StockCreateForm from '../../../features/stock/stock-create-form/stock-create-form'


export function Stock_Movements() : JSX.Element {

    const navigate = useNavigate()


    const { data: stockList = [], isLoading, isError, error } = useQuery({
        queryKey: ['stock'],
        queryFn: () => getStock()
    })

    if (isLoading) return <Loader/>
    if (isError) return <div>Ошибка: {error instanceof Error ? error.message : 'Неизвестная ошибка'}</div>

    return (
        <>
            <StockCreateForm/>
            <div className='stock_container'>
                {stockList.map((data: any) => (
                    <div key={data.id} className='stock_card'>

                        <p><strong>Дата документа:</strong> {data.documentDate}</p>
                        <div>
                            <strong>Документ:</strong>
                            {data.lines && data.lines.length > 0 ? (
                                <div>
                                    {data.lines.map((line: any) => (
                                        <div key={line.id || line.productId}>
                                            <div>Товар: {line.productName}</div>
                                            <div>В наличии: {line.inStock ? 'Да' : 'Нет'}</div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <span> Удалено/Утеряно</span>
                            )}
                        </div>
                        {
                            data.lines.length == 0 ? (<></>) : (
                                <button onClick={() => navigate(`/movements/${data.id}`)}>Детальный просмотр</button>
                            )
                        }
                            
                    </div>
                ))}
            </div>
        </>
    )
}