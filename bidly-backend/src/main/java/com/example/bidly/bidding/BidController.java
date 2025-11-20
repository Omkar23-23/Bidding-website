package com.example.bidly.bidding;

import com.example.bidly.utils.ApiResponse;
import com.example.bidly.utils.SecurityUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bids")
@RequiredArgsConstructor
public class BidController {
    private final BidService bidService;

    @PostMapping
    public ResponseEntity<ApiResponse<BidDTO>> placeBid(@Valid @RequestBody PlaceBidRequest request) {
        Long bidderId = SecurityUtils.getCurrentUserId();
        BidDTO bid = bidService.placeBid(bidderId, request);
        return ResponseEntity.ok(ApiResponse.success("Bid placed successfully", bid));
    }

    @GetMapping("/auction/{auctionId}")
    public ResponseEntity<ApiResponse<List<BidDTO>>> getAuctionBids(@PathVariable Long auctionId) {
        List<BidDTO> bids = bidService.getAuctionBids(auctionId);
        return ResponseEntity.ok(ApiResponse.success(bids));
    }

    @GetMapping("/user")
    public ResponseEntity<ApiResponse<List<BidDTO>>> getUserBids() {
        Long userId = SecurityUtils.getCurrentUserId();
        List<BidDTO> bids = bidService.getUserBids(userId);
        return ResponseEntity.ok(ApiResponse.success(bids));
    }

    @GetMapping("/auction/{auctionId}/highest")
    public ResponseEntity<ApiResponse<BidDTO>> getHighestBid(@PathVariable Long auctionId) {
        BidDTO bid = bidService.getHighestBid(auctionId).orElse(null);
        return ResponseEntity.ok(ApiResponse.success(bid));
    }
}