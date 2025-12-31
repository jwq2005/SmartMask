package com.example.common.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.util.List;


@Entity
@Table(name = "pages")
public class Page {
    @Id
    @Column(name = "page_id")
    private Long pageId;

    @OneToOne
    @MapsId
    @JoinColumn(name="page_id")
    private Mask mask;

    @Column(name = "page_name")
    private String pageName;

    @OneToMany(mappedBy = "page",cascade = CascadeType.ALL)
    @JsonManagedReference
    private List<Conversation> conversations;

    @Column(name = "conv_count")
    private Long convCount;

    public Page() {
    }

    public Page(Long pageId, String pageName, Long convCount) {
        this.pageId = pageId;
        this.pageName = pageName;
        this.convCount = convCount;
    }

    public Long getPageId() {
        return pageId;
    }

    public void setPageId(Long pageId) {
        this.pageId = pageId;
    }

    public String getPageName() {
        return pageName;
    }

    public void setPageName(String pageName) {
        this.pageName = pageName;
    }

    public Long getConvCount() {
        return convCount;
    }

    public void setConvCount(Long convCount) {
        this.convCount = convCount;
    }

    public Mask getMask() {
        return mask;
    }

    public void setMask(Mask mask) {
        this.mask = mask;
    }

    public List<Conversation> getConversations() {
        return conversations;
    }

    public void setConversations(List<Conversation> conversations) {
        this.conversations = conversations;
    }
}
