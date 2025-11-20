package com.example.bidly.cashout;

import com.example.bidly.utils.ApiResponse;
import com.example.bidly.utils.SecurityUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cashout")
@RequiredArgsConstructor
public class CashoutController {
    private final CashoutService cashoutService;

    @PostMapping
    public ResponseEntity<ApiResponse<CashoutResponse>> cashout(@Valid @RequestBody CashoutRequest request) {
        Long userId = SecurityUtils.getCurrentUserId();
        CashoutResponse response = cashoutService.processCashout(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Checkout successful", response));
    }
}
