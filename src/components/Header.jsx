import { HiMenu, HiX } from "react-icons/hi";

function Header({ isOpen, toggleMenu}) {
  return(
    <>
      <div className="header-container">
        <div className="mobile-menu" onClick={toggleMenu}>
          {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
        </div>
        <div className="logo">
          <h1>KSU</h1>
        </div>
        <div className="heading">
          <h1>KISII UNIVERSITY</h1>
          <p>Student Service Portal</p>
        </div>
      </div>
    </>
  );
}

export default Header


