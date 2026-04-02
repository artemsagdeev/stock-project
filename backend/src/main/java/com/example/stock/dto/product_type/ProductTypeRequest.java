package com.example.stock.dto.product_type;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;


@Data
public class ProductTypeRequest {

    @NotBlank
    private String name;

}
