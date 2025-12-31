package com.example.productservice;

import com.example.common.ResponseResult;
import com.example.common.entity.Product;
import com.example.common.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {

    private final ProductRepository productRepository;

    public ProductController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @GetMapping
    public ResponseResult<List<Product>> getAllProducts() {
        List<Product> products = (List<Product>) productRepository.findAll();
        return ResponseResult.success(products);
    }

    @GetMapping("/{id}")
    public ResponseResult<Product> getProductById(@PathVariable int id) {
        return productRepository.findById(id)
                .map(ResponseResult::success)
                .orElse(ResponseResult.error("商品未找到"));
    }

    @PostMapping("/buy/{id}")
    public ResponseResult<Product> buyProduct(@PathVariable int id, @RequestParam int quantity) {
        Product product = productRepository.findById(id).orElse(null);
        if (product == null) {
            return ResponseResult.error("商品未找到");
        }
        if (product.getStock() < quantity) {
            return ResponseResult.error("库存不足");
        }
        product.setStock(product.getStock() - quantity);
        productRepository.save(product);
        return ResponseResult.success(product, "购买成功，剩余库存：" + product.getStock());
    }
}
