import React, { useState, useEffect } from 'react'
import './facility.css'
import axios from 'axios';

const Facility = (props) => {
    const [data, setData] = useState([]);

    const fetchData = async () => {
        props.showLoader()
        await axios.get('http://localhost:4000/api/facility/get').then(resp => {
            setData(resp.data.facilities)
        }).catch(err => { console.log(err) }).finally(() => props.hideLoader())
    }

    useEffect(() => { fetchData() }, [])

    return (
        <div className='facility'>
            <div className='facility-header'>List of facilities available at SIT HEALTH CENTRE:</div>
            <div className='facility-lists'>
                {data.map((item, index) => (
                    <div className='facility-list' key={item._id}>
                        <div className='facility-list-header'>{index + 1}. {item.title}</div>
                        <div className='facility-list-value'>{item.description}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Facility
