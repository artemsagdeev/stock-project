package com.example.stock.mapper;

import com.example.stock.dto.stock_status.*;
import com.example.stock.entity.StockStatus;


public class StockStatusMapper {

    public static StockStatusResponse toResponse(StockStatus stockStatus) {
        return StockStatusResponse.builder()
                    .productId(stockStatus.getProduct().getId())
                    .productName(stockStatus.getProduct().getName())
                    .quantity(stockStatus.getQuantity())
                    .isStock(stockStatus.getIsStock())
                    .updatedAt(stockStatus.getUpdatedAt())
                    .build();
    }

}
