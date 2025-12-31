package com.example.auth;

import cn.dev33.satoken.context.model.SaRequest;
import cn.dev33.satoken.filter.SaServletFilter;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;


import java.util.HashMap;
import java.util.Map;

@Configuration
public class SaTokenConfig {

    @Bean
    public SaServletFilter getSaServletFilter() {
        return new SaServletFilter()
                .addInclude("/**")
                .addExclude("/auth/login")
                .setAuth(obj -> {
                    SaRequest request = (SaRequest) obj;
                    if (!request.getRequestPath().equals("/auth/login")) {
                        cn.dev33.satoken.stp.StpUtil.checkLogin();
                    }
                })
                .setError(e -> {
                    try {
                        Map<String, Object> result = new HashMap<>();
                        result.put("code", 401);
                        result.put("msg", e.getMessage());
                        return new ObjectMapper().writeValueAsString(result);
                    } catch (Exception ex) {
                        return "{\"code\":500,\"msg\":\"JSON转换失败\"}";
                    }
                });
    }

}
