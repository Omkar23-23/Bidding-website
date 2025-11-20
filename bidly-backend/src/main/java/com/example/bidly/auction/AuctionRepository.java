package com.example.bidly.auction;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AuctionRepository extends JpaRepository<Auction, Long>, JpaSpecificationExecutor<Auction> {
    List<Auction> findBySellerId(Long sellerId);
    List<Auction> findByCategory(String category);
    List<Auction> findByStatus(AuctionStatus status);

    @Query("SELECT a FROM Auction a WHERE a.status = 'ACTIVE' AND a.endTime < :now")
    List<Auction> findEndedAuctions(LocalDateTime now);

    @Query("SELECT a FROM Auction a WHERE a.status = 'PENDING' AND a.startTime <= :now")
    List<Auction> findAuctionsToStart(LocalDateTime now);

    long countByStatus(AuctionStatus status);
}