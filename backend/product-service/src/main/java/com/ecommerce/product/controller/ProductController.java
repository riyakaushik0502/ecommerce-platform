package com.ecommerce.product.controller;

import com.ecommerce.product.entity.Product;
import com.ecommerce.product.service.ProductService;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;

import java.util.List;

@RestController
@RequestMapping("/products")
@CrossOrigin("*")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // Create Product
    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return service.saveProduct(product);
    }

    // Get All Products
    @GetMapping
    public List<Product> getAllProducts() {
        return service.getAllProducts();
    }

    // Get Product By Id
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return service.getProductById(id);
    }

    // Update Product
    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable Long id,
                                 @RequestBody Product product) {
        return service.updateProduct(id, product);
    }

    // Delete Product
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable Long id) {

        service.deleteProduct(id);

        return "Product deleted successfully";
    }

    // Search Product By Name
    @GetMapping("/search")
    public List<Product> searchProduct(@RequestParam String keyword) {
        return service.searchByName(keyword);
    }

    // Search Product By Category
    @GetMapping("/category/{category}")
    public List<Product> getCategory(@PathVariable String category) {
        return service.searchByCategory(category);
    }

    // Pagination
    @GetMapping("/featured")
    public Page<Product> getFeaturedProducts(

            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "8") int size

    ) {
        return service.getProducts(page, size);
    }

}