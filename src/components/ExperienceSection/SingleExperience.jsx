import React from 'react';

const SingleExperience = ({ company, role, duration, description }) => {
  return (
    <div className="experience-card">
      <div className="experience-header">
        <h3 className="experience-company">{company}</h3>
        <span className="experience-duration">{duration}</span>
      </div>
      <h4 className="experience-role">{role}</h4>
      <ul className="experience-details">
        {description.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default SingleExperience;
