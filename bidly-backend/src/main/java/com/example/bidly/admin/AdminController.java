package com.example.bidly.admin;

import com.example.bidly.auction.AuctionDTO;
import com.example.bidly.auction.AuctionService;
import com.example.bidly.order.OrderDTO;
import com.example.bidly.order.OrderService;
import com.example.bidly.user.UserDTO;
import com.example.bidly.utils.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {
    private final AdminService adminService;
    private final AuctionService auctionService;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<DashboardStatsDTO>> getDashboardStats() {
        DashboardStatsDTO stats = adminService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getAllUsers() {
        List<UserDTO> users = adminService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users));
    }

    @PutMapping("/user/{id}/status")
    public ResponseEntity<ApiResponse<UserDTO>> updateUserStatus(
            @PathVariable Long id,
            @RequestParam Boolean isActive) {
        UserDTO user = adminService.updateUserStatus(id, isActive);
        return ResponseEntity.ok(ApiResponse.success("User status updated successfully", user));
    }

    @GetMapping("/auctions")
    public ResponseEntity<ApiResponse<Page<AuctionDTO>>> getAllAuctions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<AuctionDTO> auctions = auctionService.getAuctions(null, null, pageable);
        return ResponseEntity.ok(ApiResponse.success(auctions));
    }

    @PutMapping("/auction/{id}/approve")
    public ResponseEntity<ApiResponse<Void>> approveAuction(@PathVariable Long id) {
        adminService.approveAuction(id);
        return ResponseEntity.ok(ApiResponse.success("Auction approved successfully", null));
    }

    @PutMapping("/auction/{id}/block")
    public ResponseEntity<ApiResponse<Void>> blockAuction(@PathVariable Long id) {
        adminService.blockAuction(id);
        return ResponseEntity.ok(ApiResponse.success("Auction blocked successfully", null));
    }

    @GetMapping("/reports")
    public ResponseEntity<ApiResponse<DashboardStatsDTO>> getReports() {
        DashboardStatsDTO stats = adminService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}