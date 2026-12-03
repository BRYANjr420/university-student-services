import { useState } from "react";

import ConfirmDetails from "../utils/ConfirmDetail";

const problems = ["LMS", "Student portal", "Internet", "Email"];

const priorities = ["Low", "Medium", "High"];

function ICTSupport() {
  const [formData, setFormData] = useState({
    email: "",
    problem: "",
    priority: "",
    description: "",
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

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.problem) {
      newErrors.problem = "Please select a problem category";
    }
    if (!formData.priority) {
      newErrors.priority = "Please select priority level";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Description must be atleast 10 caracters";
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
        email: "",
        problem: "",
        priority: "",
        description: "",
      });
    }
  };
  return (
    <>
      <div className="form-wrapper">
        <div className="form-container">
          <div className="form-header">
            <h1>ICT Support Request</h1>
          </div>
          <div className="form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Student Email</label>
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
                <label htmlFor="problem">Problem Category</label>
                <select
                  name="problem"
                  id="problem"
                  value={formData.problem}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select problem--
                  </option>
                  {problems.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.problem && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.problem}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="priority">Priority Level</label>
                <select
                  name="priority"
                  id="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select priority--
                  </option>
                  {priorities.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.priority && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.priority}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="description">Problem Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  type="text"
                  onChange={handleChange}
                  style={{ height: "60px", padding: "5px" }}
                />
                {errors.description && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.description}
                  </p>
                )}
              </div>
              <div className="form-group">
                <button className="submit-button" type="submit">
                  Submit Support Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ICTSupport;
