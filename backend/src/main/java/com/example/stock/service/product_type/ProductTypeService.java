package com.example.stock.service.product_type;

import com.example.stock.dto.product_type.*;
import java.util.*;


public interface ProductTypeService {

    ProductTypeResponse create(ProductTypeRequest request);

    List<ProductTypeResponse> getAll();
    ProductTypeResponse getById(UUID id);

    ProductTypeResponse update(ProductTypeRequest request, UUID id);

    void delete(UUID id); 
}
