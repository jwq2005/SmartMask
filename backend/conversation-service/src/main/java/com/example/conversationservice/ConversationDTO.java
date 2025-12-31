package com.example.conversationservice;

public class ConversationDTO {
    private Long convId;
    private String convContent;
    private String answer;
    private String visitTime;
    private String userName;
    private String pageName;
    private String maskName;

    public Long getConId() { return convId; }
    public void setConvId(Long convId) { this.convId = convId; }

    public String getConvContent() { return convContent; }
    public void setConvContent(String convContent) { this.convContent = convContent; }

    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }

    public String getVisitTime() { return visitTime; }
    public void setVisitTime(String visitTime) { this.visitTime = visitTime; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public String getPageName() { return pageName; }
    public void setPageName(String pageName) { this.pageName = pageName; }

    public String getMaskName() { return maskName; }
    public void setMaskName(String maskName) { this.maskName = maskName; }
}
