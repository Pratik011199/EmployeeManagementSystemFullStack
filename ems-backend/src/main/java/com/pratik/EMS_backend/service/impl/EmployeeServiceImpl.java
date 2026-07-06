package com.pratik.EMS_backend.service.impl;

import com.pratik.EMS_backend.dto.EmployeeDto;
import com.pratik.EMS_backend.entity.Employee;
import com.pratik.EMS_backend.mapper.EmployeeMapper;
import com.pratik.EMS_backend.repository.EmployeeRepository;
import com.pratik.EMS_backend.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id).orElse(null);
        return employee != null ? EmployeeMapper.mapToEmployeeDto(employee) : null;
    }

    @Override
    public EmployeeDto updateEmployee(Long id, EmployeeDto employeeDto) {
        Employee existingEmployee = employeeRepository.findById(id).orElse(null);
        if (existingEmployee != null) {
            Employee updatedEmployee = EmployeeMapper.mapToEmployee(employeeDto);
            updatedEmployee.setId(id);
            Employee savedEmployee = employeeRepository.save(updatedEmployee);
            return EmployeeMapper.mapToEmployeeDto(savedEmployee);
        }
        return null;
    }

    @Override
    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(EmployeeMapper::mapToEmployeeDto)
                .toList();
    }
}
