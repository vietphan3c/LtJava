package com.pvviet.example5.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.pvviet.example5.entity.Product;
import java.util.List;

@Repository
public interface ProductRepo extends JpaRepository<Product, Long> {

        // ✅ thêm dòng này để hỗ trợ phân trang
    Page<Product> findByCategoryCategoryId(Long categoryId, Pageable pageable);

    // Method lấy tất cả products theo categoryId (không phân trang)
    List<Product> findByCategoryCategoryId(Long categoryId);

    // Nếu bạn có search theo tên:
    Page<Product> findByProductNameLike(String keyword, Pageable pageable);

    // Lọc theo nhiều categoryIds (phân trang)
    Page<Product> findByCategoryCategoryIdIn(List<Long> categoryIds, Pageable pageable);

    // Search theo tên và lọc theo nhiều categoryIds (phân trang)
    Page<Product> findByProductNameLikeAndCategoryCategoryIdIn(String keyword, List<Long> categoryIds, Pageable pageable);
}
