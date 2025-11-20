package com.example.bidly.delivery;

import com.example.bidly.utils.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery")
@RequiredArgsConstructor
public class DeliveryController {
    private final DeliveryService deliveryService;

    @GetMapping("/options")
    public ResponseEntity<ApiResponse<List<DeliveryOptionDTO>>> getActiveDeliveryOptions() {
        List<DeliveryOptionDTO> options = deliveryService.getAllActiveDeliveryOptions();
        return ResponseEntity.ok(ApiResponse.success(options));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<DeliveryOptionDTO>>> getAllDeliveryOptions() {
        List<DeliveryOptionDTO> options = deliveryService.getAllDeliveryOptions();
        return ResponseEntity.ok(ApiResponse.success(options));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<DeliveryOptionDTO>> createDeliveryOption(
            @Valid @RequestBody CreateDeliveryOptionRequest request) {
        DeliveryOptionDTO option = deliveryService.createDeliveryOption(request);
        return ResponseEntity.ok(ApiResponse.success("Delivery option created successfully", option));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<DeliveryOptionDTO>> updateDeliveryOption(
            @PathVariable Long id,
            @Valid @RequestBody CreateDeliveryOptionRequest request) {
        DeliveryOptionDTO option = deliveryService.updateDeliveryOption(id, request);
        return ResponseEntity.ok(ApiResponse.success("Delivery option updated successfully", option));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteDeliveryOption(@PathVariable Long id) {
        deliveryService.deleteDeliveryOption(id);
        return ResponseEntity.ok(ApiResponse.success("Delivery option deleted successfully", null));
    }
}