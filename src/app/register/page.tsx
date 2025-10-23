"use client"

import { useState } from "react"
import axios from "axios"
import { useTokens } from "@/utils/store.js"

const Register = () => {
    const tokenStore = useTokens.getState()
    const [formData, setFormData] = useState({})

    const handleFormData = (field: string, value: string) => {
        setFormData(prevState => ({ ...prevState, [field]: value }))
    }


    const handleRegister = async () => {
        try {
            const { data } = await axios.post('https://ilkinibadov.com/api/v1/auth/signup', formData);
            tokenStore.setAccessToken(data.accessToken)
            tokenStore.setRefreshToken(data.refreshToken)
        } catch (error) {
            console.error('Login error:', error);
        }
    }

    return (
        <div className="w-full h-screen flex justify-center items-center text-2xl font-bold">
            <div className="border-[1px] flex flex-col gap-4 p-5">
                <input placeholder="Enter firstname" className="border-[1px]" type="text" onChange={(e) => {
                    handleFormData("firstname", e.target.value)
                }} />
                <input placeholder="Enter lastname" className="border-[1px]" type="text" onChange={(e) => {
                    handleFormData("lastname", e.target.value)
                }} />
                <input placeholder="Enter email" className="border-[1px]" type="email" onChange={(e) => {
                    handleFormData("email", e.target.value)
                }} />
                <input placeholder="Enter password" className="border-[1px]" type="password" onChange={(e) => {
                    handleFormData("password", e.target.value)
                }} />
                <button onClick={handleRegister}>Click</button>
            </div>
        </div>
    )
}

export default Register