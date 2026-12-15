package com.example.taskmanager.model;

import jakarta.persistence.*;

@Entity
@Table(name = "taskassign")
public class TaskAssignModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "task_id", nullable = false)
    private TaskModel task;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private UserModel user;

    private boolean completed = false;

    public TaskAssignModel() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public TaskModel getTask() { return task; }
    public void setTask(TaskModel task) { this.task = task; }

    public UserModel getUser() { return user; }
    public void setUser(UserModel user) { this.user = user; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }
}