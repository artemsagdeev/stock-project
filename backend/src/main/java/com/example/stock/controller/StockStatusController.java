package com.example.stock.controller;

import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.example.stock.dto.stock_status.StockStatusResponse;
import com.example.stock.service.stock_status.StockStatusService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/products/{productId}/status")
@RequiredArgsConstructor
public class StockStatusController {
    
    private final StockStatusService service;

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public StockStatusResponse getProductStatus(@PathVariable UUID productId) {
        return service.getByProductId(productId);
    }
}