package com.example.bidly.order;

import com.example.bidly.exception.ResourceNotFoundException;
import com.example.bidly.notification.NotificationService;
import com.example.bidly.user.AddressDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orderRepository;
    private final NotificationService notificationService;

    public OrderDTO getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        return mapToDTO(order);
    }

    public OrderDTO getOrderByNumber(String orderNumber) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        return mapToDTO(order);
    }

    public List<OrderDTO> getBuyerOrders(Long buyerId) {
        return orderRepository.findByBuyerIdOrderByCreatedAtDesc(buyerId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<OrderDTO> getSellerOrders(Long sellerId) {
        return orderRepository.findBySellerIdOrderByCreatedAtDesc(sellerId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public OrderDTO updateOrderStatus(Long orderId, UpdateOrderStatusRequest request) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        order.setStatus(request.getStatus());
        if (request.getTrackingNumber() != null) {
            order.setTrackingNumber(request.getTrackingNumber());
        }

        order = orderRepository.save(order);

        // Send notification to buyer
        notificationService.createOrderUpdateNotification(
                order.getBuyer().getId(),
                order.getId(),
                request.getStatus()
        );

        return mapToDTO(order);
    }

    private OrderDTO mapToDTO(Order order) {
        AddressDTO addressDTO = AddressDTO.builder()
                .id(order.getDeliveryAddress().getId())
                .fullName(order.getDeliveryAddress().getFullName())
                .phoneNumber(order.getDeliveryAddress().getPhoneNumber())
                .addressLine1(order.getDeliveryAddress().getAddressLine1())
                .addressLine2(order.getDeliveryAddress().getAddressLine2())
                .city(order.getDeliveryAddress().getCity())
                .state(order.getDeliveryAddress().getState())
                .zipCode(order.getDeliveryAddress().getZipCode())
                .country(order.getDeliveryAddress().getCountry())
                .build();

        return OrderDTO.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .buyerId(order.getBuyer().getId())
                .buyerName(order.getBuyer().getFullName())
                .sellerId(order.getSeller().getId())
                .sellerName(order.getSeller().getFullName())
                .auctionId(order.getAuction().getId())
                .auctionTitle(order.getAuction().getTitle())
                .deliveryOptionName(order.getDeliveryOption().getName())
                .deliveryAddress(addressDTO)
                .itemPrice(order.getItemPrice())
                .deliveryCharge(order.getDeliveryCharge())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus())
                .trackingNumber(order.getTrackingNumber())
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}