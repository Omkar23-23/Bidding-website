package com.example.bidly.payment;

import com.example.bidly.exception.BadRequestException;
import com.example.bidly.exception.ResourceNotFoundException;
import com.example.bidly.notification.NotificationService;
import com.example.bidly.order.Order;
import com.example.bidly.order.OrderRepository;
import com.example.bidly.order.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {
    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final NotificationService notificationService;

    @Transactional
    public PaymentDTO processPayment(CreatePaymentRequest request) {
        Order order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        // Check if payment already exists
        if (paymentRepository.findByOrderId(order.getId()).isPresent()) {
            throw new BadRequestException("Payment already processed for this order");
        }

        // Validate order status
        if (order.getStatus() != OrderStatus.PENDING_PAYMENT) {
            throw new BadRequestException("Order is not in PENDING_PAYMENT status");
        }

        // Mock payment processing (in production, integrate with payment gateway)
        String transactionId = "TXN-" + UUID.randomUUID().toString().toUpperCase();
        boolean paymentSuccess = mockPaymentGateway(order.getTotalAmount(), request.getPaymentMethod());

        Payment payment = Payment.builder()
                .transactionId(transactionId)
                .order(order)
                .amount(order.getTotalAmount())
                .paymentMethod(request.getPaymentMethod())
                .status(paymentSuccess ? PaymentStatus.COMPLETED : PaymentStatus.FAILED)
                .receiptUrl("https://receipts.example.com/" + transactionId)
                .completedAt(paymentSuccess ? LocalDateTime.now() : null)
                .build();

        payment = paymentRepository.save(payment);

        if (paymentSuccess) {
            // Update order status
            order.setStatus(OrderStatus.PAID);
            orderRepository.save(order);

            // Send notification
            notificationService.createPaymentSuccessNotification(
                    order.getBuyer().getId(),
                    order.getId()
            );
        }

        return mapToDTO(payment);
    }

    public PaymentDTO getPaymentByOrderId(Long orderId) {
        Payment payment = paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));
        return mapToDTO(payment);
    }

    private boolean mockPaymentGateway(java.math.BigDecimal amount, String method) {
        // Mock payment processing - always returns true
        // In production, integrate with Stripe, PayPal, etc.
        return true;
    }

    private PaymentDTO mapToDTO(Payment payment) {
        return PaymentDTO.builder()
                .id(payment.getId())
                .transactionId(payment.getTransactionId())
                .orderId(payment.getOrder().getId())
                .orderNumber(payment.getOrder().getOrderNumber())
                .amount(payment.getAmount())
                .paymentMethod(payment.getPaymentMethod())
                .status(payment.getStatus())
                .receiptUrl(payment.getReceiptUrl())
                .createdAt(payment.getCreatedAt())
                .completedAt(payment.getCompletedAt())
                .build();
    }
}
