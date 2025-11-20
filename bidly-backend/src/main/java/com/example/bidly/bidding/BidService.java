package com.example.bidly.bidding;

import com.example.bidly.auction.Auction;
import com.example.bidly.auction.AuctionRepository;
import com.example.bidly.auction.AuctionStatus;
import com.example.bidly.exception.BadRequestException;
import com.example.bidly.exception.ResourceNotFoundException;
import com.example.bidly.notification.NotificationService;
import com.example.bidly.user.User;
import com.example.bidly.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BidService {
    private final BidRepository bidRepository;
    private final AuctionRepository auctionRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Transactional
    public BidDTO placeBid(Long bidderId, PlaceBidRequest request) {
        User bidder = userRepository.findById(bidderId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Auction auction = auctionRepository.findById(request.getAuctionId())
                .orElseThrow(() -> new ResourceNotFoundException("Auction not found"));

        // Validate auction status
        if (auction.getStatus() != AuctionStatus.ACTIVE) {
            throw new BadRequestException("Auction is not active");
        }

        // Validate bid amount
        if (request.getAmount().compareTo(auction.getCurrentPrice()) <= 0) {
            throw new BadRequestException("Bid must be higher than current price");
        }

        // Validate seller can't bid on own auction
        if (auction.getSeller().getId().equals(bidderId)) {
            throw new BadRequestException("Seller cannot bid on their own auction");
        }

        // Mark previous highest bid as OUTBID
        Optional<Bid> previousHighestBid = bidRepository.findHighestBidByAuctionId(auction.getId());
        if (previousHighestBid.isPresent()) {
            Bid prevBid = previousHighestBid.get();
            prevBid.setStatus(BidStatus.OUTBID);
            bidRepository.save(prevBid);

            // Notify previous bidder
            notificationService.createOutbidNotification(prevBid.getBidder().getId(), auction.getId());
        }

        // Create new bid
        Bid bid = Bid.builder()
                .auction(auction)
                .bidder(bidder)
                .amount(request.getAmount())
                .status(BidStatus.WINNING)
                .build();

        bid = bidRepository.save(bid);

        // Update auction
        auction.setCurrentPrice(request.getAmount());
        auction.setTotalBids(auction.getTotalBids() + 1);
        auctionRepository.save(auction);

        return mapToDTO(bid);
    }

    public List<BidDTO> getAuctionBids(Long auctionId) {
        return bidRepository.findByAuctionIdOrderByAmountDesc(auctionId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<BidDTO> getUserBids(Long userId) {
        return bidRepository.findByBidderIdOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public Optional<BidDTO> getHighestBid(Long auctionId) {
        return bidRepository.findHighestBidByAuctionId(auctionId)
                .map(this::mapToDTO);
    }

    private BidDTO mapToDTO(Bid bid) {
        return BidDTO.builder()
                .id(bid.getId())
                .auctionId(bid.getAuction().getId())
                .bidderId(bid.getBidder().getId())
                .bidderName(bid.getBidder().getFullName())
                .amount(bid.getAmount())
                .status(bid.getStatus())
                .createdAt(bid.getCreatedAt())
                .build();
    }
}