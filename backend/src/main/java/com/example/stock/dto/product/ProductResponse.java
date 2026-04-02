package com.example.stock.dto.product;

import java.util.UUID;

import lombok.*;


@Data
@Builder 
public class ProductResponse {
    
    private UUID id;
    private String name;

    private UUID typeId; 
    private String typeName; 

    private UUID parentId;
    private String parentName;

}
