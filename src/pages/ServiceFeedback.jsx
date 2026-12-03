import { useState } from "react";

import ConfirmDetails from "../utils/ConfirmDetail";

const services = [
  "Academic evaluation",
  "Campus facilities",
  "Administrative support",
  "Student welfare",
];

const ratings = [1, 2, 3, 4, 5];

function Feedback() {
  const [formData, setformData] = useState({
    service: "",
    rating: "",
    comment: "",
    check: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setformData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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

    if (!formData.service) {
      newErrors.service = "Please select service";
    }

    if (!formData.rating) {
      newErrors.rating = "Please select ratings";
    }

    if (!formData.comment.trim()) {
      newErrors.comment = "Please leave a comment";
    } else if (
      !formData.comment.length >= 5 &&
      !formData.comment.length <= 20
    ) {
      newErrors.comment = "Comment must be between 5 and 20 characters";
    }
    if (!formData.check) {
      newErrors.check = "Check the document please";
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

      setformData({
        service: "",
        rating: "",
        comment: "",
        check: "",
      });
    }
  };
  return (
    <>
      <div className="form-wrapper">
        <div className="form-container">
          <div className="form-header">
            <h1>University Service Feedback</h1>
          </div>
          <div className="form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="service">Service Category</label>
                <select
                  name="service"
                  id="service"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select service--
                  </option>
                  {services.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.service}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="rating">Satisfaction rating</label>
                <div className="rating-group">
                  {ratings.map((item, index) => (
                    <label key={index} className="radio-group">
                      <input
                        type="radio"
                        name="rating"
                        id="rating"
                        onChange={handleChange}
                        value={item}
                        checked={formData.rating === String(item)}
                      />{" "}
                      {item}
                    </label>
                  ))}
                </div>
                {errors.rating && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.rating}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="comment">Comments</label>
                <textarea
                  name="comment"
                  id="comment"
                  onChange={handleChange}
                  value={formData.comment}
                  style={{ height: "60px", padding: "5px" }}
                />
                {errors.comment && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.comment}
                  </p>
                )}
              </div>
              <div className="form-group">
                <div className="check">
                  <input
                    type="checkbox"
                    name="check"
                    id="check"
                    checked={formData.check}
                    onChange={handleChange}
                  />
                  <label htmlFor="check">Submit anonymously</label>
                </div>
                {errors.check && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.check}
                  </p>
                )}
              </div>
              <div className="form-group">
                <button className="submit-button" type="submit">
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default Feedback;
