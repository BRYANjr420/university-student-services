import ServiceCard from "../ServicesCard";

function Dashboard() {
  return (
    <>
      <div className="welcome">
        <h1>Welcome, Student!</h1>
        <p>Access your university services in one place.</p>
      </div>
      <h1 className="service-title">Available Services</h1>
      <ServiceCard />
    </>
  );
}

export default Dashboard
