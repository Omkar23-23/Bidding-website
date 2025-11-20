package com.example.bidly.cashout;

import com.example.bidly.auction.Auction;
import com.example.bidly.auction.AuctionRepository;
import com.example.bidly.delivery.DeliveryOption;
import com.example.bidly.delivery.DeliveryOptionRepository;
import com.example.bidly.exception.BadRequestException;
import com.example.bidly.exception.ResourceNotFoundException;
import com.example.bidly.order.Order;
import com.example.bidly.order.OrderRepository;
import com.example.bidly.order.OrderStatus;
import com.example.bidly.user.Address;
import com.example.bidly.user.AddressRepository;
import com.example.bidly.user.User;
import com.example.bidly.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CashoutService {
    private final AuctionRepository auctionRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final DeliveryOptionRepository deliveryOptionRepository;

    @Transactional
    public CashoutResponse processCashout(Long userId, CashoutRequest request) {
        // Validate auction
        Auction auction = auctionRepository.findById(request.getAuctionId())
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));

        // Validate user is the winner
        if (!userId.equals(auction.getWinnerId())) {
            throw new BadRequestException("Only the auction winner can checkout");
        }

        // Check if order already exists
        if (orderRepository.findByAuctionId(auction.getId()).isPresent()) {
            throw new BadRequestException("Order already exists for this auction");
        }

        // Validate delivery option
        DeliveryOption deliveryOption = deliveryOptionRepository.findById(request.getDeliveryOptionId())
                .orElseThrow(() -> new ResourceNotFoundException("Delivery option not found"));

        // Validate address
        Address address = addressRepository.findByIdAndUserId(request.getAddressId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));

        User buyer = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Calculate total
        BigDecimal itemPrice = auction.getCurrentPrice();
        BigDecimal deliveryCharge = deliveryOption.getCost();
        BigDecimal totalAmount = itemPrice.add(deliveryCharge);

        // Create order
        Order order = Order.builder()
                .orderNumber("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .buyer(buyer)
                .seller(auction.getSeller())
                .auction(auction)
                .deliveryOption(deliveryOption)
                .deliveryAddress(address)
                .itemPrice(itemPrice)
                .deliveryCharge(deliveryCharge)
                .totalAmount(totalAmount)
                .status(OrderStatus.PENDING_PAYMENT)
                .build();

        order = orderRepository.save(order);

        return CashoutResponse.builder()
                .orderId(order.getId())
                .orderNumber(order.getOrderNumber())
                .itemPrice(itemPrice)
                .deliveryCharge(deliveryCharge)
                .totalAmount(totalAmount)
                .message("Order created successfully. Please proceed to payment.")
                .build();
    }
}