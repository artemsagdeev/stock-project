package com.example.stock.entity;

import jakarta.persistence.*;
import lombok.*; 

import java.util.UUID;

import com.fasterxml.jackson.annotation.*;

@Entity
@Table(name = "products")
@Setter 
@Getter
@NoArgsConstructor 
@AllArgsConstructor
@Builder 
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id; 

    @Column(nullable = false)
    private String name;

    @ManyToOne(fetch = FetchType.LAZY) 
    @JoinColumn(name = "type_id", nullable = false) 
    @JsonBackReference
    private ProductType productType;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    @JsonIgnore
    private Product parent;
    
    
    @OneToOne(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private StockStatus stockStatus;
}
