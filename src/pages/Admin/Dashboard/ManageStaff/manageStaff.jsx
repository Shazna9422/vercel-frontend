import React, { useState, useEffect } from 'react'
import './manageStaff.css'
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const ManageStaff = (props) => {
    const [inputField, setInputField] = useState({ name: "", email: "", password: "", designation: "", mobileNo: "" })
    const [staffs, setStaffs] = useState([])
    const [clickedStaff, setClickedStaff] = useState(null);

    const handleOnChange = (event, key) => { setInputField({ ...inputField, [key]: event.target.value }) }

    const fetchData = async () => {
        props.showLoader()
        await axios.get('http://localhost:4000/api/auth/get-staff', { withCredentials: true })
            .then(resp => setStaffs(resp.data.staffs))
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    useEffect(() => { fetchData() }, [])

    const handleUpdate = async () => {
        await axios.put(`http://localhost:4000/api/auth/update-staff/${clickedStaff?._id}`, inputField, { withCredentials: true })
            .then(() => { window.location.reload() })
            .catch(err => toast.error(err?.response?.data?.error))
    }

    const handleAddStaff = async (e) => {
        e.preventDefault()
        if (clickedStaff) { handleUpdate(); return; }
        if (!inputField.name.trim() || !inputField.email.trim() || !inputField.password.trim() || !inputField.designation.trim() || !inputField.mobileNo.trim())
            return toast.error("Please fill all the details.");
        props.showLoader()
        await axios.post('http://localhost:4000/api/auth/add-staff', inputField, { withCredentials: true })
            .then(() => { window.location.reload() })
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    const handleOnEditBtn = (item) => { setClickedStaff(item); setInputField({ ...inputField, ...item }) }

    const filterOutData = (id) => { setStaffs(staffs.filter(item => item?._id !== id)) }

    const handleDelete = async (id) => {
        props.showLoader()
        await axios.delete(`http://localhost:4000/api/auth/delete-staff/${id}`, { withCredentials: true })
            .then(() => filterOutData(id))
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    return (
        <div className='add-staffs-box'>
            <form className='register-form'>
                <div className='register-form-div'>
                    <div className='register-input-box'><input value={inputField.name} onChange={(e) => handleOnChange(e, "name")} className='input-box-register' type='text' placeholder='Staff Name' /></div>
                    <div className='register-input-box'><input value={inputField.email} onChange={(e) => handleOnChange(e, "email")} className='input-box-register' type='email' placeholder='Email' /></div>
                    <div className='register-input-box'><input value={inputField.password} onChange={(e) => handleOnChange(e, "password")} className='input-box-register' type='password' placeholder='Password' /></div>
                    <div className='register-input-box'><input value={inputField.designation} onChange={(e) => handleOnChange(e, "designation")} className='input-box-register' type='text' placeholder='Designation' /></div>
                    <div className='register-input-box'><input value={inputField.mobileNo} onChange={(e) => handleOnChange(e, "mobileNo")} className='input-box-register' type='text' placeholder='Mobile No.' /></div>
                </div>
                <button type='submit' className='form-btn reg-btn' onClick={handleAddStaff}>{!clickedStaff ? "Add" : "Update"}</button>
            </form>
            <div className='list-staffs'>
                {staffs.map((item, index) => (
                    <div className='list-staff' key={item._id}>
                        <div><div>{item.name}</div><div style={{ fontSize: 14, color: 'gray' }}>{item.designation}</div></div>
                        <div className='list-staff-btns'>
                            <EditIcon style={{ cursor: 'pointer', color: '#255674' }} onClick={() => handleOnEditBtn(item)} />
                            <DeleteIcon style={{ cursor: 'pointer', color: 'red' }} onClick={() => handleDelete(item._id)} />
                        </div>
                    </div>
                ))}
            </div>
            <ToastContainer />
        </div>
    )
}

export default ManageStaff
