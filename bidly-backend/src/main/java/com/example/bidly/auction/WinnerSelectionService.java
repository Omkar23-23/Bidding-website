package com.example.bidly.auction;

import com.example.bidly.bidding.Bid;
import com.example.bidly.bidding.BidRepository;
import com.example.bidly.bidding.BidStatus;
import com.example.bidly.notification.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class WinnerSelectionService {
    private final AuctionRepository auctionRepository;
    private final BidRepository bidRepository;
    private final NotificationService notificationService;

    // Run every minute to check for ended auctions
    @Scheduled(fixedRate = 60000)
    @Transactional
    public void processEndedAuctions() {
        LocalDateTime now = LocalDateTime.now();

        // Find auctions that have ended
        List<Auction> endedAuctions = auctionRepository.findEndedAuctions(now);

        for (Auction auction : endedAuctions) {
            selectWinner(auction);
        }

        // Start pending auctions
        List<Auction> auctionsToStart = auctionRepository.findAuctionsToStart(now);
        for (Auction auction : auctionsToStart) {
            auction.setStatus(AuctionStatus.ACTIVE);
            auctionRepository.save(auction);
            log.info("Started auction: {}", auction.getId());
        }
    }

    @Transactional
    public void selectWinner(Auction auction) {
        try {
            // Find highest bid
            Optional<Bid> highestBidOpt = bidRepository.findHighestBidByAuctionId(auction.getId());

            if (highestBidOpt.isEmpty()) {
                // No bids, mark auction as ended
                auction.setStatus(AuctionStatus.ENDED);
                auctionRepository.save(auction);
                log.info("Auction {} ended with no bids", auction.getId());
                return;
            }

            Bid winningBid = highestBidOpt.get();

            // Mark bid as won
            winningBid.setStatus(BidStatus.WON);
            bidRepository.save(winningBid);

            // Update auction
            auction.setStatus(AuctionStatus.ENDED);
            auction.setWinnerId(winningBid.getBidder().getId());
            auctionRepository.save(auction);

            // Mark other bids as lost
            List<Bid> allBids = bidRepository.findByAuctionIdOrderByAmountDesc(auction.getId());
            for (Bid bid : allBids) {
                if (!bid.getId().equals(winningBid.getId()) && bid.getStatus() != BidStatus.LOST) {
                    bid.setStatus(BidStatus.LOST);
                    bidRepository.save(bid);
                }
            }

            // Send notification to winner
            notificationService.createAuctionWonNotification(
                    winningBid.getBidder().getId(),
                    auction.getId()
            );

            log.info("Winner selected for auction {}: User {}", auction.getId(), winningBid.getBidder().getId());

        } catch (Exception e) {
            log.error("Error selecting winner for auction {}: {}", auction.getId(), e.getMessage());
        }
    }
}