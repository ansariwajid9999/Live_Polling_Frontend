import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import stars from "../../assets/spark.svg";
import "./LoginPage.css";

const API_URL =
  import.meta.env.VITE_NODE_ENV === "production"
    ? import.meta.env.VITE_API_BASE_URL
    : "http://localhost:3000";

const LoginPage = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  const handleRoleSelection = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = async () => {
    if (!selectedRole) {
      alert("Please select a role to continue.");
      return;
    }

    try {
      if (selectedRole === "teacher") {
        const response = await axios.post(`${API_URL}/teacher-login`);
        sessionStorage.setItem("username", response.data.username);
        navigate("/teacher-home-page");
      } else {
        navigate("/student-home-page");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("An error occurred during login. Please try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="poll-container text-center">
        <button className="btn btn-sm intervue-btn mb-5">
          <img src={stars} className="px-1" alt="Intervue Poll" />
          Intervue Poll
        </button>
        <h3 className="poll-title">
          Welcome to the <b>Live Polling System</b>
        </h3>
        <p className="poll-description">
          Please select your role to get started.
        </p>

        <div className="d-flex justify-content-around mb-4">
          <div
            className={`role-btn ${selectedRole === "student" ? "active" : ""}`}
            onClick={() => handleRoleSelection("student")}
          >
            <p>I'm a Student</p>
            <span>Submit answers and view live poll results.</span>
          </div>
          <div
            className={`role-btn ${selectedRole === "teacher" ? "active" : ""}`}
            onClick={() => handleRoleSelection("teacher")}
          >
            <p>I'm a Teacher</p>
            <span>Create and manage live polls for your students.</span>
          </div>
        </div>

        <button className="btn continue-btn" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default LoginPage;