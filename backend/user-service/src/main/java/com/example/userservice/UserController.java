package com.example.userservice;

import cn.dev33.satoken.stp.StpUtil;
import com.example.common.ResponseResult;
import com.example.common.entity.User;
import com.example.common.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserRepository userRepository;


    @PostMapping("/register")
    public ResponseResult<Void> register(@RequestBody User newUser) {
        if (newUser.getName() == null || newUser.getName().trim().isEmpty()) {
            return ResponseResult.error("用户名不能为空");
        }
        if (newUser.getPassword() == null || newUser.getPassword().trim().isEmpty()) {
            return ResponseResult.error("密码不能为空");
        }

        if (userRepository.findByName(newUser.getName()) != null) {
            return ResponseResult.error("用户名已存在");
        }

        userRepository.save(newUser);
        return ResponseResult.success(null, "注册成功");
    }


    @GetMapping("/profile")
    public ResponseResult<User> getCurrentUserProfile(HttpServletRequest request) {
        if (!StpUtil.isLogin()) {
            return ResponseResult.error("未登录");
        }
        Integer userId =Integer.parseInt(StpUtil.getLoginId().toString());
        return userRepository.findById(userId)
                .map(ResponseResult::success)
                .orElse(ResponseResult.error("用户不存在"));
    }

    @PostMapping("/profile")
    public ResponseResult<Object> updateCurrentUserProfile(@RequestBody User updatedUser, HttpServletRequest request) {
        if (!StpUtil.isLogin()) {
            return ResponseResult.error("未登录");
        }
        Integer userId =Integer.parseInt(StpUtil.getLoginId().toString());
        return userRepository.findById(userId.intValue())
                .map(user -> {
                    if (updatedUser.getName() != null) user.setName(updatedUser.getName());
                    if (updatedUser.getPhotoUrl() != null) user.setPhotoUrl(updatedUser.getPhotoUrl());
                    if (updatedUser.getPhone() != null) user.setPhone(updatedUser.getPhone());
                    if (updatedUser.getEmail() != null) user.setEmail(updatedUser.getEmail());
                    userRepository.save(user);
                    return ResponseResult.success(null);
                })
                .orElse(ResponseResult.error("用户不存在"));
    }

    @GetMapping("/check-username")
    public ResponseResult<Boolean> checkUsername(@RequestParam String username) {
        User existing = userRepository.findByName(username);
        boolean available = (existing == null);
        return ResponseResult.success(available);
    }

}
