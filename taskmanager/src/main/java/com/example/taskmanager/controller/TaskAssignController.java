package com.example.taskmanager.controller;

import com.example.taskmanager.model.TaskAssignModel;
import com.example.taskmanager.service.TaskAssignService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assign")
@CrossOrigin(origins = "*")
public class TaskAssignController {

    @Autowired
    private TaskAssignService taskAssignService;

    @PostMapping("/task/{taskId}/user/{userId}")
    public TaskAssignModel assignTask(@PathVariable Long taskId, @PathVariable Long userId) {
        return taskAssignService.assignTask(taskId, userId);
    }

    @GetMapping("/user/{userId}")
    public List<TaskAssignModel> getUserTasks(@PathVariable Long userId) {
        return taskAssignService.getTasksByUser(userId);
    }


    @PutMapping("/{assignId}/complete")
    public TaskAssignModel completeTask(@PathVariable Long assignId) {
        return taskAssignService.markCompleted(assignId);
    }
}