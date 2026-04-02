package com.example.stock.service.movements;

import java.math.BigDecimal;
import java.util.*;

import org.springframework.stereotype.Service;

import com.example.stock.dto.stock_movement.*;
import com.example.stock.dto.stock_movements_line.*;
import com.example.stock.entity.*;
import com.example.stock.mapper.*;
import com.example.stock.repository.*;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class StockMovementServiceImpl implements StockMovementService {

    private final StockMovementRepository movementRepository;
    private final ProductRepository productRepository;
    private final StockStatusRepository stockStatusRepository;

    private StockMovement findOrThrow(UUID id) {
        return movementRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Движение не найдено! :("));
    }

    private Product findProductOrThrow(UUID id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Продукт не найден! :("));
    }

    private void updateStock(Product product, BigDecimal quantity, MovementKind kind) {

    StockStatus status = stockStatusRepository.findById(product.getId())
            .orElseGet(() -> {
                return StockStatus.builder()
                        .product(product) 
                        .quantity(BigDecimal.ZERO)
                        .isStock(true)
                        .build();
            });

    BigDecimal currentQty = status.getQuantity();

        switch (kind) {
            case RECEIPT:
            case RETURN:
                currentQty = currentQty.add(quantity);
                break;

            case EXPENSE:
            case WRITEOFF:
                if (currentQty.subtract(quantity).compareTo(BigDecimal.ZERO) < 0) {
                    throw new IllegalStateException(
                            "Невозможно снять больше чем есть на складе для продукта " + product.getName());
                }
                currentQty = currentQty.subtract(quantity);
                break;

            case TRANSFER:
                break;
        }

        status.setQuantity(currentQty);
        status.setIsStock(currentQty.compareTo(BigDecimal.ZERO) > 0);

        stockStatusRepository.save(status);
    }


    @Override
    public StockMovementResponse create(StockMovementRequest request) {

        StockMovement movement = StockMovementMapper.toEntity(request);
        movement.setLines(new ArrayList<>()); 

        for (StockMovementLineRequest lineRequest : request.getLines()) {

            Product product = findProductOrThrow(lineRequest.getProductId());

            StockMovementLine line = StockMovementLineMapper.toEntity(lineRequest, product);
            line.setStockMovement(movement);
            movement.getLines().add(line);

            updateStock(product, line.getQuantity(), request.getKind());
        }

        StockMovement saved = movementRepository.save(movement);
        return StockMovementMapper.toResponse(saved);
    }

    @Override
    public List<StockMovementResponse> getAll() {
        return movementRepository.findAll()
                .stream()
                .map(StockMovementMapper::toResponse)
                .toList();
    }

    @Override
    public StockMovementResponse getById(UUID id) {
        return StockMovementMapper.toResponse(findOrThrow(id));
    }
}