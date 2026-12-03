import { useState } from "react";

import ConfirmDetails from "../utils/ConfirmDetail";

function Appointment() {
  const departments = [
    "Computing Science",
    "Communication Media & Information Science",
    "Natural Resources",
    "Commercial Law",
    "Biological Science",
  ];
  const [formData, setFormData] = useState({
    regNumber: "",
    department: "",
    date: "",
    time: "",
    purpose: "",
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

    const now = new Date();

    if (!formData.regNumber.trim()) {
      newErrors.regNumber = "Registration number is required";
    } else if (formData.regNumber.length < 10) {
      newErrors.regNumber = "Registration number must be atleast 10 characters";
    }

    if (!formData.department) {
      newErrors.department = "Please select departmet";
    }

    if (!formData.date) {
      newErrors.date = "Please provide a date";
    } else {
      const [year, month, day] = formData.date.split("-").map(Number);

      const selectedDate = new Date(year, month - 1, day);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.date = "Please select current or future date";
      }
    }

    if (!formData.time) {
      newErrors.time = "Please provide time";
    } else if (formData.date && !newErrors.date) {
      const [year, month, day] = formData.date.split("-").map(Number);
      const [hours, minutes] = formData.time.split(":").map(Number);

      const selectedDateTime = new Date(
        year,
        month - 1,
        day,
        hours,
        minutes,
        0,
        0,
      );

      if (selectedDateTime < now) {
        newErrors.time = "Please provide current or future time";
      }
    }

    if (!formData.time) {
      newErrors.time = "Please provide time";
    } else if (formData.time < new Date().getTime()) {
      newErrors.time = "Please provide current or future time";
    }

    if (!formData.purpose.trim()) {
      newErrors.purpose = "Please provide purpose for appointment";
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
        regNumber: "",
        department: "",
        date: "",
        time: "",
        purpose: "",
      });
    }
  };

  return (
    <>
      <div className="form-wrapper">
        <div className="form-container">
          <div className="form-header">
            <h1>Appointment Booking</h1>
          </div>
          <div className="form">
            <form onSubmit={handleSubmit}>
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
                <label htmlFor="department">Department</label>
                <select
                  name="department"
                  id="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select Programme--
                  </option>
                  {departments.map((dept, index) => (
                    <option key={index} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {errors.department && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.department}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="date">Appointment date</label>
                <input
                  id="date"
                  name="date"
                  value={formData.date}
                  type="date"
                  onChange={handleChange}
                />
                {errors.date && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.date}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="date">Appointment time</label>
                <input
                  id="time"
                  name="time"
                  value={formData.time}
                  type="time"
                  onChange={handleChange}
                />
                {errors.time && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.time}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="date">Purpose of appointment</label>
                <input
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  type="text"
                  onChange={handleChange}
                />
                {errors.purpose && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.purpose}
                  </p>
                )}
              </div>
              <div className="form-group">
                <button className="submit-button" type="submit">
                  Book Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Appointment;
