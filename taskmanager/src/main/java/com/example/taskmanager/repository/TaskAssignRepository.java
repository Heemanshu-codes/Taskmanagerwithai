package com.example.taskmanager.repository;

import com.example.taskmanager.model.TaskAssignModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskAssignRepository extends JpaRepository<TaskAssignModel, Long> {
    List<TaskAssignModel> findByUserId(Long userId);
}