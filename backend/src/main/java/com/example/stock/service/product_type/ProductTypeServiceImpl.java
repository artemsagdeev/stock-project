package com.example.stock.service.product_type;

import java.util.*;

import org.springframework.stereotype.Service;

import com.example.stock.dto.product_type.*;
import com.example.stock.entity.ProductType;
import com.example.stock.mapper.ProductTypeMapper;
import com.example.stock.repository.*;

import lombok.RequiredArgsConstructor; 


@Service
@RequiredArgsConstructor 
public class ProductTypeServiceImpl implements ProductTypeService { 

    private final ProductTypeRepository repository; 
    private final ProductRepository productRepository;

    private ProductType findOrThrow(UUID id) {
        return repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Тип продукта не найден! :("));
    }

    private void checkNameExists(String name) {
        if (repository.existsByName(name)) {
            throw new IllegalStateException("Тип продукта с именем '" + name + "' уже существует");
        }
    }
    
    @Override 
    public ProductTypeResponse create(ProductTypeRequest request) {
        checkNameExists(request.getName());
        ProductType productType = ProductTypeMapper.toEntity(request);
        ProductType saved = repository.save(productType);
        return ProductTypeMapper.toResponse(saved); 
    }

    @Override
    public List<ProductTypeResponse> getAll() {
        return repository.findAll()
            .stream()
            .map(ProductTypeMapper::toResponse)
            .toList();
    }

    @Override
    public ProductTypeResponse getById(UUID id) {
        return ProductTypeMapper.toResponse(findOrThrow(id));
        
    }

    @Override
    public ProductTypeResponse update(ProductTypeRequest request, UUID id) {
        ProductType productType = findOrThrow(id);

        if (request.getName() != null && !productType.getName().equals(request.getName())) {
            checkNameExists(request.getName());
            productType.setName(request.getName());
        }
        
        ProductType saved = repository.save(productType);
        return ProductTypeMapper.toResponse(saved);
    }

    @Override
    public void delete(UUID id) {
        ProductType productType = findOrThrow(id);
        if (productRepository.existsByProductType_Id(id)) {
            throw new IllegalStateException("Нельзя удалить тип, т.к. у него есть связанные продукты");
        }
        repository.delete(productType);
    }

}
