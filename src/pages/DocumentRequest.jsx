import { useState } from "react";

import ConfirmDetails from "../utils/ConfirmDetail";

const documents = [
  { id: 1, document: "Academic transcript" },
  { id: 2, document: "Recommendation letter" },
  { id: 3, document: "Student status letter" },
];

const collectionMethods = ["Physical", "Email"];

function DocumentRequest() {
  const [formData, setFormdata] = useState({
    regNumber: "",
    documentType: "",
    copies: "",
    collectionMethod: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormdata((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.regNumber.trim()) {
      newErrors.regNumber = "Registration number is required";
    } else if (formData.regNumber.length < 10) {
      newErrors.regNumber = "Registration number must be atleast 10 characters";
    }

    if (!formData.documentType) {
      newErrors.documentType = "Please select document type";
    }

    if (!formData.copies.trim()) {
      newErrors.copies = "Number of copies required";
    }

    if (!formData.collectionMethod) {
      newErrors.collectionMethod = "Please select the collection method";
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

      setFormdata({
        regNumber: "",
        documentType: "",
        copies: "",
        collectionMethod: "",
      });
    }
  };

  return (
    <>
      <div className="form-wrapper">
        <div className="form-container">
          <div className="form-header">
            <h1>Academic Document Request</h1>
          </div>
          <div className="form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="regNumber">Registration Number</label>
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
                <label htmlFor="documentType">Select document</label>
                {documents.map((item) => (
                  <label key={item.id} className="radio-group">
                    <input
                      type="radio"
                      name="documentType"
                      id="documentType"
                      value={item.document}
                      onChange={handleChange}
                      checked={formData.documentType === item.document}
                    />{" "}
                    {item.document}
                  </label>
                ))}

                {errors.documentType && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.documentType}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="copies">Number of Copies</label>
                <input
                  id="copies"
                  name="copies"
                  value={formData.copies}
                  type="number"
                  onChange={handleChange}
                />
                {errors.copies && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.copies}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="collectionMethod">Collection method</label>
                <select
                  name="collectionMethod"
                  id="collectionMethod"
                  value={formData.collectionMethod}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    --Select method--
                  </option>
                  {collectionMethods.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.collectionMethod && (
                  <p
                    style={{ color: "red", fontSize: "13px", marginTop: "6px" }}
                  >
                    {errors.collectionMethod}
                  </p>
                )}
              </div>
              <div className="form-group">
                <button className="submit-button" type="submit">
                  Request Document
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default DocumentRequest;
