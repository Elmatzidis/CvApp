import { useState } from "react";
import { GeneralInfo } from "./components/GeneralInfo.jsx";
import { Education } from "./components/Education.jsx";
import { Experience } from "./components/Experience.jsx";
import { Preview } from "./components/Preview.jsx";

import "./styles/Information.css";
import "./styles/App.css";
import "./styles/Preview.css";

export function App() {
  const [generalInfo, setGeneralInfo] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    location: "",
  });

  const [education, setEducation] = useState([
    {
      id: crypto.randomUUID(),
      school: "",
      major: "",
      start: "",
      end: "",
    },
  ]);

  const [experience, setExperience] = useState([
    {
      id: crypto.randomUUID(),
      company: "",
      start: "",
      end: "",
      position: "",
      description: "",
    },
  ]);

  const [hasStarted, setHasStarted] = useState(false);

  const handleGeneral = (e) => {
    if (!hasStarted) setHasStarted(true);
    const { name, value } = e.target;
    setGeneralInfo((prev) => ({ ...prev, [name]: value }));
  };

  const addEducation = () => {
    if (!hasStarted) setHasStarted(true);
    setEducation((prev) => [
      ...prev,
      { id: crypto.randomUUID(), school: "", major: "", start: "", end: "" },
    ]);
  };

  const handleEducation = (id, fieldName, value) => {
    if (!hasStarted) setHasStarted(true);
    setEducation((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [fieldName]: value } : item,
      ),
    );
  };

  const addExperience = () => {
    if (!hasStarted) setHasStarted(true);
    setExperience((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        company: "",
        start: "",
        end: "",
        position: "",
        description: "",
      },
    ]);
  };

  const handleExperience = (id, fieldName, value) => {
    if (!hasStarted) setHasStarted(true);
    setExperience((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [fieldName]: value } : item,
      ),
    );
  };

  const deleteEducation = (id) => {
    setEducation((prev) => prev.filter((item) => item.id !== id));
  };

  const deleteExperience = (id) => {
    setExperience((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="content">
      <div className="Info">
        <GeneralInfo data={generalInfo} onChange={handleGeneral} />
        <Education
          data={education}
          onChange={handleEducation}
          onAdd={addEducation}
          onDelete={deleteEducation}
        />
        <Experience
          data={experience}
          onChange={handleExperience}
          onAdd={addExperience}
          onDelete={deleteExperience}
        />
      </div>
      <div className="Preview">
        <Preview
          hasStarted={hasStarted}
          generalInfo={generalInfo}
          education={education}
          experience={experience}
        />
      </div>
    </div>
  );
}
