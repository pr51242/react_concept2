
import React, { useEffect, useState } from 'react'

const SessionLoginLogout = () => {
    const [user, setUser] = useState("");
    const [timeLeft, setTimeLeft] = useState(120); // 2 minutes = 120 seconds

    useEffect(() => {
        const savedUser = sessionStorage.getItem("user");
        const savedTime = sessionStorage.getItem("time");

        if (savedUser && savedTime !== null) {
            setUser(savedUser);
            setTimeLeft(Number(savedTime));
        }
    }, []);

    useEffect(() => {
        if (!user) return;

        if (timeLeft <= 0) {
            logout(); // auto logout
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                sessionStorage.setItem("time", prev - 1);
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);

    }, [user, timeLeft]);

    const login = () => {
        if (!user.trim()) return alert("Enter Name");

        sessionStorage.setItem("user", user);
        sessionStorage.setItem("time", 120);
        setTimeLeft(120);
    };

    const logout = () => {
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("time");
        setUser("");
        setTimeLeft(120);
        alert("Logout Successfully");
    };

    return (
        <div>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-md-6">
                        <h4>Auto logout using SESSIONStorage</h4>

                        <div className="card p-3">

                            {!sessionStorage.getItem("user") ? (
                                <>
                                    <input
                                        className='form-control mb-3'
                                        placeholder='Enter Username'
                                        value={user}
                                        onChange={(e) => setUser(e.target.value)}
                                    />

                                    <button
                                        className='btn btn-warning'
                                        onClick={login}
                                    >
                                        Login
                                    </button>
                                </>
                            ) : (
                                <>
                                    <h1>Welcome {user}</h1>

                                    <h3 className='text-danger'>
                                        Auto Logout: {Math.floor(timeLeft / 60)}:
                                        {String(timeLeft % 60).padStart(2, "0")}
                                    </h3>

                                    <button
                                        className='btn btn-danger'
                                        onClick={logout}
                                    >
                                        Logout
                                    </button>
                                </>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SessionLoginLogout
