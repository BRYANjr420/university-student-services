import { useState } from "react";

import ConfirmDetails from "../utils/ConfirmDetail";

function Registration() {
  const programmes = [
    "Bsc. Software Engineering",
    "Bsc. Computer Science",
    "Bsc. Information Technology",
    "Bsc. Applied Computer Science",
  ];
  const years = ["Year 1", "Year 2", "Year 3", "Year 4"];
  const [formData, setFormData] = useState({
    fullname: "",
    regNumber: "",
    email: "",
    programme: "",
    year: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullname.trim()) {
      newErrors.fullname = "Full name is required";
    } else if (formData.fullname.trim().split(" ").length < 2) {
      newErrors.fullname = "Enter at least first and last name";
    }

    if (!formData.regNumber.trim()) {
      newErrors.regNumber = "Registration number is required";
    } else if (formData.regNumber.length < 10) {
      newErrors.regNumber = "Registration number must be atleast 10 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.programme) {
      newErrors.programme = "Please select a programme";
    }
    if (!formData.year) {
      newErrors.year = "Please select the year of study";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const result = await ConfirmDetails(formData, "Confirm Details");

    if (result.isConfirmed) {
      console.log(formData);

      setFormData({
        fullname: "",
        regNumber: "",
        email: "",
        programme: "",
        year: "",
      });
    }
  };

  return (
    <>
      <div className="form-wrapper">
        <div className="form-container">
          <div className="form-header">
            <h1>Student Registration</h1>
          </div>
          <div className="form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullname">Fullname</label>
                <input
                  id="fullname"
                  name="fullname"
                  value={formData.fullname}
                  type="text"
                  onChange={handleChange}
                />
                {errors.fullname && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.fullname}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="regNumber">Registration number</label>
                <input
                  id="regNumber"
                  name="regNumber"
                  value={formData.regNumber}
                  type="text"
                  onChange={handleChange}
                />
                {errors.regNumber && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.regNumber}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  value={formData.email}
                  type="email"
                  onChange={handleChange}
                />
                {errors.email && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="programme">Programme</label>
                <select
                  name="programme"
                  id="programme"
                  value={formData.programme}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select Programme--
                  </option>
                  {programmes.map((programme, index) => (
                    <option key={index} value={programme}>
                      {programme}
                    </option>
                  ))}
                </select>
                {errors.programme && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.programme}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="year">Year of study</label>
                <select
                  name="year"
                  id="year"
                  value={formData.year}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select Year--
                  </option>
                  {years.map((year, index) => (
                    <option key={index} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                {errors.year && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.year}
                  </p>
                )}
              </div>
              <div className="form-group">
                <button className="submit-button" type="submit">
                  Register Student
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Registration;
