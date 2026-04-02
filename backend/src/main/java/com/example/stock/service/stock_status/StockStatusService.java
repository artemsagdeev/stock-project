package com.example.stock.service.stock_status;

import java.util.UUID;

import com.example.stock.dto.stock_status.StockStatusResponse;


public interface StockStatusService {
    
    public StockStatusResponse getByProductId(UUID productId);
    
}
