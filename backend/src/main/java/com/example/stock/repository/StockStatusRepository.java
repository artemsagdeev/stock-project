package com.example.stock.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.stock.entity.*;
import java.util.*;


public interface StockStatusRepository extends JpaRepository<StockStatus, UUID> {

    Optional<StockStatus> findByProduct(Product product);
}