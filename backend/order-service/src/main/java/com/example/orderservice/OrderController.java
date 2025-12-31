package com.example.orderservice;

import cn.dev33.satoken.stp.StpUtil;
import com.example.common.ResponseResult;
import com.example.common.entity.Order;
import com.example.common.entity.Product;
import com.example.common.entity.User;
import com.example.common.repository.OrderRepository;
import com.example.common.repository.ProductRepository;
import com.example.common.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderController(OrderRepository orderRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/submit")
    public ResponseResult<Order> submitOrder(
            @RequestParam int productId,
            @RequestParam int quantity,
            @RequestParam String email,
            HttpServletRequest request
    ) {
        if (!StpUtil.isLogin()) {
            return ResponseResult.error("未登录");
        }

        Integer userId = Integer.parseInt(StpUtil.getLoginId().toString());
        User user = userRepository.findById(userId).orElse(null);
        Product product = productRepository.findById(productId).orElse(null);

        if (user == null || product == null) {
            return ResponseResult.error("用户或商品不存在");
        }
        if (product.getStock() < quantity) {
            return ResponseResult.error("库存不足");
        }

        Order order = new Order();
        order.setUser(user);
        order.setProduct(product);
        order.setQuantity(quantity);
        order.setEmail(email);
        order.setTotalPrice(BigDecimal.valueOf(product.getPrice())
                .multiply(BigDecimal.valueOf(quantity)));
        order.setStatus("已支付");
        order.setCreatedTime(Timestamp.from(Instant.now()));
        order.setOrderType("自动发货");
        order.setPaymentMethod("支付宝PC");

        product.setStock(product.getStock() - quantity);
        productRepository.save(product);
        orderRepository.save(order);

        return ResponseResult.success(order);
    }

    @GetMapping("/byUser")
    public ResponseResult<List<Order>> getOrdersByUser(
            @RequestParam(required = false) Boolean all
    ) {
        if (!StpUtil.isLogin()) {
            return ResponseResult.error("未登录");
        }

        Integer userId = Integer.parseInt(StpUtil.getLoginId().toString());
        List<Order> orders;
        if (Boolean.TRUE.equals(all)) {
            orders = orderRepository.findAllByUserUserIdOrderByCreatedTimeDesc(userId);
        } else {
            orders = orderRepository.findTop5ByUserUserIdOrderByCreatedTimeDesc(userId);
        }
        return ResponseResult.success(orders);
    }

    @GetMapping("/{orderId}")
    public ResponseResult<Order> getOrderById(@PathVariable int orderId) {
        if (!StpUtil.isLogin()) {
            return ResponseResult.error("未登录");
        }

        Integer userId = Integer.parseInt(StpUtil.getLoginId().toString());
        return orderRepository.findById(orderId)
                .filter(order -> order.getUser().getUserId().equals(userId))
                .map(ResponseResult::success)
                .orElse(ResponseResult.error("订单不存在或无权限访问"));
    }

    @GetMapping("/byEmail")
    public ResponseResult<List<Order>> getOrdersByEmail(
            @RequestParam(required = false) String email,
            @RequestParam(required = false) Boolean all
    ) {
        if (!StpUtil.isLogin()) {
            return ResponseResult.error("未登录");
        }

        Integer userId = Integer.parseInt(StpUtil.getLoginId().toString());

        if (email != null) {
            email = email.trim().toLowerCase();
        }

        System.out.println("查询 email = " + email + " userId = " + userId);

        // 如果没传邮箱，默认用当前用户注册邮箱
        if (email == null || email.isEmpty()) {
            User user = userRepository.findById(userId).orElse(null);
            if (user == null) {
                return ResponseResult.error("用户不存在");
            }
            email = user.getEmail().trim().toLowerCase();
        }

        List<Order> orders;
        if (Boolean.TRUE.equals(all)) {
            orders = orderRepository.findAllByEmailAndUserUserIdOrderByCreatedTimeDesc(email, userId);
        } else {
            orders = orderRepository.findTop5ByEmailAndUserUserIdOrderByCreatedTimeDesc(email, userId);
        }

        return ResponseResult.success(orders);
    }



}
