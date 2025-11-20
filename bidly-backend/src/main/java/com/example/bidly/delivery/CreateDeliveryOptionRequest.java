
package com.example.bidly.delivery;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CreateDeliveryOptionRequest {
    @NotBlank(message = "Name is required")
    private String name;

    private String description;

    @NotNull(message = "Delivery type is required")
    private DeliveryType type;

    @NotNull(message = "Cost is required")
    @Positive(message = "Cost must be positive")
    private BigDecimal cost;

    @NotNull(message = "Estimated days is required")
    @Positive(message = "Estimated days must be positive")
    private Integer estimatedDays;
}