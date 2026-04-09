import React from 'react';
import SingleExperience from './SingleExperience';
import './Experience.css';

const ExperienceMain = () => {
  const experiences = [
    {
      company: "Ministry of Health and Child Care of Zimbabwe",
      role: "Health Informatics Intern",
      duration: "August 2025 - July 2026",
      description: [
        "Health Information Systems",
        "EHR",
        "Systems Administration",
        "Data Engineering"
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <h2 className="experience-title">Experience</h2>
      <div className="experience-container">
        {experiences.map((exp, index) => (
          <SingleExperience 
            key={index}
            company={exp.company}
            role={exp.role}
            duration={exp.duration}
            description={exp.description}
          />
        ))}
      </div>
    </section>
  );
};

export default ExperienceMain;
