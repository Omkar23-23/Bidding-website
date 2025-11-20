package com.example.bidly.cashout;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CashoutRequest {
    @NotNull(message = "Auction ID is required")
    private Long auctionId;

    @NotNull(message = "Delivery option ID is required")
    private Long deliveryOptionId;

    @NotNull(message = "Address ID is required")
    private Long addressId;
}