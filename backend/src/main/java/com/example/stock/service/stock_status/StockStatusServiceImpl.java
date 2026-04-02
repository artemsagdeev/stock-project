package com.example.stock.service.stock_status;

import java.math.BigDecimal;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.stock.dto.stock_status.StockStatusResponse;
import com.example.stock.entity.*;
import com.example.stock.mapper.StockStatusMapper;
import com.example.stock.repository.*;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class StockStatusServiceImpl implements StockStatusService {

    private final StockStatusRepository stockStatusRepository;
    private final ProductRepository productRepository;

    private Product findProductOrThrow(UUID id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Продукт не найден! :("));
    }

    private StockStatus findOrCreateStatus(Product product) {
        return stockStatusRepository.findByProduct(product)
                .orElseGet(() -> {
                    StockStatus status = new StockStatus();
                    status.setProduct(product);
                    status.setQuantity(BigDecimal.ZERO);
                    status.setIsStock(false);
                    return status;
                });
    }

    @Override
    public StockStatusResponse getByProductId(UUID productId) {
        Product product = findProductOrThrow(productId);
        StockStatus status = findOrCreateStatus(product);
        return StockStatusMapper.toResponse(status);
    }
}