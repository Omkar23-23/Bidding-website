package com.example.bidly.auction;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class UpdateAuctionRequest {
    private String title;
    private String description;
    private String category;
    private BigDecimal reservePrice;
    private LocalDateTime endTime;
    private List<String> imageUrls;
}