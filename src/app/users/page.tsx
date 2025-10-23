"use client"

import api from "@/utils/axios.js"
import { useEffect } from "react";

const Users = () => {
    const getUserdata = async () => {
        try {
            const {data} = await api.get("/auth/me");
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getUserdata()
    }, [])

    // return (
    //     <div className="w-full h-screen grid grid-cols-4 gap-4 p-4">
    //         {data.map((user: any) => (
    //             <Link className="w-full h-full" href={`/users/${user.id}`} key={user.id}>
    //                 <UserCard user={user} />
    //             </Link>
    //         ))}
    //     </div>
    // );
}

export default Users;