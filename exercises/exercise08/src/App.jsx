
/*
Purpose:
Define the top-level component for Week 10 Data Entry Form exercise
*/

import { useState } from "react";
import { StrictMode } from "react";

function App(){

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    address: "",
    address2: "",
    city: "",
    province: "",
    postalCode: "",
    agreed: false
  })

  const [submittedData, setSubmittedData] = useState(null)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmittedData({ ...formData })
  }

  return(
    <StrictMode>
      <article className="form-container">
        <h1>
          Data Entry Form
        </h1>

        <form className="data-form" onSubmit={handleSubmit}>

          <div className="half-width">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="half-width">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="full-width">
            <label>Address</label>
            <input
              type="text"
              placeholder="1234 Main St"
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="full-width">
            <label>Address 2</label>
            <input
              type="text"
              placeholder="Apartment, studio, or floor"
              name="address2"
              value={formData.address2}
              onChange={handleChange}
            />
          </div>

          <div className="third-width">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="third-width">
            <label>Province</label>
            <select
              name="province"
              value={formData.province}
              onChange={handleChange}
            >
              <option value="">Choose...</option>
              <option>Alberta</option>
              <option>British Columbia</option>
              <option>Manitoba</option>
              <option>New Brunswick</option>
              <option>Newfoundland and Labrador</option>
              <option>Nova Scotia</option>
              <option>Ontario</option>
              <option>Prince Edward Island</option>
              <option>Quebec</option>
              <option>Saskatchewan</option>
            </select>
          </div>

          <div className="third-width">
            <label>Postal Code</label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleChange}
            />
            <label>Agree Terms & Condition?</label>
          </div>

          <button type="submit">
            Submit
          </button>

        </form>
        {submittedData && (
          <section className="submitted-info">
              <p><strong>Email:</strong> {submittedData.email}</p>
              <p><strong>Full Name:</strong> {submittedData.name}</p>
              <p><strong>Address:</strong> {submittedData.address}</p>
              <p><strong>City:</strong> {submittedData.city}</p>
              <p><strong>Province:</strong> {submittedData.province}</p>
              <p><strong>Postal Code:</strong> {submittedData.postalCode}</p>
          </section>
        )}
      </article>
    </StrictMode>
  )
}

export default App;
