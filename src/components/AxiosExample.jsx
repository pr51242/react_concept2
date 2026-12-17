
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AxiosExample() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

       axios.get("http://localhost:5002/users")
    .then((response) => {
        setUsers(response.data);
    })
    .catch((error) => {
        console.log(error);
    });

    }, []);

    return (
        <div className="container mt-4">
            <h1>Axios GET API Example</h1>

            {users.map((user) => (
                <div className="card p-3 mb-3" key={user.id}>
                    <h3>{user.name}</h3>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>City: {user.address.city}</p>
                </div>
            ))}
        </div>
    );
}

export default AxiosExample;
