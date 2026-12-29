package com.kultstyle.controller;

import com.kultstyle.entity.*;
import com.kultstyle.repository.*;
import jakarta.servlet.http.HttpSession;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class ProductController {
    private final ProductRepository products;
    private final CategoryRepository categories;
    private final ProductSizeRepository sizes;

    public ProductController(ProductRepository products, CategoryRepository categories, ProductSizeRepository sizes) {
        this.products = products;
        this.categories = categories;
        this.sizes = sizes;
    }

    @GetMapping("/categories")
    public List<Category> categories() { return categories.findAll(); }

    @GetMapping("/products")
    public List<Product> all(@RequestParam(required = false) Integer categoryId) {
        return categoryId == null ? products.findAll() : products.findByCategoryId(categoryId);
    }

    @GetMapping("/products/latest")
    public List<Product> latest() { return products.findTop8ByOrderByCreatedAtDesc(); }

    @GetMapping("/products/{id}")
    public Product one(@PathVariable Integer id) {
        return products.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/products/{id}/sizes")
    public List<ProductSize> sizes(@PathVariable Integer id) { return sizes.findByProductId(id); }
}
