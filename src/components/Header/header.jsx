import React, { useState, useEffect } from 'react'
import './header.css'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

const Header = (props) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [eventpopup, setEventpopup] = useState(false);
    const [helpline, setHelpline] = useState(false);
    const [events, setEvenets] = useState([]);

    const handleOpenPopup = (popup) => {
        if (popup === "event") { setEventpopup(true); } else { setHelpline(true) }
    }
    const handleClosePopup = (popup) => {
        if (popup === "event") { setEventpopup(false); } else { setHelpline(false) }
    }

    const fetchEvents = async () => {
        await axios.get('http://localhost:4000/api/notification/get').then(resp => {
            setEvenets(resp.data.notifications)
        }).catch(err => { console.log(err) })
    }

    useEffect(() => {
        if (eventpopup) { fetchEvents() }
    }, [eventpopup])

    const handleLogin = () => { navigate('/login') }

    const handleLogout = async () => {
        props.showLoader();
        // Clear local state immediately — no authentication required for logout
        localStorage.removeItem("isLogin");
        localStorage.removeItem("userInfo");
        props.handleLogin(null);
        // Call backend to clear the cookie (best-effort, no auth needed)
        await axios.post('http://localhost:4000/api/auth/logout', {}, { withCredentials: true })
            .catch(() => { /* ignore errors */ })
            .finally(() => { props.hideLoader() });
        navigate('/');
    }

    return (
        <div className='header'>
            <div className='header-college-details'>
                <div className='header-college-details-left'>
                    <img className='header-college-details-left-logo' src='https://upload.wikimedia.org/wikipedia/commons/7/76/SLTC_Campus_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original.png' alt='colegeLogo' />
                    <div>
                        <div className='header-college-details-name'>SLTC RESEARCH UNIVERSITY </div>
                        <div className='header-college-details-place'>PADUKKA </div>
                    </div>
                </div>

                <div className='header-college-details-right'>
                    
                    
                </div>
            </div>


            <div className='navbar'>
                <Link to={'/'} className={`navbar-links ${location.pathname === "/" ? 'active-link' : null}`}>Home</Link>
                <div onClick={props.isLogin ? handleLogout : handleLogin} className={`navbar-links ${location.pathname === "/login" ? 'active-link' : null}`}>
                    {props.isLogin ? "Logout" : "Login"}
                </div>
                <Link to={'/stock'} className={`navbar-links ${location.pathname === "/stock" ? 'active-link' : null}`}>Stock View</Link>

                <div className='navbar-links event-link' onMouseEnter={() => handleOpenPopup("event")} onMouseLeave={() => handleClosePopup("event")}>
                    <div className='navbar-link-opt'>New Events <ArrowDropDownIcon /></div>
                    {eventpopup && (
                        <div className='navbar-dropdown-popup'>
                            {events.length === 0 && <div className='popup-notification'>No events yet</div>}
                            {events.map((item, index) => (
                                <div className='popup-notification' key={index}>{item.title}</div>
                            ))}
                        </div>
                    )}
                </div>

                <div className='navbar-links event-link' onMouseEnter={() => handleOpenPopup("helpline")} onMouseLeave={() => handleClosePopup("helpline")}>
                    <div className='navbar-link-opt'>Helpline <ArrowDropDownIcon /></div>
                    {helpline && (
                        <div className='navbar-dropdown-popup helpline-pop'>
                            
                            <div className='popup-notification'>Ambulance: 1990</div>
                            <div className='popup-notification'>Dispensary: +94#########</div>
                        </div>
                    )}
                </div>
            </div>

            {location.pathname === "/" && (
                <div className='header-banner'>
                    <img src={"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUTExMWFhUXFRUYFhcYGBgXGRoYFhcWFxgVGBgYHSghGBolHRgYITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGy4lHyUtLS0tLi0tLS0tLS0tLS0tLS0tLS8tLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAKMBNgMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAADAAECBAUGB//EAEUQAAEDAgMECAQEBAQFAwUAAAEAAhEDIQQSMQVBUWEGEyJxgZGh8DKxwdEUI0JSB3Lh8TNigtIVQ5KislOToxYkg7PC/8QAGgEAAwEBAQEAAAAAAAAAAAAAAAECAwQFBv/EAC8RAAICAQMCBAQHAAMAAAAAAAABAhEDEiExBEEFEyJRMmGR4RRCUnGBobEV0fD/2gAMAwEAAhEDEQA/AMOEoTwlC+sPiLGSUoShAWRSUoTwihWQShThKEUFkIShThSDUUFg4ShFhKEC1AsqfKiBqkDCA1AgxP1aIXKMIFbIloTQpwnAQFg8qcMRRA5pGqd1u5AWQNLjZRhSKSAsjCSlCUJhZGEoUoTwgLIQlCnCUICyEJQpwllQFkITwpQnAQKyEJwFMBPCBWQhPCmGp8qBWQhKFOE+VAWDhJEhJArK0JQpwlCDSyMJQpwlCBWQhPClCcBAWQhFZhnHQHyUmGEZuIjeUnYtQzMJxBn0UH4Z3BWPx7uSE7GP4x3JeoNvmRODIu6Gjn9tUNxaNJPfb0UXEnVNCdAM5yaFKE8JhZCE8KUJ4QKyMJQpQnhAWQhKFOEoQFkIShThPCBWDhPCnCUICyEJw1TypZUBYzqSjlRqdRw0P1HkrbK7CO2y/EWSbaBfNmdCWVabcGx3wu8/qiDYrzoQp8yK5LWOcuFf7GTlSyrUfsWsP0z3EID9n1Bqx3lPyTU4vuKUJrlP6FTKlCtMwrjNojWbJg2DcKrRm7RXhLKr34Zh+F47jLT9kzsC4bvqPMJakFSKeVKFa/CO9/1SGEdw8iCjUhVL2K0JlZOHcNWlJO0LcoQlCmAtLDbErPbnADW7i4xPhqpnOMFcnR0Y8c8jqCsy4ShbFTo9WAkZXdzv90KjiMFUZ8bHN7xbz0UwzY5/DJDyYMuPeUWv4K7RxRG0J+HyJ+qjlUgVozHURdRPBN1ZRmvIUnVidUbi1FUtSyopTQmFg4ShEhLKgNQPKnhEypQgNRCE8KcJ8qBWDypZUTKnyoFqB5UoRMqWVAWSfhSGh0gg+fiELKpPeGiSYHNB/Fl1qbM3+Y2H9Vhk6iGL4mdOHpcud+iO3v2CQgVcWxtpk8G3P9EfEUarqOQlrh1mchoyuMNLcodOl5g6neFlfjqTLCJOgaJPlqDyK87L4jKW0FR7ODwiEd8rv5di4MRVOjQwc7uP2VwMkSP7LI62s/4WBg4v1/6R9VZwLjRd1jqhcRxgNjhlWGHq5wncndnV1PQY8uPTFU1wX20lY/Au3fb5rpNl4ihXpipTBi4MDQiJE+I8wiVmMH6Se8L0V1d8I8j/AIxx+KRiYUllntEcbfRX24yk3Sb8CoYg0HfECD/MB9VWfgcP/wCsxve9qTnjlvJ0OOLPDbGr/wB/xF7/AIuwan0SG2KXPyKwMcaDD2azHeI+6iArhixS4Zjl6vqcbqSr+DdftOm7n6fNCOIp/s9J+ioU6xNiJ8LqdQO3SPRV5SWxD6qclfP8F/Lhnaw3xhM7ZTf0VgORKzxh3HU/Mp/wo3lGmuJE+bq+LGv8LdXZVYXnMORKz6lF4N2nylX2Ny7ypuxFk1KS+YTxY5b7r+zJIPD0SR6refqEy2TOCSplPDtGYWm+ny9V134mTpumec6d0x3yVzFfAVGXItxFx6K9gqxc3KTFwJ4Eadw+q4Ovx+ZFSj2Pf8JzeVN45qrNI4kiWzcG3CNdPDXmiDE9ncAS21xY2k24zaN6q1HX7Js4HMSdCJcPHT0VZr3BjhltMzx3gTpqPReMj6Nlmvs+i8ONmkb2iJNhBabanksjFbOey9nN/cN38w1atB1XsAh3xPFo4AxAAudNOCNh8WBHaE87SOIO4rsw9Zkx97R5vU+G4c3Cp+6/6OeypZVuYjAMqH8sQ70PGRujj481j1KRaSCIIXr4OphmW3PsfN9V0eXp36uOz7Aw1KFKE8LoOSweVKESEsqAsgAnhSypwEBZENROoM2vzRsPhnOkgdkfE4kNa3+ZxsFUr46lTMGo1x/ygunmLac1jPPCDpyR0YumzZVcYtotfgH7gT3Ig2VWichWcekTWmGuLjuDR9SbJq+16zxBqFo3gG/ifsuXJ1yjw0z0cHhTm/WmvoFxEMBLiLECJBMumABqdCqwqPf8IDRxNz5BZrsZTu1rS878tzPN27zQia4El2Ru/L2nf6jEDvAPPiuHL1uWey2PTweF4MW7Wp/M2XMoUxnqvEj95Ho3RKvjH1R+RQdH73/ls8Ae04dwWTS2hhqRkNL6m8/G8H+Y6eiJV2zianwNFNv7ndokcRo31K4z0fkgz8E7XEVjl3tYcjPE6nzVTEY3DNIGHbJsHNYCQeBzHRwnW86Gd1lvRatUM1czzMS8w2SCZAOmmmVdTsbodSbVpZ3T+cyQ1oAgEmJdJgwBaNVeiVCtHn52lVdNwyLEQS75WQKj9+RzzxeYHkD9Qu82LsalnrZmBzhXyguv2coAkHXetvCYam3J2GjsM0A/Y+Ztv+iqMNrJct6PLc+Ke0NuGNkhos0Zok245RrwRHbOxAaXlhgC9joO/uPkvSBgHPqVIaJDaZk8OrqQLc2FR2vsmqKNXMLZXzBn/wBWT6OKtJLli3POf+H1YBIA7yFBjIMPJ5Zbzx5rtMfs7KKej2PYHNIOk6tnle3NYWLwBIdlItBaQLg31Hp5rPUVpK1K3w0wObj/AHK3tl4oObByuc3WOB0+y5Wk6bFhcRY5nQARrb+i0dk7SFKo0ktygw5jASSDqJH23LXDl8ueo5ur6dZ8Tj37fudaMe8aNaPBTOIqu1E+C3KHVksLWtyu3xJMXmTugjRVnucQ0ZjBqazFg2ZtyMrpl10PyxOCHhWV/Hk+iM9pqR8GmtkKrndqCrlVxIcZjrC0m57LQM7j3S0+SC+s65ktlrYvOVkSTG8xaN881C6938JpLwlNVrf0BMBG5I0idyOMSRMgQOO4NEGRvcTw5+FltUn35hdWLqVk45OLN0DxfE7RSZhv8oSWi15G4JK/MkQsEK+xzTKzho4+asUcc8ESZHCB9kzsOo9QV0tRkqZ50ZZcck1exuNaHtMFrQb5joQIkz3CP7qniaUGdxEW0ETJA4QLefAKpSpOIy7te7ifJFp4Q6unI2M4AE8AyLySTHCPJeF1WBY5bM+u6Hqn1GO2qYGpJLGTOUO0BFgTBMCItad/FMw5jDSSBeb2AO/gLk+ei224EV/zGuyvZOemdJgwGm3Hfw3QucZh3GoKIaRlJaYIBMaz9J58VzJnY0XnYncwncRuMzYDly5bkeplqCHGD+k/FrqD9kLH7PIyBrg0MFRszc5Kr2yRM6FUagdTI/VI5xrYX8PYThm0yuL3M8uKOSLhNWmPVpFpIOoUMqtGoHDtkAjebW38tfUlBq1qTYl7b6XmZ4Rqvfw9VCcFKTpnyPU+G5ceVxgm12BwpNpE6BAq7Ww7DBdJ38u+dEKt0rw7ActN5I0mzTztePKeIRPrMce48XheeXKo0m4N/wC2wuSYAA4kmwHeqOL2xh6Nh+c/lIpjx+J/hlHMrA2ht6vXY7MB1Q7WWMrRlm7YMzc8Sd5MBUqtBjHjMC7NTY8C8S4uG/u3rz8vXTntHZHr9P4RixvVP1P58fctbS23VxBEkkNNmt7LGzyHZb4AnmqrKDASajuFgbGROup1QK9T8y5DBkGn82k6D1Uq+JyEZW5jkZ2jGmRvHTeVxWeskkF6yah6sZRlGsgWOuXf6Hmk7EMaYrOLuA/T/wBI18Vm1qxMOnWxy/zRE8Li6ns6ianWQLhjTx+K9+aQy+/apiKbA0cTYeA+8KNM9YWh73PksEN7Le3ceyCgYbAk3JFheO3/AMqDcdkEOmczhvXQbGwlMmmAwuOfCsLjLgCWnLUy0yG5csuP5rt3FAy9gNj0BXqNygEhpYzQmWgkt3zBGkLpqOAY1whjRYTaXW0kXcVsVti0mNxVQZ3PADWE9mm0soMg5CRmuJgzoFhYfE1BTbLh/g3IAaCeuyk5RABgc9FridrZfyRNJPc2nMJM5dCCcxDdQQLXJ+LgESmIqAuqCQ5rsrBrccZdod0LPe1xDzcjqqZkyBpTJG4bzxVzBMqGMrCRlpmQLEwwm4AHqra92JP2RnU6AGJxTGueO21wc52UNJbfM140McJ5qxRzNINRhcwEDPROcQM7ZLT2o3yJVrEdH61WtjT1TgHsaGSQwEljwYPaDrkb4vcrQwWzsRSota6mXFoOjmknUjU27w4arJSpKmW4u90U9k4ilUrvLXtcOqw8wYjs4hpkbt2vHmtLaLSaNYEA/lvNt+Ztby38VibcaDRDg2arcNTySC14Ie0ENPZdoSLSlsx9c5mse2qC0NLXktIJ62weAQR8Vy0TxsouyqovYTZrK2Gok2mhRMjiWbxvO7iuN2jsw0qtRkmWBsbpBLzI5H6Fdf0f2ixtLD03ksd1VKA7s5xDO039LpAOknuT7VwQrF5gB+Vhab/ucMp5fdOhNnj+3cNlfnyiCBmnTd2o8Y/sgUapIgOdHBjIHm6Quq2rhvzMjhMsf3EAs89/kuNqtNN5Y68aZnuuDcQBrEx/dAjv+im0z1JY4XpOBbmcCcjpnQ8QB/qC1qmLDaDSCM2Z8Cx3bzyjyIXm2Brlhlo4g5aZbIPEuN11FHEda7Ix05Wlrd9xJziNxJPm1ZsuJqYjEtFNrA65EG1w3MSAJF3ZvQHirNQNc/ICOyA97geyIALp3QxrY13DgFgU3yT1faDbcbCQRzMBt5jtciSSlc5ASS43y6uJvFgTHsxuY2akGZIIuQBvMXJ84Pf331MIC1oBju3DkFPD4N1nPb2sjWwAYaGjQfdWOqPAruwY9O8jzepy6/TECTyCSP1SS6NSOPRIyHYeNUmUhNwY5LSqtG9Z+1MW2izNBJ3bxPApyzpRtj/B+qkX/wAOxrQ9j2xmaSDGcToCDY6I9LaVF7Caz3tqZgAWOiWzrGh1jSVwNXbDnEk+7IJ2u7d3XaDM7p96rxsmac//AG56+LFHHx9jr67g0w2qSHTmJJkCP0gmzsxmeAi8kouxnONXSTlccx7ZsJEzJNj6rlaVUuntNNjAuTPfAsdFr4ZkXYSQGkEG0EtcN2sgc1i46+Wa63FphttVDIY0RZwta7qtQ23QZVLE7TFMmnRY4vDXZqgBm7Z/KJEZhI7Z4QBvW7jq9NrNxEkczDu0Bz1WLinMhpJYLntG4BdcTO4ewuh4IJ2nZjHJJ8o5rBYL8S59MveHtA7LyHCXSQczILjaTItzVerh6TaTajqhe5zSS0NLyNbPeT+WOQutbYuNDcfUDbCq7D6HKCOqndqL/DpfksDYmQwCWgmoRcyTJAgN9Jt4p8WXyUnUajqbqjRla1pIzQ3d+kAa+5Uq1Fgou7Li4sJzOsNJloOveJ709IzhwMkxSu4nQZRo3QTe9ja6ubR2e78K+q+sXOazssyw3QX4aE7t2qLHRn7QrjK4CpmOU2bYDxGvipbXr2w5ENzYWnoLiH1hbgt3avR3Dm1NzqYlw7ZmbwIbqPFVMbsfMKIaQerospyd+V73F1j2fj9FHmwTqxM5prSS2Ly3U34H6rRq4Jxu6wDaTSefVtt7CsnDCm8Ne2ARYdrUaC1ybKO0GloeerdkbkzEnKR2GgNg79OarUOgNGlTaQ0hz4bVdFh2mAPi4Nobw3rtdh4DD1KFUtota8Ydk5jmE5nE5Qd1m8NNFg9BdhnG4rqi51EdXVfJaHEhzW0wAJEazPIjfK9t2N0Jw1Cnk7b5Y1ji5xGYNESQ2L6+aTZSR41s4U4BfcgU4LriTQM66fXxXSbBwFZ73OpU6hBr4RwcGODcnVNzGTECQfReq4DYGFo/4VCm02uGibCAS43JiyLi9q4el/iVqbORe0HymVfmUHl+5m4nZVV7azRlb1hsSSbGm1pmAOB4rL2b0FygdbXzdjLDGZP1ufIcSTvGvBaVbprgm2FUvPBrXH1IA9VVd01YRNOi8/zEN+UrNTaWzLcU+Tew+yqLNGDSJNzHerbKYAAAAAEAC1hoFwuJ6ZYj9LKbe/M4/MD0WTi+kuLcL1iP5Q1vqBPqpcikj1JVXPBJgg8YMrxrHYurVo1A+o95LHjtOc7Vp4lEwji0MLHFpgRlMHTklroGrPWsZg6dVrmVGBzXCCDvEgxIvqAfBYmG6JUqVdtai97IJOQ9pt8+k3F38dwiNVyNHpRi6elXOODwHeuvqtHD/wARC17WVaE5muOZjv25Qey7+bjuVRyJkOLNN+yqjW0qb6QqMZRDHFsOBIItldB0Gt9Vn4ZpptaadQtd1UuY+XNJY8wMru00fylo5LcwfTDB1P8AmZDweC3109VpOp0a7f0VGneId6haKSZDTPN9sYV2frBTDTlex2XtNe4mm8ugiR2SLkbzdcjt7AZ2vqNEOD5blJg9logEGYMcTuK9lxHR4a0nlpzF0O7YMta3jOjBvXH9JdlljqYeABHbcze0NYJ0kkZXWIMSqFR48zFE6hn+oOcf+4xK6vZWP62gKLZFZsAQJFVpcbZQYztBjmPFc7t7A5KstNiALGR2RB+SngsDXLW1GMPFrmkNJgxLbgkyNynke6PTdl7Gr9nOQxsdpoN3WAyvAEAWNg7fyW3gMAyiIpiOZMnxKp9HcTiHUgMTTLagjtS05wRId2TY8QtXOF144RStHHklOTpiIShPnSzLWzLSPJSTZ0kDplV4WBt3EB8UmFxvLst91h3q7X2hlbP0n0kLMo7YLIyh8T8Lar2jtG/ZuDE6lc/Uya9COvDBP1HO4nDva6AHZhM2cHNLe7ly3o2A2TVquBy5WgwXOc2O8hx7S1tvYsVGZ20mtcIkzLiADaCBx47lWweJ/IY0ZSSXuOucuBtfjAibwI01XlZpSgtjpUbYYbGY2zaoa7KScwM8tDEayJ4QiUKD2ua2Wvc7rYqMcS34DDDa3HU68lhv2g9sl73U5O6XMLpIvOumqv7FxwqOyvMdh5DnSbmm6TO7ed+upWUHPUr3G0q2NDb1UMcAJMTE6XqVPC0ctywcXjWPtlDue8a6ReFodIXk1hRADj+Y5oDgLmrV0dO+NFV6J7Aq419RgfSpCmS57na9u0DLYnvhdTgnKzNDdHsIXY0uAtTbhTmOnaw7Ibuub+WizujGDY6nnLhmz6dppsSB2m8yPJd10e2dhqeIxtOpXBfTOFbSiB1hp4VmVwF7Eu4+K5Xovi8IcFRpkO/FDEEhwbLSwuaMrjPAyIGo5ra9grf6kMJhw7Zz3MpTloDth7vhDe0S0AtsDut80VtLFik19bOKbqYDRUHZdZsQ0t032WFsHar6NB9FoJZiKJpvE6Oewta8Ad8eS6LbnSB1Z9Nr4llNlMZWmwbYm/3uss06VLlgzNbiHkkEiZ7UxG6ADutwSp1AP124R48VVr1o7N7xmGptzHcPNUg+bsI+VgYmPBcyjaIN5mMNm6WPaaRMbyDe1vRVcNRpjEGrVaXsZkysJHaMABxPBUnVXNFjqRPj3SrmFzVOwSdQTFpjdJ8D4K8TcduxUXudBR6QOp7Q66lTY1xwz2wZcLVGGbRe66FvSTaFS5q5Rwa1o9Yn1XO4HZP/AN1h2m5dgnucdZPWUgSu9wWy2gBdBqjG6qvVPbqVHfzOcR5ErH2jsuMSRxo0f/2V13tPCAIWG2UKuKqf5aGH9amJRQzhNrPbhnMaabnlzHvtAEMibnv4La6K4n8RTf8Al5MpAEnMTIJ4CNFe6X7HBxNEO0/DYqIJGjQdy0+iOx2tDsojtNn/ANth/wD6KenYnVvRxvSeq+m7KDlPVufpwIEX8Vz7n1C6DUJ/NDbEDslk/pHFejdM9ntdixYR+AxPmHNSxGx29ZYf8+mf/gcnoJcnZi/8Cc2k4kbqn/aXBcvtarVp5A2YdSY5oAkyQIiL6le1Y/Cg0nAftq+pcvJOl9PJSoPaBLsJhSTMS1ozkDyMncO+FDhsU2Z+xC+rMi4M6OMBwDtdBckc4sdAn2wepfTe8GMtUW/0OOv8q1P4fUn1arRlLmMzgkkdloADCACAWkRYyZvFlrfxI2W2KG6TXH/wucP/ABRHGhOVI5WpVHoD4ESquHeadd5a4tcabCCDldrU0Iur/SGgWVqbREdTRN+bApbf2KHPpc8JQf4udUP0QsbKc1RV2R/EHaDXf4vWMkwKjQ462vZ2nNdBS/iMKsddhg0gCH03iTYkNLHXyyWugOG5Df0PotFesA6WEwGl37GmIGsyuG2jhcrnAse03LGuJnU3v5k6DzTdonY9N2HjtkV2uZXYwOc4k9Y0NaJmAxwPYgGJkTC3cVg6FHDsGHeDSaWsaA4PAAB/ULnxJXiNBjg8wS1wEB/ZJtIIvM35Su4w2CczZLKxquc81XA2aMoFSo2AWgT8M3n4omAANun9WRL5mWeWnG5fI6H8Sl+IXFNx1SLPfOtza2qJT2tVGrp7xHyXseR8zyl1a7pnYdeU/wCIPJcm3pBxj0TVOkzQYi/MQFDxNGsc8ZcHXDEHkmXFDpSZ+EeRSS8stZEQoYymSO02TNxYRpvOsyjOrUgfjaRY/F8z9l0zHUQIIpnvAOm+8oGIo4d2uUcMoAjjoF4akkuUelrXc56rTa/sEybQL2+9gk/ZwhzQ18AkjsOA7hOgI+W5aFLZeFbvc7tF0kiQTwMWCx8Vsyrnlr2lk2l3ajibAE6LnnmT9LoWqPZlUYOvLminmEtjNcQ6zrzaA0+nFH2fgSwgPEAdZcxcOpPYBPHtKLtgVHSc4kn9+7yKBitiYhtMilD3FwGUPExFzLgAN29QskezQay1tyhSqV87KtOwdq4A9qrVfxtZ48lTweEbnk1qcZwSA8GAIjdrZUf/AKYxs3pgDialL/cnHRPFb2s5/mMj5+4WvmL9aM1M6fZtbDNrvqPxA1wuQhxJIpUaTH5u9zDrrZWuihwNDDUmvrURWHaeepbU7W4Z3cImeY0i/IDofitYYP8A8jT6hEHRLEx+j/rHqn50f1Ietmzjtn4RtQvp48VG5uzTNFjMomQMwvAtodyy8QxkECrTkkk9ry+/JBHRHEcWeL2njbVGPRGraHU5gTcADW2hnconkhJ7yQtRUGFecxbUo3BuH8hHciYTBmCA6ieNwTcmb8EV/RKvAIqUp39o/wC1M3opiARFSj35nf7UtcH+YVoJgcExpmvVa1sXDDmJgiwtH7r9yuYGrg6VSo/ruzH5QAJAsCS4kcTunVVx0WqEXq0s3e6PPKnp9FXz2qtM+L+f+XuQssF+YepHRu2/h6eJp16bwQzDOogPBvmex0mN0M9VpYf+IFEfECXXBy/D4ZjK5DEdGyRapTzTrLvGeydTdCb0VfM9bT3X7R33tHkn50bvUPzPmds7+I2HH6H+ip1/4itDqj6OZhqMpNmxIFN1Q2HPrP8At5rlx0UeD/jMPG7vsdyPiei4/TUYBvBJ146d9uaHng9tRWtVyjbwn8Sy0zWojEOEhrnhoc1rhDmggGQd66Po7/E2jUrU6P4Y0+te1ktIs4w1pIgW0vwXnw6L7utbvvfiIERaBPerWz9hClWFUvBgyAHEQ60ODo3X8xwQs8FsmEZR2uSPeXVaRfkJYamWcsjNl4xrCMGjgvGWPcawqF7oy5Sc5z7zZxGmllYOKfvqVP8A3j/sT/FQN08Lv1/0en7Vo1XUHiiWh8Oyl2mtwe/TxXgjauMxRFAtcG2c1hdLQ2m10ACfhF4EABdFtTEvqvc+XjMXns1iGguM6ZNJOkqtjIc5rsgMMykZi2/GQLo87HJ2RKWLb1fub/8ACXY1SmDWeBkfSp5TcEEspvyniAHxfQtK6/bLaTq2FDywjPVs7KRei/cV5JXwxmG0aJbuzPq+oBAVqlgacg9VTBAIs5xF+MzPp9qfVRigbw/q/r7nSdL6mFbiWgvpA5acCWiBJEcgtBzsNUc+KtDMMFhxTc4scA4OxEgAugnS3cuIqFzfhosIv+yBJ/aRJtvzJ3YemXZoLSYmMsCN3w8ypXVr2Jc8K5ZtdCNrddQxLsRiqbW1JDW1coMkRmIzAkQACAd2q4vb9DD06ppUahcGDt1CRleZzh0tmwkjw4raw2Dp025WggSf1nv3INbZ1Iggt7puRzul+KXZGXn417mDh8QHEmqeABaJzQ6Ad0mAbm663bGMz7Lo0aYHaxFYOl3wRUq1m6WIIPqsyjsWkDInzNu7gtOhUaxoa0NA7t43m1zzR+LUfhRLzwOOq4GsNGl1v0gmR3BZJxGRxmRuc0yCI9QvTvxZP6wPMfRAdWBOoPhP0WkfEpd4/wBmcskXwjzhm1WfuJ74MidNFB202T8RPiOa9HqvHI6bghms3gPRarxN/p/v7EPLD2PP/wDi7QdxHkUl6C6u39o9+CSf/Jy/S/r9ha8fsOXjnpx/oouq+XsIHXcbKDTmIvHvVeVpM7DB9zEQk035JPYARNxyTveAYFggRIuGg/rCJm5EeP2QQ8STbjrusEwcDpax480qKu9yzMmPkkG8iqzXd5jX5BFFSwufPX39EmqEgmW+h9UgN6D1vI+9/vko9YBf1RpY7LDTO7xTB+6LoIrbrpwN3h4lGkVhM0wkTdCIExpx3IjKkAXgIodjFl0iDGiY1Drm8/7JziHbzu5e/wC6e5Ow2aBcJF409N6H1g0nelmAO47zfcnQiwXciO8qL6kTyQi4HS2vH7KDWE7wdJnh5pKIbhOv4e+XJP1x71B1Ibp9nSdyG+mRoR38PBUkhO0W6bh7IUpHE/LuVVoMahEDTvPf3qWikw1RoG+ffJPl3zHsIQbHcnPKUqKX7EnUlE0gPnv9/wB0xzDS19bb7I1B+u/T6JO0Mhk3b+5N1RG8aDj9EYN4j1m/spA8AI+pSsdIExuozX57kxaLRry7/kigCYgeHhzUXZd4A17+KdioEaYkdynlExEn6KTajeE+7R73JjVv68r8CnbFQPquAM776b7KHVTOv280Z7gQdNJ9VAVBFvmP7lNNi0oA6kI367h7nVNToidTHDWT3n3dFDxzJmNeXFOHEa6eSq2RpGptaNfIjRJD66L/ANfVMjS2UqAZuW/vHmj0CJvxVam4XtYESdbco5JyeBve11bRNlx778vP6WQibTr781EvMRIPs2Qy3uM8+Nh6KUgJWuN9rb98KWHeAfY570IiNI5wmZSvGhnjvt4hVSoLZpUahA0sol97GY7vfBUw3frb0UqTybwTbf7ss9Hc1UlwHLwSSDpfX6JnVB69/iq1VrheYPDdvThxOk+yf6qtJLl2LJLdVIZTz8dPBVJIPyG/yUXOO4aXF9ffBPSZtlt7BNte/gmtwi3pqVVDu8XB3H5IjXep5+5S0jTJ1Bc6weY5wkI9/XkhudA0kR5x3cihNJJ03fbenQWGa9EMbh37vpdV84003b++3gnovI324cdE3ESZZa6bTu9xPuyYuHd90Eju8/JOGjkL/KymirCOd/S3nEIgfMECfL6Ko4ExPOL6W33hOWc7axu8E9KJ1Fsu87eKkamkqlJBgT79hHIJ4j58FLiWmWpj2OSi5wg7zw96e/CtTed9+Y+SMQfX5qWik7GLz48NwhPTcJ38r25piYGiYv3Rc93H+iKCw2eYP9bk7vNRe6+sab9LTHvkoB+6N2sny/ohuMeU213zb08QhIHwM+qABJ0vYcFFtTQmTm9By5fZSFQeN9RMe+9P1zeAi/ADu4EKyWIuO6ZBA+QSzm94Ai+sAlCzaDl8hpwRDXDvESJ+qGhJkXucbAwN5MneZ99yTXxryvpyUNIM6Ek2m5vHBE64iBM+vCE2hKXuAdUvBN9Y8ipZDuJF/UJqpE2OmkfIDgn6yJJnU3I9ffJV+xLYOo0AXB8ARuvuTqVR4EXI4AGLcb9yZNWS0hqbyBbn8kqejTvN0kkjZcD5QTfcQh1bTHP5BJJNGfcJR+A9/wB/spEAG28mfRJJS+TSQiPp/wCcJNNvP0SSQxCe0QTwy/8AlCZts3It9S5JJHYXcd/xDn9gUmvNu4fX7JJIfAMk9CabnkRHkEkkLgXcg1xJvx+/2RHvMH3ud9gkkmwIhxLr7mj6qQ0HvRqZJCGxzTAAjdzPNKi45gEySb4FDkO9o4b3egMfIKG7wTpKEN8sQEHz9JhSj6fROkmyUOWwRH7o9UU6HvP1SSUPk0jwDmRJ96fdSBsf5wPCEkkh9yEdn3xP2Rq9MA2H6SR38UkkdwIMpguuJu70mFMUxBtw9SJSSQ3uQuAIpguIOkH5qk/R3IiPNv3SSW0TOZZda/j6hRqmIjifoUkku4dhs2v+n7KD3fMDwltvVJJCBgxZxG4RG9JJJNsqPB//2Q=="} className='header-banner-image' />
                </div>
            )}
            <ToastContainer />
        </div>
    )
}

export default Header
