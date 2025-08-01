import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="w-full h-[70pvh] flex justify-between items-center text-white px-4 gap-5 ">
      <div className="w-full h-[70px] gap-6 flex items-center justify-between ">
        <h2 className="font-primary font-bold text-2xl ml-15">
          Frontier <br/>
          
          <span className="font-light text-white text-xl">
              Law Firm
          </span>
        
        </h2>
        <ul className="flex items-center justify-center gap-10 font-secondary">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="shop">Shop</NavLink>
          </li>
          <li>
            <NavLink to="about">About</NavLink>
          </li>
          <li>
            <NavLink to="contactus">Contact Us</NavLink>
          </li>
        </ul>
        <input
          type="Free Consultation"
          placeholder="Free Consultation"
          className=" w-[250px] h-[30px]  border-2 border-green-100 rounded-md ml-7 padding-"
        />
      </div>
    </nav>
  );
}

export default Navbar;
