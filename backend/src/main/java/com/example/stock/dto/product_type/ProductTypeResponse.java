package com.example.stock.dto.product_type;

import java.util.UUID;

import lombok.*;


@Data
@Builder
public class ProductTypeResponse {
    
    private UUID id;

    private String name; 
}
