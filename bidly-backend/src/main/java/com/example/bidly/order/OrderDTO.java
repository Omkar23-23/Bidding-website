package com.example.bidly.order;

import com.example.bidly.user.AddressDTO;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderDTO {
    private Long id;
    private String orderNumber;
    private Long buyerId;
    private String buyerName;
    private Long sellerId;
    private String sellerName;
    private Long auctionId;
    private String auctionTitle;
    private String deliveryOptionName;
    private AddressDTO deliveryAddress;
    private BigDecimal itemPrice;
    private BigDecimal deliveryCharge;
    private BigDecimal totalAmount;
    private OrderStatus status;
    private String trackingNumber;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
