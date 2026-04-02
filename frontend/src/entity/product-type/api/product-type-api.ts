import baseApi from "../../../shared/lib/baseApi"
import type { CreateProductTypeType } from "../types/product-type"

class productTypeAPI {
    static async getAllProductType(){
        const { data } = await baseApi.get('/product-types')
        return data
    }

    static async createProductType(newProductType : CreateProductTypeType){
        const { data } = await baseApi.post('/product-types', newProductType)
        return data
    }

    static async deleteProductType(id : string){
        const { data } = await baseApi.delete(`/product-types/${id}`)
        if(!data){
            return false
        } else {
            return true
        }
    }
    static async UpdateProductType(id: string, UpdateProductTypeForm: CreateProductTypeType){
        const {data} = await baseApi.patch(`/product-types/${id}`, UpdateProductTypeForm)
        return data
    }
    
}

export default productTypeAPI