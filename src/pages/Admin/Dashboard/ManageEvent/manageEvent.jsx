import React, { useState, useEffect } from 'react'
import './manageEvent.css'
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const ManageEvent = (props) => {
    const [title, setTitle] = useState("");
    const [data, setData] = useState([])

    const fetchData = async () => {
        props.showLoader();
        await axios.get('http://localhost:4000/api/notification/get', { withCredentials: true })
            .then(resp => setData(resp.data.notifications))
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    useEffect(() => { fetchData() }, [])

    const handleSubmitEvent = async (e) => {
        e.preventDefault();
        if (title.trim().length === 0) return toast.error("Please Enter Title");
        props.showLoader();
        await axios.post('http://localhost:4000/api/notification/add', { title }, { withCredentials: true })
            .then(resp => { setData([resp.data.notification, ...data]); setTitle("") })
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    const filterOutEvent = (id) => { setData(data.filter(item => item._id !== id)) }

    const handleDeleteEvent = async (id) => {
        props.showLoader();
        await axios.delete(`http://localhost:4000/api/notification/delete/${id}`, { withCredentials: true })
            .then(() => filterOutEvent(id))
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    return (
        <div className='add-staffs-box'>
            <form onSubmit={handleSubmitEvent} className='register-form'>
                <input value={title} onChange={(e) => setTitle(e.target.value)} className='input-box-register mngEventInp' type='text' placeholder='Event / Notification Title' />
                <button type='submit' className='form-btn reg-btn'>Add Event</button>
            </form>
            <div className='list-staffs'>
                {data.map((item) => (
                    <div className='list-staff' key={item._id}>
                        <div>{item.title}</div>
                        <DeleteIcon style={{ cursor: 'pointer', color: 'red' }} onClick={() => handleDeleteEvent(item._id)} />
                    </div>
                ))}
            </div>
            <ToastContainer />
        </div>
    )
}

export default ManageEvent
