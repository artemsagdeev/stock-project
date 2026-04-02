package com.example.stock.mapper;

import com.example.stock.dto.product.*;
import com.example.stock.entity.*;

public class ProductMapper {
    
    public static Product toEntity(ProductRequest request) {
        return Product.builder().name(request.getName()).build(); 
    }

    public static ProductResponse toResponse(Product product) {
        return ProductResponse.builder()
            .id(product.getId())
            .name(product.getName())
            .typeId(product.getProductType().getId())
            .typeName(product.getProductType().getName())
            .parentId(product.getParent() != null ? product.getParent().getId() : null)
            .parentName(product.getParent() != null ? product.getParent().getName() : null)
            .build();
        
    }
}