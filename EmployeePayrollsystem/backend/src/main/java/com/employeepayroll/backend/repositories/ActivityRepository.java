package com.employeepayroll.backend.repositories;

import com.employeepayroll.backend.entities.Activity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityRepository extends MongoRepository<Activity, String> {
    List<Activity> findByUserIdOrderByTimestampDesc(String userId);
    List<Activity> findAllByOrderByTimestampDesc();
}
