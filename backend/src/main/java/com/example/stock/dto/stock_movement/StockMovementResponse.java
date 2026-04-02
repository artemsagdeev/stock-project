package com.example.stock.dto.stock_movement;

import java.time.LocalDate;
import java.util.*;

import com.example.stock.dto.stock_movements_line.StockMovementLineResponse;
import com.example.stock.entity.MovementKind;

import lombok.*;


@Data
@Builder
public class StockMovementResponse {
    
    private UUID id;

    private LocalDate documentDate;

    private MovementKind kind;
    private List<StockMovementLineResponse> lines;
}
