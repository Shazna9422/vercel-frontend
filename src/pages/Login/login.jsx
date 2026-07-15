import React, { useState } from 'react'
import './login.css'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = (props) => {
    const navigate = useNavigate();
    const [loginField, setLoginField] = useState({ email: "", password: "" });
    const [registerField, setRegisterField] = useState({ name: "", email: "", password: "", roll: "" });

    const handleOnChange = (event, key, card) => {
        if (card === "login") { setLoginField({ ...loginField, [key]: event.target.value }) }
        else { setRegisterField({ ...registerField, [key]: event.target.value }) }
    }

    const handleLogin = async () => {
        if (loginField.email.trim() === "" || loginField.password.trim() === "") return toast.error("Please enter the credentials");
        props.showLoader();
        await axios.post('http://localhost:4000/api/auth/login', loginField)
            .then(resp => {
                localStorage.setItem("isLogin", true);
                localStorage.setItem("userInfo", JSON.stringify(resp.data.user));
                props.handleLogin(true);
                if (resp.data.user.role === "student") { navigate(`/student/${resp.data.user._id}`) }
                else { navigate('/admin/dashboard') }
            }).catch(err => {
                toast.error(err?.response?.data?.error || "Login failed")
            }).finally(() => props.hideLoader())
    }

    const handleRegister = async () => {
        if (!registerField.name || !registerField.email || !registerField.password || !registerField.roll)
            return toast.error("Please fill all fields");
        props.showLoader();
        await axios.post('http://localhost:4000/api/auth/register', registerField)
            .then(() => { toast.success("Registered successfully! Please login."); setRegisterField({ name: "", email: "", password: "", roll: "" }) })
            .catch(err => toast.error(err?.response?.data?.error || "Registration failed"))
            .finally(() => props.hideLoader())
    }

    return (
        <div className='login-page'>
            <div className='login-page-card'>
                <div className='card-header-form'>Login</div>
                <div className='form-input-fields'>
                    <input className='form-input' type='email' placeholder='Email' value={loginField.email} onChange={(e) => handleOnChange(e, "email", "login")} />
                    <input className='form-input' type='password' placeholder='Password' value={loginField.password} onChange={(e) => handleOnChange(e, "password", "login")} />
                </div>
                <div className='form-btn' onClick={handleLogin}>Login</div>
            </div>

            <div className='signup-page-card'>
                <div className='card-header-form'>Register</div>
                <div className='form-input-fields'>
                    <input className='form-input' type='text' placeholder='Full Name' value={registerField.name} onChange={(e) => handleOnChange(e, "name", "register")} />
                    <input className='form-input' type='email' placeholder='Email' value={registerField.email} onChange={(e) => handleOnChange(e, "email", "register")} />
                    <input className='form-input' type='text' placeholder='Roll No.' value={registerField.roll} onChange={(e) => handleOnChange(e, "roll", "register")} />
                    <input className='form-input' type='password' placeholder='Password' value={registerField.password} onChange={(e) => handleOnChange(e, "password", "register")} />
                    <div className='form-btn' onClick={handleRegister}>Register</div>
                </div>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Login
