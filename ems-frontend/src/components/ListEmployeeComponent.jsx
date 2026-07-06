    import React, {useEffect, useState} from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'  

    
    const ListEmployeeComponent = () => {

        const[employees, setEmployees] = useState([])
        const [allEmployees, setAllEmployees] = useState([])
        const [page, setPage] = useState(0)
        const pageSize = 10

        const navigate = useNavigate();

        useEffect(() => {
            getAllEmployees();
        }, [])

        function getAllEmployees() {
          listEmployees().then((response) => {
            setAllEmployees(response.data);
            setPage(0);
            setEmployees(response.data.slice(0, pageSize));
          }).catch((error) => {
            console.log(error);
          })
        }

        useEffect(() => {
          const start = page * pageSize
          const current = allEmployees.slice(start, start + pageSize)
          setEmployees(current)
        }, [allEmployees, page])

        function addNewEmployee() {
            navigate('/add-employee');
        }

        function updateEmployee(id) {
            navigate(`/edit-employee/${id}`);
        }

        function removeEmployee(id) {
            if (window.confirm('Are you sure you want to delete this employee?')) {
                // Call the deleteEmployee function from EmployeeService
                deleteEmployee(id).then((response) => {
                    // Remove the deleted employee from the state
                    getAllEmployees(); // Refresh the employee list after deletion
                    alert('Employee deleted successfully!');
                }).catch((error) => {
                    console.log(error);
                });
            }
        }

      return (
        <div className='container'>

          <h2 className='text-center'>Employee List</h2>
          <div className='d-flex justify-content-end mb-2'>
            <button className='btn btn-primary' onClick={addNewEmployee}>Add Employee</button>
          </div>
          <table className = 'table table-bordered table-striped'>
            <thead> 
                <tr>
                    <th>Employee Id</th>
                    <th>Employee First Name</th>
                    <th>Employee Last Name</th>
                    <th>Employee EmailId</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.firstName}</td>
                  <td>{employee.lastName}</td>
                  <td>{employee.email}</td> 
                  <td>
                    <button className='btn btn-info' onClick={() => updateEmployee(employee.id)}>Update</button>
                    <button className='btn btn-danger' onClick={() => removeEmployee(employee.id)}
                        style={{ marginLeft: '10px' }}
                        >Delete</button>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className='d-flex justify-content-between align-items-center'>
            <div>Page {Math.min(page+1, Math.max(1, Math.ceil(allEmployees.length / pageSize) || 1))} of {Math.max(1, Math.ceil(allEmployees.length / pageSize) || 1)}</div>
            <div>
              <button className='btn btn-secondary me-2' disabled={page===0} onClick={() => setPage(p => p-1)}>Prev</button>
              {[...Array(Math.ceil(allEmployees.length / pageSize) || 0)].map((_, i) => (
                <button key={i} className={"btn me-1 " + (i===page ? 'btn-primary' : 'btn-light')} onClick={() => setPage(i)}>{i+1}</button>
              ))}
              <button className='btn btn-secondary ms-2' disabled={page+1>=Math.ceil(allEmployees.length / pageSize) || allEmployees.length===0} onClick={() => setPage(p => p+1)}>Next</button>
            </div>
          </div>
        </div>
      )
    }
    
    export default ListEmployeeComponent