package com.example.bidly.delivery;

import com.example.bidly.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DeliveryService {
    private final DeliveryOptionRepository deliveryOptionRepository;

    public List<DeliveryOptionDTO> getAllActiveDeliveryOptions() {
        return deliveryOptionRepository.findByIsActiveTrue().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<DeliveryOptionDTO> getAllDeliveryOptions() {
        return deliveryOptionRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public DeliveryOptionDTO createDeliveryOption(CreateDeliveryOptionRequest request) {
        DeliveryOption deliveryOption = DeliveryOption.builder()
                .name(request.getName())
                .description(request.getDescription())
                .type(request.getType())
                .cost(request.getCost())
                .estimatedDays(request.getEstimatedDays())
                .isActive(true)
                .build();

        deliveryOption = deliveryOptionRepository.save(deliveryOption);
        return mapToDTO(deliveryOption);
    }

    @Transactional
    public DeliveryOptionDTO updateDeliveryOption(Long id, CreateDeliveryOptionRequest request) {
        DeliveryOption deliveryOption = deliveryOptionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Delivery option not found"));

        deliveryOption.setName(request.getName());
        deliveryOption.setDescription(request.getDescription());
        deliveryOption.setType(request.getType());
        deliveryOption.setCost(request.getCost());
        deliveryOption.setEstimatedDays(request.getEstimatedDays());

        deliveryOption = deliveryOptionRepository.save(deliveryOption);
        return mapToDTO(deliveryOption);
    }

    @Transactional
    public void deleteDeliveryOption(Long id) {
        DeliveryOption deliveryOption = deliveryOptionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Delivery option not found"));
        deliveryOption.setIsActive(false);
        deliveryOptionRepository.save(deliveryOption);
    }

    private DeliveryOptionDTO mapToDTO(DeliveryOption deliveryOption) {
        return DeliveryOptionDTO.builder()
                .id(deliveryOption.getId())
                .name(deliveryOption.getName())
                .description(deliveryOption.getDescription())
                .type(deliveryOption.getType())
                .cost(deliveryOption.getCost())
                .estimatedDays(deliveryOption.getEstimatedDays())
                .isActive(deliveryOption.getIsActive())
                .build();
    }
}
