package com.example.bidly.user;

import com.example.bidly.utils.ApiResponse;
import com.example.bidly.utils.SecurityUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserDTO>> getProfile() {
        Long userId = SecurityUtils.getCurrentUserId();
        UserDTO user = userService.getUserById(userId);
        return ResponseEntity.ok(ApiResponse.success(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<UserDTO>> updateProfile(@Valid @RequestBody UpdateProfileRequest request) {
        Long userId = SecurityUtils.getCurrentUserId();
        UserDTO user = userService.updateProfile(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", user));
    }

    @GetMapping("/address")
    public ResponseEntity<ApiResponse<List<AddressDTO>>> getAddresses() {
        Long userId = SecurityUtils.getCurrentUserId();
        List<AddressDTO> addresses = userService.getUserAddresses(userId);
        return ResponseEntity.ok(ApiResponse.success(addresses));
    }

    @PostMapping("/address")
    public ResponseEntity<ApiResponse<AddressDTO>> createAddress(@Valid @RequestBody CreateAddressRequest request) {
        Long userId = SecurityUtils.getCurrentUserId();
        AddressDTO address = userService.createAddress(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Address created successfully", address));
    }

    @PutMapping("/address/{id}")
    public ResponseEntity<ApiResponse<AddressDTO>> updateAddress(
            @PathVariable Long id,
            @Valid @RequestBody CreateAddressRequest request) {
        Long userId = SecurityUtils.getCurrentUserId();
        AddressDTO address = userService.updateAddress(userId, id, request);
        return ResponseEntity.ok(ApiResponse.success("Address updated successfully", address));
    }

    @DeleteMapping("/address/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(@PathVariable Long id) {
        Long userId = SecurityUtils.getCurrentUserId();
        userService.deleteAddress(userId, id);
        return ResponseEntity.ok(ApiResponse.success("Address deleted successfully", null));
    }
}
