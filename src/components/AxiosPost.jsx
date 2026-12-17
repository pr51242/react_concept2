
import React, { useState } from 'react';
import axios from 'axios';

function AxiosPost() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:5002/users", {
            name: name,
            email: email
        })
        .then((response) => {
            alert("User Added Successfully!");
            console.log(response.data);

            setName("");
            setEmail("");
        })
        .catch((error) => {
            console.log(error);
        });
    };

    return (
        <div className="container mt-4">
            <div className="card p-4">
                <h2>Axios POST API Example</h2>

                <form onSubmit={handleSubmit}>

                    <label>Name</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter Name"
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        className="form-control mb-3"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter Email"
                        required
                    />

                    <button type="submit" className="btn btn-primary">
                        Submit
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AxiosPost;
