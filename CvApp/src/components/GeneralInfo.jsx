import { useState } from "react";

export function GeneralInfo({ data, onChange }) {
  const [errors, setErrors] = useState({ email: "", phoneNumber: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value && !emailRegex.test(value)) {
        setErrors((prev) => ({
          ...prev,
          email: "Please enter a valid email (e.g., user@domain.com)",
        }));
      } else {
        setErrors((prev) => ({ ...prev, email: "" }));
      }
    }

    if (name === "phoneNumber") {
      const phoneRegex = /^[0-9+\s\-()]*$/;
      if (!phoneRegex.test(value)) {
        setErrors((prev) => ({
          ...prev,
          phoneNumber: "Numbers, spaces, and + only",
        }));
      } else {
        setErrors((prev) => ({ ...prev, phoneNumber: "" }));
      }
    }
    onChange(e);
  };

  return (
    <div className="FormInfo">
      <h1>General Information</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Full name</label>
          <input
            name="fullName"
            type="text"
            value={data.fullName}
            onChange={handleInputChange}
            placeholder="John Doe"
          />
        </div>

        <div>
          <label>Email</label>
          <input
            name="email"
            type="text"
            value={data.email}
            onChange={handleInputChange}
            placeholder="john@example.com"
            className={errors.email ? "inputError" : ""}
          />
          {errors.email && <span className="errorMessage">{errors.email}</span>}
        </div>

        <div>
          <label>Phone Number</label>
          <input
            name="phoneNumber"
            type="text"
            value={data.phoneNumber}
            onChange={handleInputChange}
            placeholder="+30 6912345678"
            className={errors.phoneNumber ? "inputError" : ""}
          />
          {errors.phoneNumber && (
            <span className="errorMessage">{errors.phoneNumber}</span>
          )}
        </div>

        <div>
          <label>Location</label>
          <input
            name="location"
            type="text"
            value={data.location}
            onChange={handleInputChange}
            placeholder="City, Country"
          />
        </div>
      </form>
    </div>
  );
}
