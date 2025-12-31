package com.example.common.repository;

import com.example.common.entity.Order;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends CrudRepository<Order, Integer> {

    List<Order> findTop5ByUserUserIdOrderByCreatedTimeDesc(int userId);

    Optional<Order> findByOrderIdAndUserUserId(int orderId, int userId);

    List<Order> findAllByUserUserIdOrderByCreatedTimeDesc(int userId);

    List<Order> findTop5ByEmailAndUserUserIdOrderByCreatedTimeDesc(String email, int userId);

    List<Order> findAllByEmailAndUserUserIdOrderByCreatedTimeDesc(String email, int userId);
}
