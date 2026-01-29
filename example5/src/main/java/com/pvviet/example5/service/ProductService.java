package com.pvviet.example5.service;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import com.pvviet.example5.entity.Product;
import com.pvviet.example5.payloads.ProductDTO;
import com.pvviet.example5.payloads.ProductResponse;

public interface ProductService {

        ProductDTO addProduct(Long categoryId, Product product);

        ProductResponse getAllProducts(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

        ProductResponse searchByCategory(Long categoryId, Integer pageNumber, Integer pageSize, String sortBy,
                        String sortOrder);

        ProductResponse getProductsByCategories(List<Long> categoryIds, Integer pageNumber, Integer pageSize, String sortBy,
                        String sortOrder);

        ProductDTO updateProduct(Long productId, Product product);

        ProductDTO updateProductImage(Long productId, MultipartFile image) throws IOException;

        InputStream getProductImage(String fileName) throws FileNotFoundException;

        ProductResponse searchProductByKeyword(String keyword, Long categoryId, Integer pageNumber, Integer pageSize,
                        String sortBy, String sortOrder);

        ProductResponse searchProductByKeyword(String keyword, List<Long> categoryIds, Integer pageNumber, Integer pageSize,
                        String sortBy, String sortOrder);

        String deleteProduct(Long productId);

        ProductDTO getProductById(Long productId);
}
