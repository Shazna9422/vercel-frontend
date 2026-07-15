import React, { useState, useEffect } from 'react'
import './facilityModal.css'
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

const FacilityModal = (props) => {
    const [inputField, setInputField] = useState({ title: "", description: "" });

    const handleOnChange = (event, key) => { setInputField({ ...inputField, [key]: event.target.value }); }

    useEffect(() => {
        if (props.clickedItem) { setInputField({ title: props.clickedItem.title, description: props.clickedItem.description }); }
    }, [])

    const updateFacility = async () => {
        await axios.put(`http://localhost:4000/api/facility/update/${props.clickedItem._id}`, inputField, { withCredentials: true })
            .then(() => { toast.success("Updated!"); setTimeout(() => window.location.reload(), 1000) })
            .catch(err => toast.error(err?.response?.data?.error))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!inputField.title.trim() || !inputField.description.trim()) return toast.error("Please fill all fields");
        if (props.clickedItem) { updateFacility(); return; }
        await axios.post('http://localhost:4000/api/facility/add', inputField, { withCredentials: true })
            .then(() => { toast.success("Facility Added!"); setTimeout(() => window.location.reload(), 1000) })
            .catch(err => toast.error(err?.response?.data?.error))
    }

    return (
        <div className='facilty-modal'>
            <form className='register-form' onSubmit={handleSubmit}>
                <div className='register-form-div'>
                    <div className='register-input-box'><input value={inputField.title} onChange={(e) => handleOnChange(e, "title")} className='input-box-register' placeholder='Facility Title' /></div>
                    <div className='register-input-box'><input value={inputField.description} onChange={(e) => handleOnChange(e, "description")} className='input-box-register' placeholder='Description' /></div>
                </div>
                <button type='submit' className='form-btn reg-btn'>{props.clickedItem ? "Update" : "Add"}</button>
                <ToastContainer />
            </form>
        </div>
    )
}

export default FacilityModal
