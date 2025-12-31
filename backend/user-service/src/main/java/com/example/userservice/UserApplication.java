package com.example.userservice;

import cn.dev33.satoken.stp.StpUtil;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;             // 导入
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;  // 导入

import java.net.StandardProtocolFamily;

@SpringBootApplication
@EnableCaching
@EntityScan(basePackages = "com.example.common.entity")
@EnableJpaRepositories(basePackages = "com.example.common.repository")
@EnableDiscoveryClient
public class UserApplication  {
    public static void main(String[] args) {
        SpringApplication.run(UserApplication.class, args);
    }
}
