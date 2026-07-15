import React, { useState } from 'react'
import './addModal.css'
import axios from 'axios'
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const AddModal = (props) => {
    const [image, setImage] = useState(null)
    const [loader, setLoader] = useState(false)

    const uploadImage = async (e) => {
        const files = e.target.files;
        const data = new FormData();
        data.append('file', files[0]);
        data.append('upload_preset', "college_dispensary");
        setLoader(true)
        try {
            const response = await axios.post("https://api.cloudinary.com/v1_1/mashhuudanny/image/upload", data);
            setImage(response.data.url)
        } catch (err) { console.log(err) }
        finally { setLoader(false) }
    }

    const handleSubmit = async () => {
        await axios.post('http://localhost:4000/api/gallary/add', { link: image }, { withCredentials: true })
            .then(() => window.location.reload())
            .catch(err => console.log(err))
    }

    return (
        <div className='addModal'>
            <div className='addModal-card'>
                <div>Add Image</div>
                <div className='modal-add-btns'>
                    <label htmlFor='file-upload' className='cancel-modal-btn'>Choose</label>
                    <input id='file-upload' type='file' className='cancel-file' onChange={uploadImage} accept='image/*' />
                    <div className='cancel-modal-btn' onClick={() => props.onClose()}>Cancel</div>
                </div>
                {loader && <Box sx={{ display: 'flex', marginTop: '10px' }}><CircularProgress /></Box>}
                {image && <div style={{ marginTop: 10 }}><img src={image} style={{ width: '100%', borderRadius: 5 }} alt="preview" /></div>}
                {image && <div className='cancel-modal-btn' style={{ marginTop: 10 }} onClick={handleSubmit}>Submit</div>}
            </div>
        </div>
    )
}

export default AddModal
