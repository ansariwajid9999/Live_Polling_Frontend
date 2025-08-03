import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";
import stars from "../../assets/spark.svg";
import eyeIcon from "../../assets/eye.svg";
import "./TeacherLandingPage.css";

const API_URL =
  import.meta.env.VITE_NODE_ENV === "production"
    ? import.meta.env.VITE_API_BASE_URL
    : "http://localhost:3000";

    console.log("API_URL:", API_URL);

const socket = io(API_URL);

const TeacherLandingPage = () => {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([
    { id: 1, text: "", correct: false },
    { id: 2, text: "", correct: false },
  ]);
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const username = sessionStorage.getItem("username");

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options];
    updatedOptions[index].text = value;
    setOptions(updatedOptions);
  };

  const handleCorrectToggle = (index) => {
    const updatedOptions = options.map((option, i) => ({
      ...option,
      correct: i === index,
    }));
    setOptions(updatedOptions);
  };

  const addOption = () => {
    setOptions([
      ...options,
      { id: options.length + 1, text: "", correct: false },
    ]);
  };

  const validateForm = useCallback(() => {
    if (!question.trim()) {
      setError("The question cannot be empty.");
      return false;
    }
    if (options.some((option) => !option.text.trim())) {
      setError("All options must be filled out.");
      return false;
    }
    if (!options.some((option) => option.correct)) {
      setError("Please select one correct option.");
      return false;
    }
    setError("");
    return true;
  }, [question, options]);

  const handleAskQuestion = () => {
    if (validateForm()) {
      const pollData = {
        question,
        options,
        timer,
        teacherUsername: username,
      };
      socket.emit("createPoll", pollData);
      navigate("/teacher-poll");
    }
  };

  return (
    <>
      <div className="container my-4 w-75 ms-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <button className="btn btn-sm intervue-btn">
            <img src={stars} alt="Poll Icon" /> Intervue Poll
          </button>
          <button
            className="btn rounded-pill ask-question px-4"
            onClick={() => navigate("/teacher-poll-history")}
          >
            <img src={eyeIcon} alt="View Poll History" />
            View Poll history
          </button>
        </div>

        <h2 className="fw-bold">
          Let's <strong>Get Started</strong>
        </h2>
        <p>
          <b>Teacher: </b>
          {username}
        </p>
        <p className="text-muted">
          Create and manage polls, ask questions, and monitor your students'
          responses in real-time.
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-4">
          <div className="d-flex justify-content-between pb-3">
            <label htmlFor="question" className="form-label">
              Enter your question
            </label>
            <select
              className="form-select w-auto ms-3"
              value={timer}
              onChange={(e) => setTimer(Number(e.target.value))}
            >
              <option value={60}>60 seconds</option>
              <option value={30}>30 seconds</option>
              <option value={90}>90 seconds</option>
            </select>
          </div>
          <input
            type="text"
            id="question"
            className="form-control"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength="100"
            placeholder="Type your question..."
          />
          <div className="text-end text-muted mt-1">
            {question.length}/100
          </div>
        </div>

        <div className="mb-4">
          {options.map((option, index) => (
            <div key={option.id} className="d-flex align-items-center mb-2">
              <span className="me-3 sNo">{index + 1}</span>
              <input
                type="text"
                className="form-control me-3 option-input"
                placeholder={`Option ${index + 1}`}
                value={option.text}
                onChange={(e) => handleOptionChange(index, e.target.value)}
              />
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="correctOption"
                  checked={option.correct}
                  onChange={() => handleCorrectToggle(index)}
                />
                <label className="form-check-label">Correct</label>
              </div>
            </div>
          ))}
        </div>
        <button className="btn add-options" onClick={addOption}>
          + Add More options
        </button>
      </div>
      <hr />
      <div className="text-end me-5">
        <button
          className="btn rounded-pill ask-question px-4 m-2"
          onClick={handleAskQuestion}
        >
          Ask Question
        </button>
      </div>
    </>
  );
};

export default TeacherLandingPage;