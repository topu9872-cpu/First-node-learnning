const UsersPage = async () => {




    const res = await fetch('http://localhost:8000/users')
    const users = await res.json();
    console.log(users)

    return (
        <div>
            <h1>{users.length}</h1>
            {users.map(user =>
                <div key={user.id} className="card grid grid-cols-3">

                    <h1 className="text-3xl">{user.name}</h1>
                    <p>{user.email}</p>

                </div>
            )}
        </div>
    )



}
export default UsersPage;