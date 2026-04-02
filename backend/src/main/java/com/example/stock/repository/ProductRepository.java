package com.example.stock.repository;

import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.stock.entity.*;

public interface ProductRepository extends JpaRepository<Product, UUID> {
    boolean existsByProductType_Id(UUID typeId);
    List<Product> findByParent_Id(UUID parentId);
}