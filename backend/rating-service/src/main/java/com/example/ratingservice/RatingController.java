package com.example.ratingservice;

import com.example.common.ResponseResult;
import com.example.common.entity.Rating;
import com.example.common.repository.RatingRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ratings")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:9001"}, allowCredentials = "true")
public class RatingController {

    private final RatingRepository ratingRepository;

    public RatingController(RatingRepository ratingRepository) {
        this.ratingRepository = ratingRepository;
    }

    @PostMapping("/submit")
    public ResponseResult<Rating> submitRating(@RequestBody Rating rating, HttpSession session) {
        Object userIdObj = session.getAttribute("userId");
        if (userIdObj == null) {
            return ResponseResult.error("未登录");
        }
        Integer sessionUserId = (Integer) userIdObj;

        if (!sessionUserId.equals(rating.getUserId())) {
            return ResponseResult.error("无权限提交评价");
        }

        Rating savedRating = ratingRepository.save(rating);
        return ResponseResult.success(savedRating, "评价提交成功");
    }
}
