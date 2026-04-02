package com.example.stock.dto.stock_movements_line;

import java.math.BigDecimal;
import java.util.UUID;

import lombok.*;


@Data
@Builder
public class StockMovementLineResponse {
    
    private UUID id;

    private UUID productId;
    private String productName;

    private BigDecimal quantity;
    private Boolean inStock;

    private String comment;
}
