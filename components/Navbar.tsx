"use client"
import { useState } from "react";
import { close, menu } from "@/public/assets";
import { navLinks } from "@/constants";
import Image from "next/image";

const Navbar: React.FC = () => {
  const [toggle, setToggle] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const dropdowns: Record<string, { title: string; href?: string }[]> = {
    Whatweexcelin: [
      { title: "Career Adviser", },
      { title: "Professional Resume Creation", },
      { title: "Profile Marketing", },
      { title: "Technical Training", },
      { title: "Bootcamps", },
      { title: "Software Development Services", },
    ],
    services: [
      { title: "Staffing & Recruitment Services", href: "#staffing" },
      { title: "USA IT Staffing", href: "#usa-staffing" },
      { title: "Canada IT Staffing", href: "#canada-staffing" },
      { title: "Talent Acquisition", href: "#talent-acquisition" },
      { title: "QA Services", href: "#qa-services" },
      { title: "Manual Testing Services", href: "#manual-testing" },
      { title: "AUTOMATION TESTING SERVICES", href: "#automation-testing" },
      { title: "API TESTING SERVICES", href: "#api-testing" },
      { title: "MOBILE APPLICATION TESTING SERVICES", href: "#mobile-testing" },
      { title: "PERFORMANCE AND LOAD TESTING SERVICES", href: "#performance-testing" },
      { title: "Software Development Services", href: "#software-dev" },
      { title: "Website Development", href: "#website-dev" },
      { title: "Mobile Applications Development", href: "#mobile-dev" },
      { title: "CUSTOMIZED PLATFORMS", href: "#custom-platforms" },
      { title: "Cloud services", href: "#cloud-services" },
      { title: "DevOps Services", href: "#devops" },
      { title: "On-demand cloud", href: "#on-demand-cloud" },
    ],
  };

  return (
    <nav className="w-full flex py-6 justify-between items-center navbar relative z-50">
      <Image src="/assets/GrowVisaLogos.png" alt="GrowVisa" width={124} height={32} />

      {/* Desktop Menu */}
      <ul className="list-none sm:flex hidden justify-end items-center flex-1">
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`relative font-poppins font-normal cursor-pointer text-[16px] text-white ${index === navLinks.length - 1 ? "mr-0" : "mr-10"}`}
            onMouseEnter={() => setHovered(nav.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <a href={`#${nav.id}`} className="flex items-center gap-1">
              {nav.title}
              {dropdowns[nav.id] && <span className="text-xs">&#9662;</span>}
            </a>
            {hovered === nav.id && dropdowns[nav.id] && (
              <div className="absolute top-full left-0 mt-2 w-80 max-h-96 overflow-y-auto bg-gray-800 text-white text-sm rounded-lg shadow-lg z-50 animate-dropdown">
                <div className="absolute -top-2 left-4 w-3 h-3 bg-gray-800 rotate-45"></div>
                <div className="p-4 flex flex-col gap-2">
                  {dropdowns[nav.id].map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="hover:bg-gray-700 px-2 py-1 rounded transition-colors"
                    >
                      {item.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {/* Mobile Menu Toggle Button */}
      <div className="sm:hidden flex flex-1 justify-end items-center">
        <Image
          src={toggle ? close : menu}
          alt="menu"
          className="object-contain"
          width={28}
          height={28}
          onClick={() => setToggle((prev) => !prev)}
        />
      </div>

      {/* Mobile Menu Overlay & Menu */}
      {toggle && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-40 sm:hidden" onClick={() => setToggle(false)}></div>
      )}
      <div
        className={`${toggle ? "flex" : "hidden"} fixed top-0 right-0 w-3/4 h-full p-6 bg-black-gradient z-50 sm:hidden flex-col`}
      >
        <div className="flex justify-end mb-6">
          <Image
            src={close}
            alt="close"
            className="object-contain"
            width={28}
            height={28}
            onClick={() => setToggle(false)}
          />
        </div>
        <ul className="list-none flex flex-col justify-start items-start flex-1 w-full">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className="font-poppins font-normal cursor-pointer text-[16px] text-white mb-4 w-full"
            >
              <div
                className="flex justify-between items-center w-full"
                onClick={() => setMobileDropdown(mobileDropdown === nav.id ? null : nav.id)}
              >
                <a href={`#${nav.id}`} className="flex items-center gap-1">
                  {nav.title}
                  {dropdowns[nav.id] && <span className="text-xs">&#9662;</span>}
                </a>
              </div>
              {mobileDropdown === nav.id && dropdowns[nav.id] && (
                <div className="ml-4 mt-2 flex flex-col gap-2 max-h-60 overflow-y-auto">
                  {dropdowns[nav.id].map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="text-gray-300 hover:text-white text-sm block"
                    >
                      {item.title}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        @keyframes dropdown {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          50% {
            opacity: 0.5;
            transform: translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-dropdown {
          animation: dropdown 0.25s ease-in-out forwards;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
