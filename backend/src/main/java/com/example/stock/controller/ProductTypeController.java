package com.example.stock.controller;

import java.util.*;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.example.stock.dto.product_type.*;
import com.example.stock.service.product_type.ProductTypeService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/product-types")
@RequiredArgsConstructor
public class ProductTypeController {
    
    private final ProductTypeService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductTypeResponse create(@Valid @RequestBody ProductTypeRequest request) {
        return service.create(request);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<ProductTypeResponse> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public ProductTypeResponse getById(@PathVariable UUID id) {
        return service.getById(id);
    }

    @PatchMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public ProductTypeResponse update(@Valid @RequestBody ProductTypeRequest request, @PathVariable UUID id) {
        return service.update(request, id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        service.delete(id);
    }
}
