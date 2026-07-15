import React, { useState, useEffect } from 'react'
import './medcineModal.css'
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

const MedicineModal = (props) => {
    const [medicine, setMedicine] = useState({ name: "", quantity: "", usage: "" });

    const handleOnChange = (event, key) => { setMedicine({ ...medicine, [key]: event.target.value }) }

    useEffect(() => {
        if (props.clickedMedicine) { setMedicine({ name: props.clickedMedicine.name, quantity: props.clickedMedicine.quantity, usage: props.clickedMedicine.usage }) }
    }, [])

    const updateValue = async () => {
        props.showLoader();
        await axios.put(`http://localhost:4000/api/medicine/update/${props.clickedMedicine._id}`, medicine, { withCredentials: true })
            .then(() => { toast.success("Updated!"); setTimeout(() => window.location.reload(), 1000) })
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (props.clickedMedicine) { updateValue(); return; }
        if (!medicine.name.trim() || !medicine.quantity || !medicine.usage.trim()) return toast.error("Please enter all fields")
        await axios.post('http://localhost:4000/api/medicine/add', medicine, { withCredentials: true })
            .then(() => { toast.success("Medicine Added!"); setTimeout(() => window.location.reload(), 1000) })
            .catch(err => toast.error(err?.response?.data?.error))
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className='register-form-div' style={{ marginBottom: 20 }}>
                <div className='register-input-box'><input value={medicine.name} onChange={(e) => handleOnChange(e, "name")} className='input-box-register' placeholder='Medicine Name' /></div>
                <div className='register-input-box'><input value={medicine.quantity} onChange={(e) => handleOnChange(e, "quantity")} className='input-box-register' type='number' placeholder='Quantity' /></div>
                <div className='register-input-box'><input value={medicine.usage} onChange={(e) => handleOnChange(e, "usage")} className='input-box-register' placeholder='Usage / Dosage' /></div>
            </div>
            <button type='submit' className='form-btn reg-btn'>{props.clickedMedicine ? "Update" : "Add"}</button>
            <ToastContainer />
        </form>
    )
}

export default MedicineModal
