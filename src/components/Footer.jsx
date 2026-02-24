import React from "react";
import { HashLink } from "react-router-hash-link";

function Footer() {
  return (
    <footer className="w-auto h-16 flex justify-between items-center border border-gray-400 rounded-2xl mx-4 mb-4">
      <div className="mx-2  text-gray-600 md:mx-10 md:text-xl">
        <h2>©2026 Krittiphong Chomphuphon</h2>
      </div>
      <div className="w-auto md:mr-4">
        <ul className="w-full h-full flex  items-center gap-2 mr-2">
          <li className="w-8 h-8 rounded-lg bg-gray-200 flex items-center justify-center">
            <HashLink smooth to="/about#contact-form">
              <img
                src="https://www.svgrepo.com/show/511921/email-1573.svg"
                alt="email"
                className="w-7 h-7"
              />
            </HashLink>
          </li>
          <li className="w-8 h-8 rounded-lg bg-gray-200 flex items-center justify-center">
            <a
              href="https://www.linkedin.com/in/krittiphong-cpp/"
              target="_blank"
            >
              <img
                src="https://www.svgrepo.com/show/494312/linkedin-rounded.svg"
                alt="linkedin"
                className="w-6 h-6"
              />
            </a>
          </li>
          <li className="w-8 h-8 rounded-lg bg-gray-200 flex items-center justify-center">
            <a href="https://github.com/krittiphong-45" target="_blank">
              <img
                src="https://www.svgrepo.com/show/512317/github-142.svg"
                alt="github"
                className="w-6 h-6"
              />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
