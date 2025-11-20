package com.example.bidly.admin;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private Long totalUsers;
    private Long totalSellers;
    private Long totalAuctions;
    private Long activeAuctions;
    private Long totalBids;
    private Long totalOrders;
    private BigDecimal totalRevenue;
    private Long pendingPayments;
}