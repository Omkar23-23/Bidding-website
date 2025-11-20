package com.example.bidly.auction;

import com.example.bidly.exception.ResourceNotFoundException;
import com.example.bidly.exception.UnauthorizedException;
import com.example.bidly.user.User;
import com.example.bidly.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuctionService {
    private final AuctionRepository auctionRepository;
    private final AuctionImageRepository auctionImageRepository;
    private final UserRepository userRepository;

    @Transactional
    public AuctionDTO createAuction(Long sellerId, CreateAuctionRequest request) {
        User seller = userRepository.findById(sellerId)
                .orElseThrow(() -> new ResourceNotFoundException("Seller not found"));

        Auction auction = Auction.builder()
                .seller(seller)
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .startingPrice(request.getStartingPrice())
                .currentPrice(request.getStartingPrice())
                .reservePrice(request.getReservePrice())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .status(LocalDateTime.now().isAfter(request.getStartTime()) ?
                        AuctionStatus.ACTIVE : AuctionStatus.PENDING)
                .build();

        auction = auctionRepository.save(auction);

        // Save images
        if (request.getImageUrls() != null && !request.getImageUrls().isEmpty()) {
            for (int i = 0; i < request.getImageUrls().size(); i++) {
                AuctionImage image = AuctionImage.builder()
                        .auction(auction)
                        .imageUrl(request.getImageUrls().get(i))
                        .isPrimary(i == 0)
                        .displayOrder(i)
                        .build();
                auctionImageRepository.save(image);
            }
        }

        return mapToDTO(auction);
    }

    @Transactional
    public AuctionDTO updateAuction(Long auctionId, Long sellerId, UpdateAuctionRequest request) {
        Auction auction = auctionRepository.findById(auctionId)
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));

        if (!auction.getSeller().getId().equals(sellerId)) {
            throw new UnauthorizedException("Not authorized to update this auction");
        }

        if (request.getTitle() != null) auction.setTitle(request.getTitle());
        if (request.getDescription() != null) auction.setDescription(request.getDescription());
        if (request.getCategory() != null) auction.setCategory(request.getCategory());
        if (request.getReservePrice() != null) auction.setReservePrice(request.getReservePrice());
        if (request.getEndTime() != null) auction.setEndTime(request.getEndTime());

        auction = auctionRepository.save(auction);
        return mapToDTO(auction);
    }

    @Transactional
    public void deleteAuction(Long auctionId, Long sellerId) {
        Auction auction = auctionRepository.findById(auctionId)
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));

        if (!auction.getSeller().getId().equals(sellerId)) {
            throw new UnauthorizedException("Not authorized to delete this auction");
        }

        if (auction.getTotalBids() > 0) {
            auction.setStatus(AuctionStatus.CANCELLED);
            auctionRepository.save(auction);
        } else {
            auctionRepository.delete(auction);
        }
    }

    public AuctionDTO getAuctionById(Long id) {
        Auction auction = auctionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));
        return mapToDTO(auction);
    }

    public Page<AuctionDTO> getAuctions(String category, AuctionStatus status, Pageable pageable) {
        Specification<Auction> spec = Specification.where(null);

        if (category != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("category"), category));
        }
        if (status != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        }

        return auctionRepository.findAll(spec, pageable).map(this::mapToDTO);
    }

    public List<AuctionDTO> getSellerAuctions(Long sellerId) {
        return auctionRepository.findBySellerId(sellerId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private AuctionDTO mapToDTO(Auction auction) {
        List<String> imageUrls = auctionImageRepository.findByAuctionIdOrderByDisplayOrderAsc(auction.getId())
                .stream()
                .map(AuctionImage::getImageUrl)
                .collect(Collectors.toList());

        return AuctionDTO.builder()
                .id(auction.getId())
                .sellerId(auction.getSeller().getId())
                .sellerName(auction.getSeller().getFullName())
                .title(auction.getTitle())
                .description(auction.getDescription())
                .category(auction.getCategory())
                .startingPrice(auction.getStartingPrice())
                .currentPrice(auction.getCurrentPrice())
                .reservePrice(auction.getReservePrice())
                .startTime(auction.getStartTime())
                .endTime(auction.getEndTime())
                .status(auction.getStatus())
                .totalBids(auction.getTotalBids())
                .winnerId(auction.getWinnerId())
                .imageUrls(imageUrls)
                .createdAt(auction.getCreatedAt())
                .build();
    }
}