import { useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';

function Navbar() {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <nav className=" min-w-dvh h-16 border border-gray-400 rounded-2xl mx-4 font-serif max-md:min-w-0 ">
      <ul className="w-full h-full flex justify-between items-center max-md:justify-evenly">
        <li className="ml-8 w-[20%] h-full  flex items-center  max-md:ml-0 ">
          <h2 className="text-2xl font-extrabold">KRIT</h2>
        </li>
        <ul className="w-[40%] h-full flex justify-around items-center text-xl max-md:hidden">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/project">Project</Link>
          </li>
          <li>
            <a href="https://drive.google.com/file/d/1AZaKYKI-diJU9ZCc2LMU9A63G_vHINrj/view?usp=sharing" target="_blank">Resume</a>
          </li>
        </ul>
        <ul className="w-[20%] h-full flex justify-evenly items-center mr-8 max-md:w-[45%]  max-md:mr-0">
          <li className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
            <HashLink smooth to="/about#contact-form">
              <img
                src="https://www.svgrepo.com/show/511921/email-1573.svg"
                alt="email"
                className="w-7 h-7"
              />
            </HashLink>
          </li>
          <li className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
            <a
              href="https://www.linkedin.com/in/krittiphong-cpp/"
              target="_blank"
            >
              <img
                src="https://www.svgrepo.com/show/494312/linkedin-rounded.svg"
                alt="linkedin"
                className="w-7 h-7"
              />
            </a>
          </li>
          <li className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
            <a href="https://github.com/krittiphong-45" target="_blank">
              <img
                src="https://www.svgrepo.com/show/512317/github-142.svg"
                alt="github"
                className="w-7 h-7"
              />
            </a>
          </li>
        </ul>
        {/* A responsive drop-down menu for the navigation bar on mobile devices*/}
        <ul className="w-[15%] h-[90%] flex items-center text-lg md:hidden ">
          <button onClick={handleClick} className="relative">
            <img
              src="https://www.svgrepo.com/show/374767/picklist-type.svg"
              alt="dropdown"
            />
            {open && (
              <ul className=" absolute top-13 right-0 z-20  bg-gray-950 border border-gray-600 rounded-lg px-8 py-5 shadow-2xl flex flex-col gap-2 font-serif text-white">
                <li className=" hover:bg-gray-800">
                  <Link to="/">Home</Link>
                </li>
                <li className=" hover:bg-gray-800">
                  <Link to="/about">About</Link>
                </li>
                <li className=" hover:bg-gray-800">
                  <Link to="/project">Project</Link>
                </li>
                <li className=" hover:bg-gray-800">
                  <a href="https://drive.google.com/file/d/1AZaKYKI-diJU9ZCc2LMU9A63G_vHINrj/view?usp=sharing" target="_blank">Resume</a>
                </li>
              </ul>
            )}
          </button>
        </ul>
      </ul>
    </nav>
  );
}

export default Navbar;
