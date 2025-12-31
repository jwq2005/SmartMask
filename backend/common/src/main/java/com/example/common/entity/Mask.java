package com.example.common.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "masks")
public class Mask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "mask_id")
    private Long maskId;

    @Column(name = "mask_name",nullable = false)
    private String maskName;

    @Column(name = "mask_url")
    private String maskUrl;

    public Mask() {
    }

    public Mask(Long maskId, String maskName, String maskUrl) {
        this.maskId = maskId;
        this.maskName = maskName;
        this.maskUrl = maskUrl;
    }

    public Long getMaskId() {
        return maskId;
    }

    public void setMaskId(Long maskId) {
        this.maskId = maskId;
    }

    public String getMaskName() {
        return maskName;
    }

    public void setMaskName(String maskName) {
        this.maskName = maskName;
    }

    public String getMaskUrl() {
        return maskUrl;
    }

    public void setMaskUrl(String maskUrl) {
        this.maskUrl = maskUrl;
    }
}

