import baseApi from "../../../shared/lib/baseApi"
import type { StockCreateType } from "../types/Stock-types"

export const getStock = async () => {
    const res = await baseApi.get('/movements')
    return res.data
}
export const getItemFromStock = async (id: string) => {
    const res = await baseApi.get('/movements/' + id)
    return res.data
}
export const createLines = async (form: any) => {
    const res = await baseApi.post('/movements/', form)
    return res.data
}
export const getStatus = async (id : string) => {
    const res = await baseApi.get(`/products/${id}/status`)
    return res.data
}

export const getlines = async (id : string) => {
    const res = await baseApi.get(`/movements/${id}`)
    return res.data
}

export const createStock = async (stock : StockCreateType) => {
    const res = await baseApi.post(`/movements`, stock)
    return res.data
}