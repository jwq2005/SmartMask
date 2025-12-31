package com.example.common.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.util.Date;


@Entity
@Table(name = "conversations")
public class Conversation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "conv_id")
    private Long convId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "page_id",referencedColumnName = "page_id",nullable = false)
    @JsonBackReference
    private Page page;

    @Column(name = "conv_content")
    private String convContent;

    @Column(name = "visit_time",nullable = false)
    private Date visitTime;

    @ManyToOne
    @JoinColumn(name = "mask_id")
    private Mask mask;

    @Column(name = "answer",columnDefinition = "LONGTEXT")
    private String answer;

    public Conversation() {

    }

    public Conversation(Long convId, User user,  String convContent, Date visitTime, Mask mask,String answer) {
        this.convId = convId;
        this.user = user;
        this.convContent = convContent;
        this.visitTime = visitTime;
        this.mask =mask;
        this.answer=answer;
    }

    public Long getConvId() {
        return convId;
    }

    public void setConvId(Long convId) {
        this.convId = convId;
    }

    public String getConvContent() {
        return convContent;
    }

    public void setConvContent(String convContent) {
        this.convContent = convContent;
    }

    public Date getVisitTime() {
        return visitTime;
    }

    public void setVisitTime(Date visitTime) {
        this.visitTime = visitTime;
    }

    public Page getPage() {
        return page;
    }

    public void setPage(Page page) {
        this.page = page;
    }

    public Mask getMask() {
        return mask;
    }

    public void setMask(Mask mask) {
        this.mask = mask;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }
}
