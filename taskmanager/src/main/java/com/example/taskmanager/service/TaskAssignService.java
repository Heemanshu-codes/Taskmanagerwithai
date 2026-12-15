package com.example.taskmanager.service;

import com.example.taskmanager.model.TaskAssignModel;
import com.example.taskmanager.model.TaskModel;
import com.example.taskmanager.model.UserModel;
import com.example.taskmanager.repository.TaskAssignRepository;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskAssignService {

    @Autowired
    private TaskAssignRepository taskAssignRepo;

    @Autowired
    private TaskRepository taskRepo;

    @Autowired
    private UserRepository userRepo;

    public TaskAssignModel assignTask(Long taskId, Long userId) {
        TaskModel task = taskRepo.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        UserModel user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TaskAssignModel assign = new TaskAssignModel();
        assign.setTask(task);
        assign.setUser(user);

        return taskAssignRepo.save(assign);
    }

    public List<TaskAssignModel> getTasksByUser(Long userId) {
        return taskAssignRepo.findByUserId(userId);
    }

    public TaskAssignModel markCompleted(Long assignId) {
        TaskAssignModel assign = taskAssignRepo.findById(assignId)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));
        assign.setCompleted(true);
        return taskAssignRepo.save(assign);
    }
}