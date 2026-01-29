package com.pvviet.example5.service.Impl;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.pvviet.example5.entity.Category;
import com.pvviet.example5.entity.Product;
import com.pvviet.example5.exceptions.ResourceNotFoundException;
import com.pvviet.example5.payloads.CategoryDTO;
import com.pvviet.example5.payloads.CategoryResponse;
import com.pvviet.example5.repository.CategoryRepo;
import com.pvviet.example5.repository.ProductRepo;
import com.pvviet.example5.service.CategoryService;
import com.pvviet.example5.service.ProductService;

@Service
@Transactional
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepo categoryRepo;

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private ProductService productService;

    @Override
    public CategoryDTO createCategory(Category category) {
        Category savedCategory = categoryRepo.save(category);
        return convertToDTO(savedCategory);
    }

    private CategoryDTO convertToDTO(Category category) {
        CategoryDTO dto = new CategoryDTO();
        dto.setCategoryId(category.getCategoryId());
        dto.setCategoryName(category.getCategoryName());
        dto.setDescription(category.getDescription());
        dto.setImage(category.getImage());
        dto.setProducts(new ArrayList<>());
        return dto;
    }

    @Override
    public CategoryResponse getCategories(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Page<Category> pageCategories = categoryRepo.findAll(pageDetails);

        List<CategoryDTO> categoryDTOs = pageCategories.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        CategoryResponse categoryResponse = new CategoryResponse();
        categoryResponse.setContent(categoryDTOs);
        categoryResponse.setPageNumber(pageCategories.getNumber());
        categoryResponse.setPageSize(pageCategories.getSize());
        categoryResponse.setTotalElements(pageCategories.getTotalElements());
        categoryResponse.setTotalPages(pageCategories.getTotalPages());
        categoryResponse.setLastPage(pageCategories.isLast());

        return categoryResponse;
    }

    @Override
    public CategoryDTO getCategoryById(Long categoryId) {
        Category category = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "categoryId", categoryId));
        return convertToDTO(category);
    }

    @Override
    public CategoryDTO updateCategory(Category category, Long categoryId) {
        Category existingCategory = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "categoryId", categoryId));

        existingCategory.setCategoryName(category.getCategoryName());
        existingCategory.setDescription(category.getDescription());
        existingCategory.setImage(category.getImage());

        Category updatedCategory = categoryRepo.save(existingCategory);
        return convertToDTO(updatedCategory);
    }

    @Override
    public String deleteCategory(Long categoryId) {
        Category category = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "categoryId", categoryId));

        List<Product> products = productRepo.findByCategoryCategoryId(categoryId);
        products.forEach(p -> productService.deleteProduct(p.getProductId()));

        categoryRepo.delete(category);
        return "Category with categoryId: " + categoryId + " deleted successfully!";
    }
}
