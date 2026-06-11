import React from "react";
import "./CourseCard.css";

function CourseCard() {
  return (
    <div className="card">
      <img
        src="https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg"
        alt="course"
      />

      <h2>React Development</h2>

      <p>
        <strong>Instructor:</strong> John David
      </p>

      <p>
        <strong>Duration:</strong> 3 Months
      </p>

      <p>
        <strong>Rating:</strong> 4.8 ⭐
      </p>

      <p>
        <strong>Fee:</strong> ₹5000
      </p>
    </div>
  );
}

export default CourseCard;