import { Mail, Phone, MapPin } from "lucide-react";
import { DownloadButton } from "./DownLoadPdf.jsx";

export function Preview({ hasStarted, generalInfo, education, experience }) {
  if (!hasStarted) return null;

  const hasEducationData = education.some(
    (item) => item.school || item.major || item.start || item.end,
  );

  const hasExperienceData = experience.some(
    (item) =>
      item.company ||
      item.position ||
      item.description ||
      item.start ||
      item.end,
  );

  return (
    <div>
      <header className="cvHeader">
        <DownloadButton />
        {generalInfo.fullName && <h1>{generalInfo.fullName}</h1>}
        <div className="cvGeneralInfo">
          {generalInfo.email && (
            <p>
              <Mail />
              {generalInfo.email}
            </p>
          )}

          {generalInfo.phoneNumber && (
            <p>
              <Phone />
              {generalInfo.phoneNumber}
            </p>
          )}
          {generalInfo.location && (
            <p>
              <MapPin />
              {generalInfo.location}
            </p>
          )}
        </div>
      </header>

      {hasEducationData && (
        <div className="educationContent">
          <h2>Education</h2>
          {education.map((item) => {
            if (!item.school && !item.major && !item.start) return null;
            return (
              <ul key={item.id} className="majors">
                <li>
                  <span>{item.school}</span>
                  {item.start && item.end && (
                    <span className="educationDate">
                      {item.start} – {item.end}
                    </span>
                  )}
                </li>
                {item.major && <li>- {item.major}</li>}
              </ul>
            );
          })}
        </div>
      )}

      {hasExperienceData && (
        <div className="experienceContent">
          <h2>Practical Experience</h2>
          {experience.map((item) => {
            if (
              !item.company &&
              !item.position &&
              !item.description &&
              !item.start
            )
              return null;
            return (
              <ul key={item.id} className="experience">
                <li>
                  <span>{item.company}</span>
                  {item.start && item.end && (
                    <span className="experienceDate">
                      {item.start} – {item.end}
                    </span>
                  )}
                </li>
                {item.position && <li>{item.position}</li>}
                {item.description && (
                  <li id="descriptionPrev">{item.description}</li>
                )}
              </ul>
            );
          })}
        </div>
      )}
    </div>
  );
}
