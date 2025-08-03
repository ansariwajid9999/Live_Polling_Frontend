import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import stars from "../../assets/spark.svg";
import "./StudentLandingPage.css";

const StudentLandingPage = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleStudentLogin = (e) => {
    e.preventDefault();
    if (name.trim()) {
      sessionStorage.setItem("username", name);
      navigate("/poll-question");
    } else {
      alert("Please enter your name to continue.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 w-50 mx-auto">
      <div className="student-landing-container text-center">
        <button className="btn btn-sm intervue-btn mb-5">
          <img src={stars} className="px-1" alt="Intervue Poll" />
          Intervue Poll
        </button>
        <h3 className="landing-title">
          Let's <b>Get Started</b>
        </h3>
        <p className="landing-description">
          As a student, you can submit answers, participate in live polls, and
          see how your responses compare with your classmates.
        </p>
        <form onSubmit={handleStudentLogin}>
          <div className="w-50 mx-auto my-4">
            <label htmlFor="nameInput" className="form-label name-label">
              Enter your Name
            </label>
            <input
              id="nameInput"
              type="text"
              className="form-control name-input"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button type="submit" className="btn continue-btn my-3">
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentLandingPage;