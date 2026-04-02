package com.example.stock.mapper;

import com.example.stock.dto.product_type.*;
import com.example.stock.entity.*;


public class ProductTypeMapper {
    
    public static ProductType toEntity(ProductTypeRequest request) {
        return ProductType.builder().name(request.getName()).build();
    } 

    public static ProductTypeResponse toResponse(ProductType productType) {
        return ProductTypeResponse.builder()
                            .id(productType.getId())
                            .name(productType.getName())
                            .build();
    }
}
