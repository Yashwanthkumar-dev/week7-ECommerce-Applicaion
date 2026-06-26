package com.example.e_commerce.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.CategoryEntity;
import com.example.e_commerce.model.ProductEntity;
import com.example.e_commerce.repository.CategoryRepository;
import com.example.e_commerce.repository.ProductRepository;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepo;
    @Autowired
    private ProductRepository productRepo;

    // ========= Reusable code for exception ========
    public CategoryEntity getCategoryOrThrow(Long id) {
        return categoryRepo.findById(id).orElseThrow(
                () -> new ResourcesNotFoundException("Category was not found in this id :" + id));
    }

    // ====== create caategory =======
    public ResponseEntity<?> createPost(CategoryEntity category) {
        categoryRepo.save(category);
        return ResponseEntity.status(HttpStatus.CREATED).body("category was created sucessfully");

    }

    // ========== view all categories =======
    public ResponseEntity<?> viewAllCategories() {
        List<CategoryEntity> allcategories = categoryRepo.findAll();
        if (allcategories.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("category was empty");
        }
        return ResponseEntity.status(HttpStatus.OK).body(allcategories);
    }

    // ========= update category ========
    public ResponseEntity<?> updatecategory(Long id, CategoryEntity category) {
        CategoryEntity UpdateCategory = getCategoryOrThrow(id);
        UpdateCategory.setCategoryName(category.getCategoryName());
        categoryRepo.save(UpdateCategory);
        return ResponseEntity.status(HttpStatus.OK).body("updated successfully");
    }

    // ======== delete category =======
    public ResponseEntity<?> deleteCategory(Long id) {
        CategoryEntity category = getCategoryOrThrow(id);
        categoryRepo.delete(category);
        return ResponseEntity.status(HttpStatus.OK).body("updated successfully");

    }

    // ====== get products by categories =======
    public ResponseEntity<?> getProductsByCategory(Long categoryId) {
        List<ProductEntity> products = productRepo.findByCategoryId(categoryId);

        return ResponseEntity.ok(products);
    }
}
