package com.kultstyle.repository;

import com.kultstyle.entity.ProductSize;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductSizeRepository extends JpaRepository<ProductSize, Integer> {
    List<ProductSize> findByProductId(Integer productId);
}
