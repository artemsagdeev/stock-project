export type StockItemType = {
    id: string,
    documentDate: string,
    kind: string,
    lines: LinesType[]
}

export type LinesType = {
    id: string,
    productId : string,
    productName : string,
    quantity : number,
    inStock : boolean,
    comment : stringб
    documentDate : string
}

export type StockCreateType = Omit<StockItemType, 'id'>