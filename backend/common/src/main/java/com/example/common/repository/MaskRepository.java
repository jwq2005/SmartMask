package com.example.common.repository;
import com.example.common.entity.Mask;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface MaskRepository extends CrudRepository<Mask,Long> {

}
