package com.example.bidly.delivery;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DeliveryOptionDTO {
    private Long id;
    private String name;
    private String description;
    private DeliveryType type;
    private BigDecimal cost;
    private Integer estimatedDays;
    private Boolean isActive;
}