import type { AxiosResponse } from "axios"
import baseApi from "../../../shared/lib/baseApi"
import type { ProductCreateType, ProductType } from "../types/product-types"

class productAPI {
    static async getAllProducts(){
        const res = await baseApi.get('/products')
        return res.data
    }

    static async createProducts(newProduct : ProductCreateType) : Promise<AxiosResponse<ProductType>>{
        const res = await baseApi.post('/products', newProduct)
        return res.data
    }

    static async deleteProducts(id : string) : Promise<boolean>{
        const res = await baseApi.delete(`/products/${id}`)
        console.log(res.data)
        if(res.data.status == 204){
            return true
        } else {
            return false
        }
        
    }

    static async getOneProduct(id : string | undefined){
        const res = await baseApi.get(`/products/${id}`)
        return res.data
    }

    static async patchProduct(id : string, newProduct : ProductType){
        const res = await baseApi.patch(`/products/${id}`, newProduct)
        return res.data
    }
    
}

export default productAPI