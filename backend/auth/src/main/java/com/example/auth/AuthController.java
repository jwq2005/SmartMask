package com.example.auth;

import cn.dev33.satoken.stp.StpUtil;
import com.example.common.ResponseResult;
import com.example.common.entity.User;
import com.example.common.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseResult<Object> login(@RequestBody User loginUser,
                                        HttpServletResponse response) {
        String username = loginUser.getName();
        String password = loginUser.getPassword();

        User user = userRepository.findByName(username);
        if (user == null || !user.getPassword().equals(password)) {
            return ResponseResult.error("用户名或密码错误");
        }

        StpUtil.login(user.getUserId());

        String cookieStr = String.format(
                "%s=%s; Max-Age=%d; Path=/; HttpOnly",
                StpUtil.getTokenName(), StpUtil.getTokenValue(),
                60 * 60 * 24 * 30
        );
        response.setHeader("Set-Cookie", cookieStr);

        Map<String, Object> info = new HashMap<>();
        info.put("isLogin", true);
        info.put("loginId", user.getUserId());
        info.put("tokenValue", StpUtil.getTokenValue());

        return ResponseResult.success(info);
    }

    @GetMapping("/is-login")
    public ResponseResult<Boolean> isLogin() {
        return ResponseResult.success(StpUtil.isLogin());
    }

    @GetMapping("/login-id")
    public ResponseResult<Long> getLoginId() {
        if (!StpUtil.isLogin()) return ResponseResult.error("未登录");
        return ResponseResult.success(StpUtil.getLoginIdAsLong());
    }

    @PostMapping("/logout")
    public ResponseResult<Void> logout(HttpServletRequest request, HttpServletResponse response) {
        StpUtil.logout();

        boolean isHttps = request.isSecure() ||
                "https".equalsIgnoreCase(request.getHeader("X-Forwarded-Proto"));

        String cookieStr = String.format(
                "%s=; Max-Age=0; Path=/; HttpOnly; SameSite=None%s",
                StpUtil.getTokenName(),
                isHttps ? "; Secure" : ""
        );

        response.setHeader("Set-Cookie", cookieStr);

        return ResponseResult.success(null);
    }
}
