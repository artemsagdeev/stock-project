package com.example.stock.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "stock_status")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StockStatus {

    @Id
    private UUID productId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "product_id", insertable = false, updatable = false)
    private Product product; 

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal quantity; 

    @Column(nullable = false)
    private Boolean isStock;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
    

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "product_id", referencedColumnName = "product_id", insertable = false, updatable = false)
    private List<StockMovementLine> movementLines;
}
