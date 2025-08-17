package com.example.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.model.student;
import com.example.backend.repository.studentRepository;
@Service
public class studentservice {
    @Autowired
    private studentRepository repository;
    public student createStudent(student student) {	
		return repository.save(student);
	}
    public List<student> getAllStudent(){
        return repository.findAll();
    }
    public student updateStudent(long id, student data) {
		student stud=getStudentById(id);
    if(stud!=null){
      stud.setFirstName(data.getFirstName());
      stud.setLastName(data.getLastName());
      stud.setEmail(data.getEmail());
      stud.setCourse(data.getCourse());
      stud.setYear(data.getYear());
      stud.setPhone(data.getPhone());
      return repository.save(stud);
    }
		return null;
	}
    public void deleteStudent(student data) {
		repository.delete(data);
	}
  public student getStudentById(Long id){
    return repository.findById(id).orElse(null);
  }


}
