import React, { useState } from 'react'
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { serverUrl } from '../App';
import axios from "axios";



function ForgotPassword() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState()
    const [otp, setOtp] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)



    const handleSendOtp = async() => {
        setLoading(true)
        try {
            const result = await axios.post(`${serverUrl}/api/auth/send-otp`, {email}, {withCredentials: true})
            console.log(result)

            setError("")

            setStep(2)
            setLoading(false)
        } catch (error) {
            // console.log(error)
            setError(error.response.data.message)
            setLoading(false)
        }
    }


    const handleVerifyOtp = async() => {
        setLoading(true)
        try {
            const result = await axios.post(`${serverUrl}/api/auth/verify-otp`, {email, otp}, {withCredentials: true})
            console.log(result)

            setError("")
            setStep(3)
            setLoading(false)
        } catch (error) {
            setError(error?.response?.data?.message)
            setLoading(false)
        }
    }


    const handleResetPassword = async() => {
        if(newPassword != confirmPassword) {
            return null
        }
        setLoading(true)
        try {
            const result = await axios.post(`${serverUrl}/api/auth/reset-password`, {email, newPassword}, {withCredentials: true})

            setError("")
            console.log(result)
            setLoading(false)

            navigate("/signin")
        } catch (error) {
            setError(error?.response?.data?.message)
            setLoading(false)
        }
    }

    return (
        <div className='flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]'>
            <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8'>
                <div className='flex items-center gap-4 mb-4'>
                    <IoArrowBack size={30} className='text-[#ff4d2d] cursor-pointer' onClick={()=> navigate("/signin")}/>
                    <h1 className='text-2xl text-center font-bold text-[#ff4d2d]'>Forgot Password</h1>
                </div>

                {step == 1
                    &&
                    <div>
                        <div className='mb-6'>
                            <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
                            <input type="email" className='w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none' placeholder='Enter your Email' onChange={(e) => setEmail(e.target.value)} value={email} required/>
                        </div>
                        <button className={`w-full mt-4 flex items-center justify-center gap-2 font-semibold border rounded-lg px-4 py-2 cursor-pointer transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323]`} onClick={handleSendOtp}disabled={loading}>
                            {loading?<ClipLoader size={20} color='white'/>:"send otp"}
                        </button>
                        {error && <p className='text-red-500 text-center my-[10px]'>*{error}</p>}
                    </div>
                }


                {step == 2
                    &&
                    <div>
                        <div className='mb-6'>
                            <label htmlFor="OTP" className='block text-gray-700 font-medium mb-1'>OTP</label>
                            <input type="OTP" className='w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none' placeholder='Enter OTP' onChange={(e) => setOtp(e.target.value)} value={otp} required/>
                        </div>
                        <button className={`w-full mt-4 flex items-center justify-center gap-2 font-semibold border rounded-lg px-4 py-2 cursor-pointer transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323]`} onClick={handleVerifyOtp} disabled={loading}>
                            {loading?<ClipLoader size={20} color='white'/>:"verify"}
                        </button>
                        {error && <p className='text-red-500 text-center my-[10px]'>*{error}</p>}
                    </div>
                }


                {step == 3
                    &&
                    <div>
                        <div className='mb-6'>
                            <label htmlFor="newPassword" className='block text-gray-700 font-medium mb-1'>New Password</label>
                            <input type="email" className='w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none' placeholder='Enter New Password' onChange={(e) => setNewPassword(e.target.value)} value={newPassword} required/>
                        </div>

                        <div className='mb-6'>
                            <label htmlFor="confirmPassword" className='block text-gray-700 font-medium mb-1'>Confirm Password</label>
                            <input type="confirmPassword" className='w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none' placeholder='Confirm Password' onChange={(e) => setConfirmPassword(e.target.value)} value={confirmPassword} required/>
                        </div>
                        <button className={`w-full mt-4 flex items-center justify-center gap-2 font-semibold border rounded-lg px-4 py-2 cursor-pointer transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323]`} onClick={handleResetPassword} disabled={loading}>
                            {loading?<ClipLoader size={20} color='white'/>:"Reset Password"}
                        </button>
                        {error && <p className='text-red-500 text-center my-[10px]'>*{error}</p>}
                    </div>
                }
            </div>
        </div>
    )
}

export default ForgotPassword