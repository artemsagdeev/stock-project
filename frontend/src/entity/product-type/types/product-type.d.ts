export interface ProductTypesType {
    id : string,
    name : string
}

export type CreateProductTypeType = Omit<ProductTypesType, 'id'>