import React from 'react'

type UserCardProps = {
    user: {
        id: number;
        name: string;
        email: string;
    }
}

const UserCard = ({ user }: UserCardProps) => {
    return (
        <div key={user.id} className="w-full h-full border p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-2">{user.name}</h2>
            <p className="textF-gray-600">{user.email}</p>
        </div>
    )
}

export default UserCard