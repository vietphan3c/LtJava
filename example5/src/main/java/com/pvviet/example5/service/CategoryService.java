package com.pvviet.example5.service;

import com.pvviet.example5.entity.Category;
import com.pvviet.example5.payloads.CategoryDTO;
import com.pvviet.example5.payloads.CategoryResponse;

public interface CategoryService {

    CategoryDTO createCategory(Category category);

    CategoryResponse getCategories(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    CategoryDTO getCategoryById(Long categoryId);

    CategoryDTO updateCategory(Category category, Long categoryId);

    String deleteCategory(Long categoryId);
}
