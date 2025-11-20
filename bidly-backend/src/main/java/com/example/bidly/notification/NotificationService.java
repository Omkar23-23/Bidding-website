package com.example.bidly.notification;

import com.example.bidly.order.OrderStatus;
import com.example.bidly.user.User;
import com.example.bidly.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public List<NotificationDTO> getUserNotifications(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<NotificationDTO> getUnreadNotifications(Long userId) {
        return notificationRepository.findByUserIdAndIsReadFalseOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public void markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        notification.setIsRead(true);
        notificationRepository.save(notification);
    }

    @Transactional
    public void createOutbidNotification(Long userId, Long auctionId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) return;

        Notification notification = Notification.builder()
                .user(user)
                .type(NotificationType.OUTBID)
                .title("You've been outbid!")
                .message("Someone placed a higher bid on an auction you were bidding on.")
                .relatedEntityId(auctionId)
                .build();
        notificationRepository.save(notification);
    }

    @Transactional
    public void createAuctionWonNotification(Long userId, Long auctionId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) return;

        Notification notification = Notification.builder()
                .user(user)
                .type(NotificationType.AUCTION_WON)
                .title("Congratulations! You won the auction!")
                .message("You are the winning bidder. Please proceed to checkout.")
                .relatedEntityId(auctionId)
                .build();
        notificationRepository.save(notification);
    }

    @Transactional
    public void createPaymentSuccessNotification(Long userId, Long orderId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) return;

        Notification notification = Notification.builder()
                .user(user)
                .type(NotificationType.PAYMENT_SUCCESS)
                .title("Payment Successful")
                .message("Your payment has been processed successfully.")
                .relatedEntityId(orderId)
                .build();
        notificationRepository.save(notification);
    }

    @Transactional
    public void createOrderUpdateNotification(Long userId, Long orderId, OrderStatus status) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) return;

        String message = "Your order status has been updated to: " + status.name();

        Notification notification = Notification.builder()
                .user(user)
                .type(NotificationType.ORDER_UPDATE)
                .title("Order Update")
                .message(message)
                .relatedEntityId(orderId)
                .build();
        notificationRepository.save(notification);
    }

    private NotificationDTO mapToDTO(Notification notification) {
        return NotificationDTO.builder()
                .id(notification.getId())
                .type(notification.getType())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .relatedEntityId(notification.getRelatedEntityId())
                .isRead(notification.getIsRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}