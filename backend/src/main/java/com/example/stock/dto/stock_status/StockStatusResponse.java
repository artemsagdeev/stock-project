package com.example.stock.dto.stock_status;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import lombok.*;

@Data
@Builder
public class StockStatusResponse {
    
    private UUID productId;
    private String productName;
    
    private BigDecimal quantity;
    private Boolean isStock;
    
    private LocalDateTime updatedAt;
}
