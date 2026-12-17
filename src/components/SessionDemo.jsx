
import React, { useEffect, useState } from 'react';

const SessionDemo = () => {

    const [name, setName] = useState("");

    // Load data from session storage when page loads
    useEffect(() => {
        const savedName = sessionStorage.getItem("student");

        if (savedName) {
            setName(savedName);
        }
    }, []);

    // Save Name
    const saveName = () => {
        if (!name.trim()) {
            return alert("Enter valid student name");
        }

        sessionStorage.setItem("student", name);
        alert("Saved in Session Storage");
    };

    // Clear Name
    const clearName = () => {
        sessionStorage.removeItem("student");
        setName("");
        alert("Name Cleared");
    };

    return (
        <div>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-md-4 border border-primary p-4">

                        <h2>Session Demo</h2>

                        <input
                            className="form-control"
                            placeholder="Enter Students Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <button
                            onClick={saveName}
                            className="btn btn-success m-2"
                        >
                            Save
                        </button>

                        <button
                            onClick={clearName}
                            className="btn btn-danger m-2"
                        >
                            Clear
                        </button>

                        <hr />

                        <h3 className="mt-4">
                            Students Name: {name}
                        </h3>

                        <p>Note: Data is stored in SessionStorage.</p>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default SessionDemo;
