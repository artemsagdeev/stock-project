package com.example.stock.mapper;

import java.util.List;

import com.example.stock.dto.stock_movement.*;
import com.example.stock.dto.stock_movements_line.*;
import com.example.stock.entity.*;

public class StockMovementMapper {

        public static StockMovement toEntity(StockMovementRequest request) {
                return StockMovement.builder()
                        .documentDate(request.getDocumentDate())
                        .kind(request.getKind())
                        .build();
        }

        public static StockMovementResponse toResponse(StockMovement movement) {
                List<StockMovementLineResponse> lines = movement.getLines()
                        .stream()
                        .map(StockMovementLineMapper::toResponse)
                        .toList();
                
                return StockMovementResponse.builder()
                        .id(movement.getId())
                        .documentDate(movement.getDocumentDate())
                        .kind(movement.getKind())
                        .lines(lines)
                        .build();

                }


}

