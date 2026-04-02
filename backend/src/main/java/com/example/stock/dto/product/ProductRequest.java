package com.example.stock.dto.product;

import java.util.UUID;

import jakarta.validation.constraints.*;
import lombok.Data;


@Data
public class ProductRequest {
    
    @NotBlank
    private String name;

    @NotNull
    private UUID typeId;

    private UUID parentId;

}
