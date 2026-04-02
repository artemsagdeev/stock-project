package com.example.stock.controller;

import java.util.*;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.example.stock.dto.stock_movement.*;
import com.example.stock.service.movements.StockMovementService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/movements")
@RequiredArgsConstructor
public class StockMovementController {

    private final StockMovementService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public StockMovementResponse create(@RequestBody @Valid StockMovementRequest request) {
        return service.create(request);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<StockMovementResponse> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public StockMovementResponse getById(@PathVariable UUID id) {
        return service.getById(id);
    }
}