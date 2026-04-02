package com.example.stock.service.product;

import java.util.*;

import com.example.stock.dto.product.*;


public interface ProductService {

    ProductResponse create(ProductRequest request);
    
    List<ProductResponse> getAll();
    ProductResponse getById(UUID id);

    ProductResponse update(ProductRequest request, UUID id);

    void delete(UUID id);
}
