import React, { useState } from 'react';
import { Building2, Calendar } from 'lucide-react';

const ExperienceCard = ({ exp }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`experience-card-container ${isFlipped ? 'flipped' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="experience-card-inner">
        {/* Front Side */}
        <div className="experience-card-front">
          <div className="card-glow"></div>
          <div className="exp-front-content">
            <h3 className="exp-role">{exp.role}</h3>
            <div className="exp-company-wrapper">
              <Building2 size={18} className="exp-icon" />
              <span className="exp-company">{exp.company}</span>
            </div>
            <div className="exp-date-wrapper">
              <Calendar size={16} className="exp-icon-small" />
              <span className="exp-date">{exp.date}</span>
            </div>
          </div>
        </div>
        
        {/* Back Side */}
        <div className="experience-card-back">
          <ul className="exp-desc">
            {exp.description.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  const experiences = [
    {
      role: "Associate Staff Engineer",
      company: "Nagarro",
      date: "July 2025 - Present",
      description: [
        "Modernized legacy GWT-based screens by revamping them with Spring Boot and Angular, improving performance, maintainability, and user experience.",
        "Implemented custom scripts to proactively fix security vulnerabilities, enhancing the overall security posture of the product."
      ]
    },
    {
      role: "Module Lead Software Engineer",
      company: "Intellicus Technologies",
      date: "July 2024 - July 2025",
      description: [
        "Dynamic Grid Control: Built a high-performance grid control with optimized rendering, enhancing product responsiveness and scalability for large datasets.",
        "Progressive Scroll Mechanism: Engineered a progressive scroll mechanism to efficiently render large datasets in chunks, reducing data rendering time by 70%."
      ]
    },
    {
      role: "Senior Software Engineer",
      company: "Intellicus Technologies",
      date: "April 2022 - July 2024",
      description: [
        "Collaborative Commenting and Annotation: Created a commenting module enabling seamless collaboration among thousands of users.",
        "Shift Bidding: Engineered a full-stack bidding module to optimize workforce scheduling. Adopted by CBSL, Teleperformance, Tata Play.",
        "MTD Build Pipelines: Engineered a Java-based pipeline to construct multidimensional cubes for real-time analysis.",
        "High Speed View Improvements: Enhanced OLAP system performance by 50% using multithreading, Object Pooling, and sockets."
      ]
    },
    {
      role: "Software Engineer",
      company: "Intellicus Technologies",
      date: "July 2020 - April 2022",
      description: [
        "Data File Upload: Built an Upload Tool to smooth the ETL process by validating data before insertion, reducing job failures.",
        "Solution Explorer: Developed a configurable Solution Designer to navigate storylines from a single screen."
      ]
    },
    {
      role: "Associate Software Engineer",
      company: "Impetus",
      date: "June 2019 - July 2020",
      description: [
        "Bulk Operations Management: Crafted Java API solutions to streamline bulk operations, reducing manual workload.",
        "Advanced Visualizations: Revitalized visual representation by integrating modern charts using AmCharts4."
      ]
    }
  ];

  return (
    <section id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="experience-grid">
        {experiences.map((exp, idx) => (
          <ExperienceCard key={idx} exp={exp} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
