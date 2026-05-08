import UsersList from "@/Components/usersList/UsersList";
import { Suspense } from "react"



const getusers = async () => {
   
    const res = await fetch('http://localhost:8000/users');
    return res.json();
}


const Users2Page = () => {

const usersPromise= getusers()

    return (
        <div className="grid grid-cols-3">
<Suspense fallback={<div>Loading.........</div>}>
<UsersList usersPromise={usersPromise}/>
</Suspense>

        </div>
    )
}
export default Users2Page;