package com.example.stock.dto.stock_movements_line;

import java.math.BigDecimal;
import java.util.UUID;

import jakarta.validation.constraints.*;
import lombok.Data;


@Data
public class StockMovementLineRequest {
    
    @NotNull
    private UUID productId;

    @NotNull
    private BigDecimal quantity;

    @NotNull
    private Boolean inStock;
    
    private String comment;
}
