package com.example.stock.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.*;

import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Table(name = "product_types")
@Getter 
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductType {
    
    @Id 
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id; 

    @Column(nullable = false, unique = true)
    private String name;


    @OneToMany(mappedBy = "productType")
    @JsonManagedReference
    private List<Product> products;
}
