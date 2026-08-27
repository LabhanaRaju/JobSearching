import React, { useEffect, useState } from "react";
import "./addSkills.css";

export default function AddSkills() {
  const [skills, setSkills] = useState([]);
  const [skillName, setSkillName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const skillSet = localStorage.getItem("userSkills");
      if (skillSet && skillSet !== "undefined") {
        const parsed = JSON.parse(skillSet);
        if (Array.isArray(parsed)) {
          setSkills(parsed);
        }
      }
    } catch (err) {
      console.error("Invalid JSON in localStorage", err);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && Array.isArray(skills)) {
      localStorage.setItem("userSkills", JSON.stringify(skills));
    }
  }, [skills, isLoaded]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && skillName.trim() !== "") {
      e.preventDefault();
      setSkills([...skills, skillName.trim()]);
      setSkillName("");
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  return (
    <div className="skills-container">
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div className="skill-chip" key={index}>
            {skill}
            <button onClick={() => removeSkill(index)}>×</button>
          </div>
        ))}
      </div>

      <input
        type="text"
        value={skillName}
        onChange={(e) => setSkillName(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsEditing(true)}
        onBlur={() => setIsEditing(false)}
        placeholder="Type a skill and press Enter"
        className={`skill-input ${isEditing ? "active" : ""}`}
      />
    </div>
  );
}
