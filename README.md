# Kisii University – Student Services Portal

A responsive front-end web application built with **React JS** and **CSS** for **Component Development** (Department of Computing Sciences, Kisii University). The portal allows students to access five core university services online using controlled forms, client-side validation, and React state management.

---

## 📋 Features & Components

The application is structured around a central dashboard and navigation menu that lets students switch seamlessly between five independent service components:

1. **Main Dashboard & Responsive Navigation (`App.jsx` / `Layout.jsx`)**
   - Displays clickable service cards for quick access to all five student services.
   - Includes a responsive sidebar/navigation menu with a mobile toggle for small screens.

2. **Student Registration (`StudentRegistration.jsx`)**
   - Captures Full Name, Registration Number, Email Address, Programme, and Year of Study.
   - Validates all required fields, displays a registration confirmation summary, and resets the form upon confirmation.

3. **Appointment Booking (`AppointmentBooking.jsx`)**
   - Captures Registration Number, Department, Appointment Date, Appointment Time, and Purpose.
   - Prevents the selection of past dates and times, and displays a booking summary upon submission.

4. **Academic Document Request (`DocumentRequest.jsx`)**
   - Captures Registration Number, Document Type (radio buttons), Number of Copies, and Collection Method (Physical or Email).
   - Dynamically calculates and displays the total cost at an illustrative rate of **KSh 200 per copy**.

5. **ICT Support Request (`ICTSupport.jsx`)**
   - Captures Student Email, Problem Category (LMS, Student Portal, Internet, or Email), Priority Level (Low, Medium, High), and Problem Description.
   - Generates and displays a support ticket with a **unique reference number** and an initial status of **Pending**.

6. **University Service Feedback (`ServiceFeedback.jsx`)**
   - Captures Service Category, Satisfaction Rating (1–5), Feedback Comments, and an Anonymous Submission option.
   - Features a **live character counter**, displays a feedback summary, and shows a confirmation message after submission.

---

## 🛠️ React Concepts Demonstrated

- **Functional Components:** Modular architecture with five independent service components.
- **State Management (`useState`):** Managing form inputs, validation errors, mobile menu toggles, and simulated submission summaries.
- **Controlled Components:** Binding all text inputs, dropdowns, radio buttons, and checkboxes to React state.
- **Event Handling (`onChange`, `onSubmit`, `e.preventDefault()`):** Handling user input cleanly without triggering full-page reloads.
- **Object Spread Operator & Computed Property Names:** Updating multiple form fields dynamically through a unified `handleChange` handler.
- **Conditional Rendering:** Displaying field-level validation messages, confirmation summaries, and responsive mobile menus.
- **Responsive CSS:** Mobile-first layout adjustments for phones, tablets, and desktops.

---

## 🚀 Getting Started (Run Locally)

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd university-services
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`) in your browser.

---

## 📌 Notes

- This is a front-end component development project; all transactions, ticket IDs, and fee calculations are simulated in React state without a backend database or live payment gateway.
