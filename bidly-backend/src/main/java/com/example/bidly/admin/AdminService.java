package com.example.bidly.admin;

import com.example.bidly.auction.Auction;
import com.example.bidly.auction.AuctionRepository;
import com.example.bidly.auction.AuctionStatus;
import com.example.bidly.bidding.BidRepository;
import com.example.bidly.exception.ResourceNotFoundException;
import com.example.bidly.order.OrderRepository;
import com.example.bidly.payment.PaymentRepository;
import com.example.bidly.payment.PaymentStatus;
import com.example.bidly.user.User;
import com.example.bidly.user.UserDTO;
import com.example.bidly.user.UserRepository;
import com.example.bidly.user.UserRole;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {
    private final UserRepository userRepository;
    private final AuctionRepository auctionRepository;
    private final BidRepository bidRepository;
    private final OrderRepository orderRepository;
    private final PaymentRepository paymentRepository;

    public DashboardStatsDTO getDashboardStats() {
        Long totalUsers = userRepository.count();
        Long totalSellers = userRepository.countByRole(UserRole.SELLER);
        Long totalAuctions = auctionRepository.count();
        Long activeAuctions = auctionRepository.countByStatus(AuctionStatus.ACTIVE);
        Long totalBids = bidRepository.count();
        Long totalOrders = orderRepository.count();
        BigDecimal totalRevenue = orderRepository.calculateTotalRevenue();
        if (totalRevenue == null) totalRevenue = BigDecimal.ZERO;
        Long pendingPayments = paymentRepository.countByStatus(PaymentStatus.PENDING);

        return DashboardStatsDTO.builder()
                .totalUsers(totalUsers)
                .totalSellers(totalSellers)
                .totalAuctions(totalAuctions)
                .activeAuctions(activeAuctions)
                .totalBids(totalBids)
                .totalOrders(totalOrders)
                .totalRevenue(totalRevenue)
                .pendingPayments(pendingPayments)
                .build();
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapUserToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public UserDTO updateUserStatus(Long userId, Boolean isActive) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setIsActive(isActive);
        user = userRepository.save(user);
        return mapUserToDTO(user);
    }

    @Transactional
    public void approveAuction(Long auctionId) {
        Auction auction = auctionRepository.findById(auctionId)
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));
        auction.setStatus(AuctionStatus.ACTIVE);
        auctionRepository.save(auction);
    }

    @Transactional
    public void blockAuction(Long auctionId) {
        Auction auction = auctionRepository.findById(auctionId)
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));
        auction.setStatus(AuctionStatus.CANCELLED);
        auctionRepository.save(auction);
    }

    private UserDTO mapUserToDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phoneNumber(user.getPhoneNumber())
                .role(user.getRole())
                .isActive(user.getIsActive())
                .createdAt(user.getCreatedAt())
                .build();
    }
}