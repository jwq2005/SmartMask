package com.example.pageservice;

import com.example.common.ResponseResult;
import com.example.common.entity.Mask;
import com.example.common.entity.Page;
import com.example.common.repository.ConversationRepository;
import com.example.common.repository.MaskRepository;
import com.example.common.repository.PageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/page")
@CrossOrigin
public class PageController {

    @Autowired
    private PageRepository pageRepository;

    @Autowired
    private MaskRepository maskRepository;

    @Autowired
    private ConversationRepository conversationRepository;

    @GetMapping
    public ResponseResult<Iterable<Page>> getAllPages() {
        Iterable<Page> pages = pageRepository.findAll();
        return ResponseResult.success(pages);
    }

    @PostMapping
    public ResponseResult<Page> savePage(@RequestBody Page page) {
        if (page.getMask() == null || page.getMask().getMaskId() == null) {
            return ResponseResult.error("必须提供 maskId");
        }

        Optional<Mask> optionalMask = maskRepository.findById(page.getMask().getMaskId());
        if (optionalMask.isEmpty()) {
            return ResponseResult.error("Mask 不存在");
        }
        Mask mask = optionalMask.get();

        page.setMask(mask);
        page.setPageId(mask.getMaskId());

        Page savedPage = pageRepository.save(page);
        return ResponseResult.success(savedPage);
    }


    @GetMapping("/{pageId}")
    public ResponseResult<Page> findPageById(@PathVariable("pageId") Long pageId) {
        Optional<Page> optionalPage = pageRepository.findById(pageId);
        if (optionalPage.isEmpty()) {
            return ResponseResult.error("页面不存在");
        }
        return ResponseResult.success(optionalPage.get());
    }

    @DeleteMapping("/{pageId}")
    public ResponseResult<Void> deletePage(@PathVariable("pageId") Long pageId) {
        if (!pageRepository.existsById(pageId)) {
            return ResponseResult.error("页面不存在");
        }
        pageRepository.deleteById(pageId);
        return ResponseResult.success(null);
    }

    @PutMapping("/{pageId}")
    public ResponseResult<Page> updatePageDetails(@PathVariable("pageId") Long pageId) {
        Optional<Page> optionalPage = pageRepository.findById(pageId);
        if (optionalPage.isEmpty()) {
            return ResponseResult.error("页面不存在");
        }

        Page page = optionalPage.get();
        Long count = conversationRepository.countByPage_PageId(pageId);
        page.setConvCount(count);
        Page updatedPage = pageRepository.save(page);

        return ResponseResult.success(updatedPage);
    }
}
