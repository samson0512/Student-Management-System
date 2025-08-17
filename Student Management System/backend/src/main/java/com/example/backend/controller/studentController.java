package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.model.student;
import com.example.backend.service.studentservice;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class studentController {
    @Autowired
    private studentservice service;
    @PostMapping("/create/student")
    public ResponseEntity<student> creaStudent(@RequestBody student data){
        return new ResponseEntity<student>(service.createStudent(data),HttpStatus.CREATED);
    }
    @GetMapping("/students")
    public ResponseEntity<List<student>> getAllstudents(){
        return new ResponseEntity<>(service.getAllStudent(),HttpStatus.OK);
    }
    @GetMapping("/student/{id}")
    public ResponseEntity<student> getStudentById(@PathVariable Long id){
        return new ResponseEntity<student>(service.getStudentById(id),HttpStatus.OK);
    }
    
    @PutMapping("/student/{id}")
    public ResponseEntity<student> updateStudent(@PathVariable Long id,@RequestBody student data){
        return new ResponseEntity<student>(service.updateStudent(id, data),HttpStatus.OK);
    }
    @DeleteMapping("/delete/student")
    public ResponseEntity<HttpStatus> deleteStudent(@RequestBody student data){
         service.deleteStudent(data);
         return new ResponseEntity<>(HttpStatus.OK);
    }

}
