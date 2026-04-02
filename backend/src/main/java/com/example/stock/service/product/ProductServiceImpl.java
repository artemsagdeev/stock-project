package com.example.stock.service.product;

import java.util.*;

import org.springframework.stereotype.Service;

import com.example.stock.dto.product.*;
import com.example.stock.entity.*;
import com.example.stock.mapper.*;
import com.example.stock.repository.*;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {
    
    private final ProductRepository repository;
    private final ProductTypeRepository typeRepository;

    private Product findOrThrow(UUID id) {
        return repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Продукт не найден! :("));
    }

    private ProductType findTypeOrThrow(UUID typeId) {
        return typeRepository.findById(typeId)
            .orElseThrow(() -> new IllegalArgumentException("Тип продукта не найден! :("));
    }

    @Override
    public ProductResponse create(ProductRequest request) {
        ProductType productType = findTypeOrThrow(request.getTypeId());
        
        Product parent = null;
        if (request.getParentId() != null) {
                parent = findOrThrow(request.getParentId());
            }

        Product product = ProductMapper.toEntity(request);
        product.setProductType(productType);
        product.setParent(parent);

        Product saved = repository.save(product);    
        return ProductMapper.toResponse(saved);
    }

    @Override
    public List<ProductResponse> getAll() {
        return repository.findAll()
            .stream()
            .map(ProductMapper::toResponse)
            .toList();
    }

    @Override
    public ProductResponse getById(UUID id) {
        return ProductMapper.toResponse(findOrThrow(id));
    }

    @Override
    public ProductResponse update(ProductRequest request, UUID id) {
        Product product = findOrThrow(id);

        if (request.getName() != null) {
            product.setName(request.getName());
        }

        if (request.getTypeId() != null) {
            ProductType productType = findTypeOrThrow(request.getTypeId());
            product.setProductType(productType);   
        }

        if (request.getParentId() != null) {
            if (request.getParentId().equals(id)) {
                throw new IllegalStateException("Продукт не может быть сам себе мамой или папой");
            }
            
            Product parent = findOrThrow(request.getParentId());
            product.setParent(parent);
        }
        Product saved = repository.save(product);
        return ProductMapper.toResponse(saved);
    }

    @Override
    public void delete(UUID id) {
        Product product = findOrThrow(id);
        repository.findByParent_Id(id).forEach(child -> child.setParent(null));
        repository.delete(product);
    }

}
