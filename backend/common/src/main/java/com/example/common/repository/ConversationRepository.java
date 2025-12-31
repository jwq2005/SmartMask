package com.example.common.repository;

import com.example.common.entity.Conversation;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ConversationRepository extends CrudRepository<Conversation, Long> {
    Long countByPage_PageId(Long pageId);

    Long countByMask_MaskId(Long maskId);

}
