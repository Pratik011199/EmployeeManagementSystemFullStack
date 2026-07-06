package com.pratik.EMS_backend.service;

import com.pratik.EMS_backend.dto.EmployeeDto;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface EmployeeService {

   EmployeeDto createEmployee(EmployeeDto employeeDto);
   EmployeeDto getEmployeeById(Long id);
   EmployeeDto updateEmployee(Long id, EmployeeDto employeeDto);
   void deleteEmployee(Long id);
   List<EmployeeDto> getAllEmployees();
}
