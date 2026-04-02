package com.example.stock.service.movements;

import java.util.*;

import com.example.stock.dto.stock_movement.*;


public interface StockMovementService {
    
    StockMovementResponse create(StockMovementRequest request);
    
    List<StockMovementResponse> getAll();
    StockMovementResponse getById(UUID id);
}