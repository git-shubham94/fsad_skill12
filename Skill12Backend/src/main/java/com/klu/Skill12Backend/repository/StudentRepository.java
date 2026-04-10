package com.klu.Skill12Backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.klu.Skill12Backend.entity.StudentEntity;

public interface StudentRepository extends JpaRepository<StudentEntity, Long> {
}