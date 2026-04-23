package com.nitin.jwt_react_demo.controller;

import com.nitin.jwt_react_demo.dto.ProductRequest;
import com.nitin.jwt_react_demo.model.Product;
import com.nitin.jwt_react_demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    @Autowired
    private ProductRepository productRepository;

    // Public endpoint - Get all products
    @GetMapping("/public/all")
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return ResponseEntity.ok(products);
    }

    // Public endpoint - Get product by ID
    @GetMapping("/public/{id}")
    public ResponseEntity<?> getProductById(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(product -> ResponseEntity.ok((Object) product))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Product not found", 404)));
    }

    // Protected endpoint - Create product
    @PostMapping("/create")
    public ResponseEntity<?> createProduct(@RequestBody ProductRequest request, Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(createErrorResponse("Unauthorized - Please login", 401));
        }

        try {
            Product product = new Product();
            product.setName(request.getName());
            product.setDescription(request.getDescription());
            product.setPrice(request.getPrice());
            product.setQuantity(request.getQuantity());

            Product savedProduct = productRepository.save(product);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Product created successfully");
            response.put("data", savedProduct);

            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(createErrorResponse("Failed to create product: " + e.getMessage(), 400));
        }
    }

    // Protected endpoint - Update product
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable Long id, @RequestBody ProductRequest request,
                                           Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(createErrorResponse("Unauthorized - Please login", 401));
        }

        return productRepository.findById(id)
                .map(product -> {
                    product.setName(request.getName());
                    product.setDescription(request.getDescription());
                    product.setPrice(request.getPrice());
                    product.setQuantity(request.getQuantity());

                    Product updatedProduct = productRepository.save(product);
                    Map<String, Object> response = new HashMap<>();
                    response.put("success", true);
                    response.put("message", "Product updated successfully");
                    response.put("data", updatedProduct);

                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Product not found", 404)));
    }

    // Protected endpoint - Delete product
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id, Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(createErrorResponse("Unauthorized - Please login", 401));
        }

        return productRepository.findById(id)
                .map(product -> {
                    productRepository.delete(product);
                    Map<String, Object> response = new HashMap<>();
                    response.put("success", true);
                    response.put("message", "Product deleted successfully");

                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Product not found", 404)));
    }

    private Map<String, Object> createErrorResponse(String message, int status) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", message);
        response.put("status", status);
        return response;
    }
}
