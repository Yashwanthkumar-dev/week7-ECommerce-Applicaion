package com.example.e_commerce.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.e_commerce.model.CategoryEntity;
import com.example.e_commerce.services.CategoryService;

@RestController
@RequestMapping("/api/category")
public class CategoryController {
    @Autowired
    private CategoryService service;

    // ========== create category =========
    @PostMapping
    public ResponseEntity<?> createPost(@RequestBody CategoryEntity category) {
        return service.createPost(category);
    }

    // ========= view category ========
    @GetMapping
    public ResponseEntity<?> viewAllCategories() {
        return service.viewAllCategories();
    }

    // ========= update category ========
    @PutMapping("/{id}")
    public ResponseEntity<?> updatecategory(@PathVariable Long id, @RequestBody CategoryEntity category) {
        return service.updatecategory(id, category);
    }

    // ======== delete category =======
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCategory(@PathVariable Long id) {
        return service.deleteCategory(id);
    }

    // ====== get products by categories =======
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<?> getProductsByCategory(
            @PathVariable Long categoryId) {

        return service.getProductsByCategory(categoryId);
    }
}
