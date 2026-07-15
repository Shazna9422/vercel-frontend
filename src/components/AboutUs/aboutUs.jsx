import React from 'react'
import './aboutus.css'
import Staff from '../Staffs/staff'

const AboutUs = (props) => {
    return (
        <div className='about-us'>
            <p>The medical needs of the Campus population consisting of Students, Staff members  met by the Institute Health Center.  The Institute Health center has facilities for OPD treatment. There is a facility of ambulance 24X7 available for students, faculty and staff. The Ambulance is fully equipped with an oxygen cylinder, first aid kit bag, emergency medicines and other necessary equipment.</p>
            
            <div className='about-staffHeader'>Our Medical Staff</div>
            {props.showLoader && <Staff showLoader={props.showLoader} hideLoader={props.hideLoader} />}
        </div>
    )
}

export default AboutUs
