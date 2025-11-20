package com.example.bidly.auction;

import com.example.bidly.utils.ApiResponse;
import com.example.bidly.utils.SecurityUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/auctions")
@RequiredArgsConstructor
public class AuctionController {
    private final AuctionService auctionService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<AuctionDTO>>> getAuctions(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) AuctionStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<AuctionDTO> auctions = auctionService.getAuctions(category, status, pageable);
        return ResponseEntity.ok(ApiResponse.success(auctions));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AuctionDTO>> getAuction(@PathVariable Long id) {
        AuctionDTO auction = auctionService.getAuctionById(id);
        return ResponseEntity.ok(ApiResponse.success(auction));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AuctionDTO>> createAuction(@Valid @RequestBody CreateAuctionRequest request) {
        Long sellerId = SecurityUtils.getCurrentUserId();
        AuctionDTO auction = auctionService.createAuction(sellerId, request);
        return ResponseEntity.ok(ApiResponse.success("Auction created successfully", auction));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AuctionDTO>> updateAuction(
            @PathVariable Long id,
            @Valid @RequestBody UpdateAuctionRequest request) {
        Long sellerId = SecurityUtils.getCurrentUserId();
        AuctionDTO auction = auctionService.updateAuction(id, sellerId, request);
        return ResponseEntity.ok(ApiResponse.success("Auction updated successfully", auction));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAuction(@PathVariable Long id) {
        Long sellerId = SecurityUtils.getCurrentUserId();
        auctionService.deleteAuction(id, sellerId);
        return ResponseEntity.ok(ApiResponse.success("Auction deleted successfully", null));
    }

    @GetMapping("/seller/my-auctions")
    public ResponseEntity<ApiResponse<List<AuctionDTO>>> getMyAuctions() {
        Long sellerId = SecurityUtils.getCurrentUserId();
        List<AuctionDTO> auctions = auctionService.getSellerAuctions(sellerId);
        return ResponseEntity.ok(ApiResponse.success(auctions));
    }
}
