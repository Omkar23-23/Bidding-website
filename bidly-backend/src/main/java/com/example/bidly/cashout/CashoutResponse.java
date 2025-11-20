package com.example.bidly.cashout;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CashoutResponse {
    private Long orderId;
    private String orderNumber;
    private BigDecimal itemPrice;
    private BigDecimal deliveryCharge;
    private BigDecimal totalAmount;
    private String message;
}