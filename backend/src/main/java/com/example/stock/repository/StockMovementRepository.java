package com.example.stock.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.stock.entity.StockMovement;

public interface StockMovementRepository extends JpaRepository<StockMovement, UUID> {

}