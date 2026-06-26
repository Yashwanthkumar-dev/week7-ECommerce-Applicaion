package com.example.e_commerce.services;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.CategoryEntity;
import com.example.e_commerce.model.ProductEntity;
import com.example.e_commerce.repository.CategoryRepository;
import com.example.e_commerce.repository.ProductRepository;

@Service
public class ProductService {
    @Autowired
    private ProductRepository productRepo;
    @Autowired
    private CategoryRepository categoryRepo;

    // ======= Resuable code for exception ======
    public ProductEntity getPostAndThrows(Long id) {
        return productRepo.findById(id).orElseThrow(
                () -> new ResourcesNotFoundException("product was not found in this id " + id));
    }

    // =========== create new product ===========
    public ResponseEntity<?> createPost(String productName, Float price, String description, String brand,
            String metaTitle, String metaDescription, String shortDescription, MultipartFile image, Integer stock,
            Long categoryId) {
        try {

            CategoryEntity category = categoryRepo.findById(categoryId).orElseThrow(
                    () -> new ResourcesNotFoundException("category was not found"));
            String uploadir = "uploads";
            File dirctoryFile = new File(uploadir);
            if (!dirctoryFile.exists()) {
                dirctoryFile.mkdir();
                System.out.println("created folder succesfully");
            }
            String fileName = image.getOriginalFilename();
            Path filePath = Paths.get(uploadir, fileName);
            Files.write(filePath, image.getBytes());
            ProductEntity newProduct = new ProductEntity();
            newProduct.setProductName(productName);
            newProduct.setPrice(price);
            newProduct.setBrand(brand);
            newProduct.setDescription(description);
            newProduct.setShortDescription(shortDescription);
            newProduct.setMetaTitle(metaTitle);
            newProduct.setMetaDescription(metaDescription);
            String slugeName = productName.replace("", "-").toLowerCase();
            newProduct.setSlug(slugeName);
            newProduct.setImage(fileName);
            newProduct.setCategory(category);
            newProduct.setStock(stock);
            productRepo.save(newProduct);
            return ResponseEntity.status(HttpStatus.CREATED).body("product was successfully saved");
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());

        }

    }

    // ============= view all products =============
    public ResponseEntity<?> viewAllProducts() {
        List<ProductEntity> allProduct = productRepo.findAll();
        if (allProduct.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("product was empty");
        }
        return ResponseEntity.status(HttpStatus.OK).body(allProduct);
    }

    // ============== view product by id ============
    public ResponseEntity<?> viewProductById(Long id) {
        ProductEntity product = getPostAndThrows(id);
        return ResponseEntity.status(HttpStatus.OK).body(product);
    }

    // ============== view product by slug ============
    public ResponseEntity<?> viewProductByslug(String slug) {
        ProductEntity product = productRepo.findByslug(slug).orElseThrow(
                () -> new RuntimeException("product was not found with slug:" + slug));

        return ResponseEntity.ok(product);
    }

    // ========= update product and image ======
    @Transactional
    public ResponseEntity<?> updateProductById(Long id, String productName, Float price, String description,
            String brand, String metaTitle, String metaDescription, String shortDescription, Integer stock,
            MultipartFile image,
            Long categoryId) {
        try {
            CategoryEntity category = categoryRepo.findById(categoryId).orElseThrow(
                    () -> new ResourcesNotFoundException("category was not found"));
            ProductEntity updateProduct = getPostAndThrows(id);
            updateProduct.setProductName(productName);
            updateProduct.setBrand(brand);
            updateProduct.setDescription(description);
            updateProduct.setShortDescription(shortDescription);
            updateProduct.setMetaTitle(metaTitle);
            updateProduct.setMetaDescription(metaDescription);
            updateProduct.setPrice(price);
            updateProduct.setStock(stock);
            updateProduct.setCategory(category);
            // == slug generator ==
            String slugName = productName.replace(" ", "-").toLowerCase();
            updateProduct.setSlug(slugName);
            System.out.println("Generated slug " + slugName);
            System.out.println("Entity Slug Before Save : " + updateProduct.getSlug());

            // === image update ===
            if (image != null && !image.isEmpty()) {
                String upload = "uploads";
                File dirctory = new File(upload);

                if (!dirctory.exists()) {
                    dirctory.mkdirs();
                }
                if (updateProduct.getImage() != null) {
                    Path oldPath = Paths.get(upload, updateProduct.getImage());
                    Files.deleteIfExists(oldPath);
                }
                String fileName = image.getOriginalFilename();
                Path filePath = Paths.get(upload, fileName);
                Files.write(filePath, image.getBytes());
                updateProduct.setImage(fileName);

            }
            productRepo.save(updateProduct);
            System.out.println("Product Name = " + productName);
            System.out.println("Entity Slug After Save : " + updateProduct.getSlug());
            return ResponseEntity.ok("Updated successfully");
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }

    }

    // =========== delete product by id ===========
    @Transactional
    public ResponseEntity<?> deleteProductById(Long id) {
        ProductEntity product = getPostAndThrows(id);
        productRepo.delete(product);
        return ResponseEntity.ok("product deleted successfully");
    }

}
