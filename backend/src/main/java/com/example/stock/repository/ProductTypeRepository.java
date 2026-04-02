package com.example.stock.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.stock.entity.ProductType;

public interface ProductTypeRepository extends JpaRepository<ProductType, UUID> {
    boolean existsByName(String name); 
}

