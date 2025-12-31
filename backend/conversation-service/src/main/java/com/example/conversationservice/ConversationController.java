package com.example.conversationservice;

import com.example.common.ResponseResult;
import com.example.common.entity.Conversation;
import com.example.common.entity.Mask;
import com.example.common.entity.Page;
import com.example.common.entity.User;
import com.example.common.repository.ConversationRepository;
import com.example.common.repository.MaskRepository;
import com.example.common.repository.PageRepository;
import com.example.common.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/conversation")
@CrossOrigin
public class ConversationController {

    @Autowired
    private ConversationRepository conversationRepository;

    @Autowired
    private PageRepository pageRepository;

    @Autowired
    private MaskRepository maskRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/save")
    public ResponseResult<ConversationDTO> saveConversation(@RequestBody Conversation conversation) {
        try {
            if (conversation.getUser() == null || conversation.getUser().getUserId() == null)
                return ResponseResult.error("用户不能为空");
            if (conversation.getPage() == null || conversation.getPage().getPageId() == null)
                return ResponseResult.error("页面不能为空");
            if (conversation.getMask() == null || conversation.getMask().getMaskId() == null)
                return ResponseResult.error("Mask不能为空");

            Optional<User> userOpt = userRepository.findById(conversation.getUser().getUserId());
            Optional<Page> pageOpt = pageRepository.findById(conversation.getPage().getPageId());
            Optional<Mask> maskOpt = maskRepository.findById(conversation.getMask().getMaskId());

            if (userOpt.isEmpty()) return ResponseResult.error("用户不存在");
            if (pageOpt.isEmpty()) return ResponseResult.error("页面不存在");
            if (maskOpt.isEmpty()) return ResponseResult.error("Mask不存在");

            conversation.setUser(userOpt.get());
            conversation.setPage(pageOpt.get());
            conversation.setMask(maskOpt.get());

            Conversation saved = conversationRepository.save(conversation);

            ConversationDTO dto = new ConversationDTO();
            dto.setConvId(saved.getConvId());
            dto.setConvContent(saved.getConvContent());
            dto.setAnswer(saved.getAnswer());
            dto.setVisitTime(saved.getVisitTime().toString());
            dto.setUserName(saved.getUser().getName());
            dto.setPageName(saved.getPage().getPageName());
            dto.setMaskName(saved.getMask().getMaskName());

            return ResponseResult.success(dto);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseResult.error("保存失败: " + e.getMessage());
        }
    }

}
