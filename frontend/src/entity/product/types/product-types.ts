export interface ProductType {
    id : string,
    name : string,
    typeId : string,
    typeName : string,
    parentId : string,
    parentName : string
}

export interface ProductCreateType {
    name : string,
    typeId : string,
    parentId? : string
}