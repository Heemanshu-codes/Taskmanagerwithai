package com.example.taskmanager.service;

import com.example.taskmanager.model.TaskModel;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepo;

    public TaskModel createTask(TaskModel task) {
        return taskRepo.save(task);
    }

    public List<TaskModel> getAllTasks() {
        return taskRepo.findAll();
    }

    // 3. Task delete karne ke liye (Optional - kaam aayega)
    public void deleteTask(Long id) {
        taskRepo.deleteById(id);
    }
}