import React, { useState } from 'react'
import './registerStudent.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import SearchBox from '../../../components/SearchBox/searchBox';
import Modal from '../../../components/Modal/modal';
import Report from './Report/report';
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios'

const RegisterStudent = (props) => {
    const [searchStudent, setSearchStudent] = useState("");
    const [reportModal, setReportModal] = useState(false)
    const [studentDetail, setStudentDetail] = useState({ _id: "", email: "", name: "", roll: "", mobileNo: "", fatherName: "", fatherMobile: "", address: "", previous_health: "", age: "", bloodGroup: "" });

    const handleOnChangeInputField = (event, key) => { setStudentDetail({ ...studentDetail, [key]: event.target.value }) }
    const openCloseModal = () => { setReportModal(prev => !prev) }
    const handleOnChange = (value) => { setSearchStudent(value) }
    const handleSubmit = (e) => { e.preventDefault() }

    const handleSearch = async () => {
        if (searchStudent.trim().length === 0) return toast.error("Please enter correct roll number.");
        props.showLoader();
        await axios.get(`http://localhost:4000/api/auth/get-student-by-roll/${searchStudent}`, { withCredentials: true })
            .then(resp => setStudentDetail(resp.data.student))
            .catch(err => toast.error(err?.response?.data?.error || "Student not found"))
            .finally(() => props.hideLoader())
    }

    const handleUpdateFunc = async () => {
        if (!studentDetail.name.trim() || !studentDetail.email.trim() || !studentDetail.roll.trim() || !studentDetail.mobileNo.trim()) return toast.error("Name, Mobile No and Roll cant be empty");
        props.showLoader();
        const { _id, updatedAt, createdAt, __v, ...student } = { ...studentDetail };
        await axios.put(`http://localhost:4000/api/auth/update-student/${_id}`, student, { withCredentials: true })
            .then(() => toast.success("Student Updated!"))
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    const registerStudent = async () => {
    if (!studentDetail.name.trim() || !studentDetail.email.trim() || !studentDetail.roll.trim())
        return toast.error("Name, Email and Roll cant be empty");
    props.showLoader();
    // password = roll number by default
    const payload = { ...studentDetail, password: studentDetail.roll };
    await axios.post('http://localhost:4000/api/auth/registerStudentBy/staff', payload)
        .then(() => {
            toast.success("Student Registered! Default password is their Roll Number.");
            setStudentDetail({ _id: "", email: "", name: "", roll: "", mobileNo: "", fatherName: "", fatherMobile: "", address: "", previous_health: "", age: "", bloodGroup: "" });
        })
        .catch(err => toast.error(err?.response?.data?.error))
        .finally(() => props.hideLoader())
}

    const fields = [
        { key: "name", placeholder: "Full Name" },
        { key: "email", placeholder: "Email" },
        { key: "fatherName", placeholder: "Father Name" },
        { key: "fatherMobile", placeholder: "Father Mobile" },
        { key: "address", placeholder: "Address" },
        { key: "previous_health", placeholder: "Previous Health Issues" },
        { key: "age", placeholder: "Age" },
        { key: "bloodGroup", placeholder: "Blood Group" },
    ]

    return (
        <div className='register-student'>
            <div className='go-back'><Link to={'/admin/dashboard'}><ArrowBackIcon /> Back To Dashboard</Link></div>
            <SearchBox handleClick={handleSearch} placeholder={"Search By Roll No."} value={searchStudent} onChange={handleOnChange} />
            <div className='register-form-block'>
                <div className='register-form-header'>Register Student</div>
                <form className='register-form' onSubmit={handleSubmit}>
                    <div className='register-form-div'>
                        {fields.map(f => (
                            <div className='register-input-box' key={f.key}>
                                <input value={studentDetail[f.key]} onChange={(e) => handleOnChangeInputField(e, f.key)} className='input-box-register' placeholder={f.placeholder} type='text' />
                            </div>
                        ))}
                        <div className='register-input-box'><input value={studentDetail.roll} onChange={(e) => handleOnChangeInputField(e, "roll")} className='input-box-register' placeholder='Roll No.' type='text' /></div>
                        <div className='register-input-box'><input value={studentDetail.mobileNo} onChange={(e) => handleOnChangeInputField(e, "mobileNo")} className='input-box-register' placeholder='Mobile No.' type='text' /></div>
                    </div>
                    {studentDetail?._id
                        ? <div className='block-divs'>
                            <button type='submit' className='form-btn reg-btn' onClick={handleUpdateFunc}>Update</button>
                            <button type='submit' className='form-btn reg-btn' onClick={openCloseModal}>Report</button>
                        </div>
                        : <button type='submit' className='form-btn reg-btn' onClick={registerStudent}>Register</button>
                    }
                </form>
            </div>
            {reportModal && <Modal header="Report" handleClose={openCloseModal} children={<Report studentDetail={studentDetail} />} />}
            <ToastContainer />
        </div>
    )
}

export default RegisterStudent
