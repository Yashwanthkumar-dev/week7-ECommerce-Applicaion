package com.example.e_commerce.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.e_commerce.services.ProductService;

@RestController
@RequestMapping("/api/product")
public class ProductController {

    @Autowired
    private ProductService service;

    // =========== create new product ===========
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createPost(
            @RequestParam String productName,
            @RequestParam Float price,
            @RequestParam String description,
            @RequestParam String brand,
            @RequestParam String metaTitle,
            @RequestParam String metaDescription,
            @RequestParam String shortDescription,
            @RequestParam Integer stock,
            @RequestParam Long categoryId,
            @RequestParam("image") MultipartFile image) {
        return service.createPost(productName, price, description, brand, metaTitle, metaDescription, shortDescription,
                image, stock, categoryId);
    }

    // ============= view all products =============
    @PreAuthorize("hasRole('USER')")
    @GetMapping
    public ResponseEntity<?> viewAllProducts() {
        return service.viewAllProducts();
    }

    // ============= view product by id ==========
    @PreAuthorize("hasRole('USER')")
    @GetMapping("id/{id}")
    public ResponseEntity<?> viewProductById(@PathVariable Long id) {
        return service.viewProductById(id);
    }

    // ================ view product by slug name ===========
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/{slug}")
    public ResponseEntity<?> viewProductByslug(@PathVariable String slug) {
        return service.viewProductByslug(slug);
    }

    // =============== update product =============
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProductById(@PathVariable Long id, @RequestParam String productName,
            @RequestParam Float price,
            @RequestParam String description,
            @RequestParam String brand,
            @RequestParam String metaTitle,
            @RequestParam String metaDescription,
            @RequestParam String shortDescription,
            @RequestParam Integer stock,
            @RequestParam Long categoryId,
            @RequestParam MultipartFile image) {
        return service.updateProductById(id, productName, price, description, brand, metaTitle, metaDescription,
                shortDescription, stock, image, categoryId);
    }

    // =========== delete product by id ===========
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProductById(@PathVariable Long id) {
        return service.deleteProductById(id);
    }

    // ======= product testing api =======
    @GetMapping("/testing")
    public String testing() {
        return "Testing api";
    }
}
