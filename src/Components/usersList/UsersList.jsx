'use client'
import { use } from "react";

// Note the 'async' keyword here
const UsersList =  ({ usersPromise }) => {
    
    const users = use(usersPromise) 

    return (

        <div>
            <h1>Total Users: {users.length}</h1>
            <div className="grid grid-cols-3 px-10  gap-x-5">
                {users.map(user => (
                <div key={user.id} className="card p-6">
                    <p className="text-2xl">{user.name}</p>
                    <p>{user.email}</p>
                </div>
                
            ))}
            </div>
        </div>
    );
}

export default UsersList;