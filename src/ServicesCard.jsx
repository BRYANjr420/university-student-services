import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

function ServiceCard() {
  const services = [
    {
      id: 2,
      icon: "01",
      name: "Student Registration",
      descriptions: "Register your students details and academic programme.",
      path: "/registration",
    },
    {
      id: 3,
      icon: "02",
      name: "Appointment Bookings",
      descriptions: "Schedule a meeting with a university department.",
      path: "/appointment",
    },
    {
      id: 4,
      icon: "03",
      name: "Academic Documents",
      descriptions: "Request transcripts and other academic letters.",
      path: "/document",
    },
    {
      id: 5,
      icon: "04",
      name: "ICT Support",
      descriptions: "Report LMS, portal, email and connectivity problems.",
      path: "/ict-support",
    },
    {
      id: 6,
      icon: "05",
      name: "Service Feedback",
      descriptions: "Rate university services and share suggestions.",
      path: "/feedback",
    },
  ];

  return (
    <>
      <div className="service-container">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-label">{service.icon}</div>
            <div className="card">
              <h1>{service.name}</h1>
              <p>{service.descriptions}</p>
              <div className="service-link">
                <NavLink to={service.path}>
                  <span>Access service</span> <FaArrowRight size={10}/>
                </NavLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default ServiceCard;
