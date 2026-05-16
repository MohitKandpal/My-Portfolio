import React from 'react';
import { Award, Code2, Database, Layout, ShieldCheck, Trophy, Star } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages & Frameworks",
      icon: <Code2 size={24} className="cert-icon" />,
      skills: [
        { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
        { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
        { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
        { name: "Hibernate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hibernate/hibernate-original.svg" },
        { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg" }
      ]
    },
    {
      title: "Web & API",
      icon: <Layout size={24} className="cert-icon" />,
      skills: [
        { name: "Javascript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
        { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jquery/jquery-original.svg" },
        { name: "REST API", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" }, // Fallback to Node icon for REST
        { name: "JSON", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/json/json-original.svg" }
      ]
    },
    {
      title: "Database & Cloud",
      icon: <Database size={24} className="cert-icon" />,
      skills: [
        { name: "SQL Server", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg" },
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
        { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" }
      ]
    }
  ];

  const certifications = [
    {
      title: "AWS Certified Developer Associate",
      issuer: "Amazon Web Services",
      icon: <ShieldCheck size={28} />
    },
    {
      title: "Spring & Hibernate for Beginners",
      issuer: "Udemy",
      icon: <Award size={28} />
    },
    {
      title: "AI and Developer Productivity",
      issuer: "Online",
      icon: <Award size={28} />
    },
    {
      title: "Master Microservices with Spring Boot",
      issuer: "Udemy",
      icon: <Award size={28} />
    },
    {
      title: "Complete Angular 11 from Zero To Hero",
      issuer: "Udemy",
      icon: <Award size={28} />
    },
    {
      title: "Star of the Month (10x Awardee)",
      issuer: "Intellicus Technologies",
      icon: <Trophy size={28} />
    }
  ];

  return (
    <section id="skills">
      <h2 className="section-title">Skills & Expertise</h2>
      
      {/* Skills Grid with Devicons */}
      <div className="skills-grid">
        {skillCategories.map((category, idx) => (
          <div className="skills-card" key={idx}>
            <div className="skills-card-title">
              {category.icon}
              <h3>{category.title}</h3>
            </div>
            <div className="skills-list">
              {category.skills.map((skill, i) => (
                <div className="skill-item" key={i}>
                  <img src={skill.icon} alt={skill.name} className="skill-icon" />
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Certifications & Awards presented as better Cards */}
      <h3 className="cert-section-title">Certifications & Awards</h3>
      <div className="cert-grid">
        {certifications.map((cert, idx) => (
          <div className="cert-card" key={idx}>
            <div className="cert-card-icon">
              {cert.icon}
            </div>
            <div className="cert-card-content">
              <h4 className="cert-card-title">{cert.title}</h4>
              <span className="cert-card-issuer">{cert.issuer}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
