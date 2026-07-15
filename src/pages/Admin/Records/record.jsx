import React, { useEffect, useState } from 'react'
import './record.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom'
import SearchBox from '../../../components/SearchBox/searchBox';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import Modal from '../../../components/Modal/modal';
import RecordModal from './RecordModal/recordModal';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import StudentAllFiles from './StudentAllDetails/studentAllFiles';

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const Record = (props) => {
    const [studentRoll, setStudentRoll] = useState("");
    const [listOfYear, setListOfYear] = useState([]);
    const currentYear = new Date().getFullYear();
    const [modal, setModal] = useState(false)
    const [allRecordModal, setAllRecordModal] = useState(false)
    const [data, setData] = useState([]);
    const [selectedHistory, setSelectedHistory] = useState(null)
    const [selectedAllDetails, setSelecetedAllDetaisl] = useState(null)
    const [selectedYear, setSelectedYear] = useState("")
    const [selectedMonth, setSelectedMonth] = useState("")

    const onOffModal = () => { setModal(prev => !prev) }
    const onOffAllRecordModal = () => { if (allRecordModal) { setSelecetedAllDetaisl(null) } setAllRecordModal(prev => !prev) }
    const onChangeField = (value) => { setStudentRoll(value) }

    const fetchData = async () => {
        props.showLoader()
        await axios.get(`http://localhost:4000/api/history/get-by-date?month=${selectedMonth}&year=${selectedYear}`, { withCredentials: true })
            .then(response => setData(response.data.history))
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    useEffect(() => {
        if (selectedMonth === "" || selectedYear === "") return;
        fetchData();
    }, [selectedYear, selectedMonth])

    useEffect(() => {
        let arr = [];
        for (let i = 2025; i <= parseInt(currentYear); i++) { arr.unshift(i.toString()) }
        setListOfYear(arr);
        setSelectedYear(arr[0]);
        setSelectedMonth(MONTHS[new Date().getMonth()]);
    }, [])

    const handleOnOpenModal = (item) => { setModal(prev => !prev); setSelectedHistory(item ? item : null) }

    const handleClick = async () => {
        if (studentRoll.trim().length === 0) return toast.error("Please Enter Correct Roll No.");
        props.showLoader()
        await axios.get(`http://localhost:4000/api/history/get-student-history?roll=${studentRoll}`, { withCredentials: true })
            .then(resp => { setSelecetedAllDetaisl(resp.data.history); setAllRecordModal(true) })
            .catch(err => toast.error(err?.response?.data?.error))
            .finally(() => props.hideLoader())
    }

    return (
        <div className='records'>
            <div className='go-back'><Link to={'/admin/dashboard'}><ArrowBackIcon /> Back To Dashboard</Link></div>
            <SearchBox handleClick={handleClick} value={studentRoll} onChange={onChangeField} placeholder="Search By Roll No." />
            <div className='record-date-block'>
                Select year
                <div className='record-date-year'>
                    {listOfYear.map((year) => (
                        <div className={`record-year ${selectedYear === year ? 'active-stats' : ''}`} key={year} onClick={() => setSelectedYear(year)}>{year}</div>
                    ))}
                </div>
                Select Month
                <div className='record-date-year'>
                    {MONTHS.map((month) => (
                        <div className={`record-year ${selectedMonth === month ? 'active-stats' : ''}`} key={month} onClick={() => setSelectedMonth(month)}>{month}</div>
                    ))}
                </div>
            </div>
            <div className='manageMedicine-card'>
                <div className='report-form-rows'>
                    <div className='report-form-header'>
                        <div className='col-2-mng'>View</div>
                        <div className='col-2-mng'>Student Name</div>
                        <div className='col-2-mng'>Roll No.</div>
                        <div className='col-3-mng'>Date</div>
                    </div>
                    <div className='report-form-row-block'>
                        {data.map((item, index) => (
                            <div className='report-form-row' key={index}>
                                <div className='col-2-mng'><RemoveRedEyeIcon style={{ cursor: 'pointer', color: '#255674' }} onClick={() => handleOnOpenModal(item)} /></div>
                                <div className='col-2-mng'>{item.student?.name}</div>
                                <div className='col-2-mng'>{item.roll}</div>
                                <div className='col-3-mng'>{item.createdAt?.slice(0, 10).split("-").reverse().join("-")}</div>
                            </div>
                        ))}
                        {data.length === 0 && <div className='report-form-row'><div>No records yet</div></div>}
                    </div>
                </div>
            </div>
            <ToastContainer />
            {modal && <Modal header="Records" handleClose={onOffModal} children={<RecordModal selectedHistory={selectedHistory} />} />}
            {allRecordModal && selectedAllDetails && <Modal header="All Records" handleClose={onOffAllRecordModal} children={<StudentAllFiles studnetAllDetails={selectedAllDetails} />} />}
        </div>
    )
}

export default Record
