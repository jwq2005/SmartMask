package com.example.maskservice;

import com.example.common.ResponseResult;
import com.example.common.entity.Mask;
import com.example.common.repository.MaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/mask")
@CrossOrigin
public class MaskController {

    @Autowired
    private MaskRepository maskRepository;

    @GetMapping
    public ResponseResult<Iterable<Mask>> getAllMasks() {
        Iterable<Mask> masks = maskRepository.findAll();
        return ResponseResult.success(masks);
    }

    @GetMapping("/{mask_id}")
    public ResponseResult<Mask> getMaskById(@PathVariable("mask_id") Long maskId) {
        Optional<Mask> optionalMask = maskRepository.findById(maskId);
        if (optionalMask.isEmpty()) {
            return ResponseResult.error("Mask 不存在");
        }
        return ResponseResult.success(optionalMask.get());
    }

    @PostMapping
    public ResponseResult<Mask> createMask(@RequestBody Mask mask) {
        if (mask.getMaskName() == null || mask.getMaskName().trim().isEmpty()) {
            return ResponseResult.error("Mask 名称不能为空");
        }
        Mask savedMask = maskRepository.save(mask);
        return ResponseResult.success(savedMask);
    }

    @DeleteMapping("/{mask_id}")
    public ResponseResult<Void> deleteMask(@PathVariable("mask_id") Long maskId) {
        if (!maskRepository.existsById(maskId)) {
            return ResponseResult.error("Mask 不存在");
        }
        maskRepository.deleteById(maskId);
        return ResponseResult.success(null);
    }


    @PutMapping("/{mask_id}")
    public ResponseResult<Mask> updateMask(@PathVariable("mask_id") Long maskId, @RequestBody Mask maskDetails) {
        Optional<Mask> optionalMask = maskRepository.findById(maskId);
        if (optionalMask.isEmpty()) {
            return ResponseResult.error("Mask 不存在");
        }

        Mask mask = optionalMask.get();
        if (maskDetails.getMaskName() != null && !maskDetails.getMaskName().trim().isEmpty()) {
            mask.setMaskName(maskDetails.getMaskName());
        }

        Mask updatedMask = maskRepository.save(mask);
        return ResponseResult.success(updatedMask);
    }
}
