package com.example.common.repository;

import com.example.common.entity.Rating;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface RatingRepository extends CrudRepository<Rating, Integer> {
    List<Rating> findByUserIdAndOrderId(Integer userId, Integer orderId);
}
