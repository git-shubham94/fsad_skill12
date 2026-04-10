package com.klu.Skill12Backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.klu.Skill12Backend.entity.StudentEntity;
import com.klu.Skill12Backend.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public StudentEntity add(StudentEntity s) {
        return repo.save(s);
    }

    public List<StudentEntity> getAll() {
        return repo.findAll();
    }

    public StudentEntity update(Long id, StudentEntity s) {
        StudentEntity existing = repo.findById(id).orElseThrow();
        existing.setName(s.getName());
        existing.setEmail(s.getEmail());
        existing.setCourse(s.getCourse());
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}