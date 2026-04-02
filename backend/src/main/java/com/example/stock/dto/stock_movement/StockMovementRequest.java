package com.example.stock.dto.stock_movement;

import java.time.LocalDate;
import java.util.List;

import com.example.stock.dto.stock_movements_line.StockMovementLineRequest;
import com.example.stock.entity.MovementKind;

import jakarta.validation.constraints.*;
import lombok.Data;


@Data
public class StockMovementRequest {

    @NotNull
    private LocalDate documentDate;

    @NotNull
    private MovementKind kind;

    @NotEmpty
    private List<StockMovementLineRequest> lines;
}
