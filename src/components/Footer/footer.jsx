import React from 'react'
import './footer.css'
import PhoneIcon from '@mui/icons-material/Phone';
import LanguageIcon from '@mui/icons-material/Language';
import CloudIcon from '@mui/icons-material/Cloud';
const Footer = () => {

    const todayDate = new Date()
    return (
        <div className='footer'>
            <div className='foooter-left'>
                <img className='footer-logo' src='https://upload.wikimedia.org/wikipedia/commons/7/76/SLTC_Campus_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original.png' />
                <div className='footer-text-white'>SLTC RESEARCH UNIVERSITY</div>
                <div className='footer-text-white'>PADUKKA,SRILANKA.</div>
            </div>

            <div className='foooter-center'>
                            <div className='important-link'>Important Links</div>
                            
                            
                            <a href='https://sltc.ac.lk/contact/' target='_blank'>Contact Us</a>
                            <a href='https://sltc.ac.lk/' target='_blank'>College Official Website</a>
            
                        </div>
            
                        <div className='footer-right'>
                            <div className='footer-right-name'><CloudIcon/>SLTC PADUKKA</div>
                            <div className='today-date-footer'>{todayDate.toDateString()}</div>
                        </div>
                    </div>
                )
            }
            
            export default Footer