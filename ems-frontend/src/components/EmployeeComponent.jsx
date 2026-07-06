import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployeeById, updateEmployee } from '../services/EmployeeService';
import { useNavigate , useParams} from 'react-router-dom'; 

const EmployeeComponent = () => {

    const [firstName, setFirstName] = useState(''); 
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    const { id } = useParams(); // Get the employee ID from the URL parameters
    const [errors, setErrors] = useState(() => {
        return {
            firstName: '',
            lastName: '',
            email: ''
        };
    });
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            // Fetch the employee data by ID and populate the form fields
            getEmployeeById(id).then((response) => {
                const employee = response.data;
                setFirstName(employee.firstName);
                setLastName(employee.lastName);
                setEmail(employee.email);
            }).catch((error) => {
                console.log(error);
            })
        }
    }, [id]);

    function saveorUpdateEmployee(e){
        e.preventDefault();
        if(validateForm()) {
            if (id) {
                // Update employee logic here
                // You can call the updateEmployee function from EmployeeService and pass the updated data
                const employee = { firstName, lastName, email };
                console.log(employee);
                updateEmployee(id, employee).then((response) => { 
                    console.log(response.data);
                    navigate('/employees');
                    alert('Employee updated successfully!');
                }).catch((error) => {
                    console.log(error);
                });
            }
    else {      
        const employee = { firstName, lastName, email };
        console.log(employee);
        createEmployee(employee).then((response) => {
            console.log(response.data);
            navigate('/employees');
            alert('Employee added successfully!');
            setFirstName('');
            setLastName('');
            setEmail('');
        }).catch((error) => {
            console.log(error);
        });
    }
}
}

    function validateForm() {
        let isValid = true;
        const newErrors = {... errors};

        if (!firstName.trim()) {
            newErrors.firstName = 'First name is required';
            isValid = false;
        } else {
            newErrors.firstName = '';
        }

        if (!lastName.trim()) {
            newErrors.lastName = 'Last name is required';
            isValid = false;
        } else {
            newErrors.lastName = '';
        }

        if (!email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
            isValid = false;
        } else {
            newErrors.email = '';
        }

        setErrors(newErrors);
        return isValid;
    }

    function pageTitle() {
        if (id) {
            return <h2 className='text-center'>Update Employee</h2>
        }
        return <h2 className='text-center'>Add Employee</h2>
    }

    return (
        <div className='container'>
            <br />  <br />
            <div className='row'>  
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                   {
                    pageTitle()
                   }
                   <div className='card-body'>
            <form>
                <div className='form-group mb-2 text-start'>
                    <label className='form-label'>First Name</label>
                    <input type='text' className={'form-control ' + (errors.firstName ? 'is-invalid' : '')} placeholder='Enter First Name' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                </div>
                <div className='form-group text-start'>
                    <label className='form-label'>Last Name</label>
                    <input type='text' className={'form-control ' + (errors.lastName ? 'is-invalid' : '')} placeholder='Enter Last Name' value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                </div>
                <div className='form-group text-start'>
                    <label className='form-label'>Email</label>
                    <input type='email' className={'form-control ' + (errors.email ? 'is-invalid' : '')} placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                </div>
                <button className='btn btn-success' onClick={saveorUpdateEmployee}>Submit</button>
            </form>
        </div>
        </div>
        </div>
        </div>
    )
}

export default EmployeeComponent