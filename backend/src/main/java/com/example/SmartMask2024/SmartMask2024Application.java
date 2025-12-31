package com.example.SmartMask2024;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.data.redis.repository.configuration.EnableRedisRepositories;

@SpringBootApplication
@EnableCaching
@EnableDiscoveryClient
public class SmartMask2024Application {

	public static void main(String[] args) {
		SpringApplication.run(SmartMask2024Application.class, args);
	}

}
