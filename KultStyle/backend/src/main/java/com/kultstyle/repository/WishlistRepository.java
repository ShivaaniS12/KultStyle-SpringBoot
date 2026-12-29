package com.kultstyle.repository;

import com.kultstyle.entity.Wishlist;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WishlistRepository extends JpaRepository<Wishlist, Integer> {
    List<Wishlist> findByUserId(Integer userId);
    boolean existsByUserIdAndProductId(Integer userId, Integer productId);
}
