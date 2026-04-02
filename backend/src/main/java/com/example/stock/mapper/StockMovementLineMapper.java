package com.example.stock.mapper;

import com.example.stock.dto.stock_movements_line.*;
import com.example.stock.entity.*;


public class StockMovementLineMapper {
    
    public static StockMovementLine toEntity(StockMovementLineRequest request, Product product) {
        return StockMovementLine.builder()
                .product(product)
                .quantity(request.getQuantity())
                .inStock(request.getInStock())
                .comment(request.getComment())
                .build();
    }

    public static StockMovementLineResponse toResponse(StockMovementLine line) {
        return StockMovementLineResponse.builder()
                .id(line.getId())
                .productId(line.getProduct().getId())
                .productName(line.getProduct().getName())
                .quantity(line.getQuantity())
                .inStock(line.getInStock())
                .comment(line.getComment())
                .build();
    }
}
