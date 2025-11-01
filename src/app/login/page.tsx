"use client"

// import { useState } from "react"
// import { useTokens } from "@/utils/store.js"
// import axios from "axios"
import { LoginCard } from "@/components/login/LoginCard.jsx"
import { Button } from 'flowbite-react';
import BasicCard from "@/components/login/Card.jsx"
import ThemeToggle from "@/components/ThemeToggle"

const Login = () => {
    // const tokenStore = useTokens.getState()
    // const [formData, setFormData] = useState({})

    // const handleFormData = (field: string, value: string) => {
    //     setFormData(prevState => ({ ...prevState, [field]: value }))
    // }


    // const handleLogin = async () => {
    //     try {
    //         const { data } = await axios.post('https://ilkinibadov.com/api/v1/auth/login', formData);
    //         tokenStore.setAccessToken(data.accessToken)
    //         tokenStore.setRefreshToken(data.refreshToken)
    //     } catch (error) {
    //         console.error('Login error:', error);
    //     }
    // }

    return (
        <div className="w-full h-screen flex justify-center items-center text-2xl font-bold">
            {/* <div className="border-[1px] flex flex-col gap-4 p-5">
                <input placeholder="Enter email" className="border-[1px]" type="email" onChange={(e) => {
                    handleFormData("email", e.target.value)
                }} />
                <input placeholder="Enter password" className="border-[1px]" type="password" onChange={(e) => {
                    handleFormData("password", e.target.value)
                }} />
                <button onClick={handleLogin}>Click</button>
            </div> */}
            {/* <Button>Click me</Button>
            <LoginCard /> */}
            <ThemeToggle/>
            <BasicCard/>
        </div>
    )
}

export default Login