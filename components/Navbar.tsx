"use client"
import { useState } from "react";
import { close, menu } from "@/public/assets";
import { navLinks, megaMenuCategories } from "@/constants";
import Image from "next/image";
import Link from "next/link";

const Navbar: React.FC = () => {
  const [toggle, setToggle] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [mobileSubDropdown, setMobileSubDropdown] = useState<string | null>(null);

  // Mega Menu Categories imported from constants
  type MegaMenuKey = keyof typeof megaMenuCategories;


  return (
    <nav className="w-full flex py-6 justify-between items-center navbar relative z-50">
      <Link href="/">
        <Image src="/assets/GrowVisaLogos.png" alt="GrowVisa" width={124} height={32} />
      </Link>

      {/* Desktop Menu */}
      <ul className="list-none sm:flex hidden justify-end items-center flex-1">
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`relative font-poppins font-normal cursor-pointer text-[16px] text-white hover:text-secondary transition-colors ${index === navLinks.length - 1 ? "mr-0" : "mr-10"}`}
            onMouseEnter={() => setHovered(nav.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {nav.id === "home" ? (
              <Link href="/" className="flex items-center gap-1 py-4">
                {nav.title}
              </Link>
            ) : nav.id === "aboutus" ? (
              <Link href="/about-us" className="flex items-center gap-1 py-4">
                {nav.title}
              </Link>
            ) : nav.id === "contact" ? (
              <Link href="/contact-us" className="flex items-center gap-1 py-4">
                {nav.title}
              </Link>
            ) : (
              <span className="flex items-center gap-1 py-4">
                {nav.title}
                {megaMenuCategories[nav.id as MegaMenuKey] && (
                  <span className={`text-xs transition-transform duration-200 inline-block ${hovered === nav.id ? 'rotate-180' : ''}`}>▼</span>
                )}
              </span>
            )}

            {/* Mega Menu Dropdown - With invisible bridge for hover */}
            {hovered === nav.id && megaMenuCategories[nav.id as MegaMenuKey] && (
              <>
                {/* Invisible bridge to connect nav item to dropdown */}
                <div className="absolute top-full left-0 w-full h-4 bg-transparent"></div>

                <div
                  className={`absolute top-[calc(100%+16px)] bg-primary rounded-[10px] shadow-2xl z-[100] animate-dropdown border border-dimBlue
                    ${nav.id === 'services'
                      ? 'right-[-400px] w-[1000px]'
                      : 'left-0 min-w-[280px]'}
                  `}
                >
                  {/* Cyan top border accent */}
                  <div className="h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent"></div>

                  <div className={`p-6 ${nav.id === 'services' ? 'grid grid-cols-5 gap-5' : ''}`}>
                    {megaMenuCategories[nav.id as MegaMenuKey].map((section, sectionIdx) => (
                      <div key={sectionIdx} className="space-y-2">
                        {/* Category Header */}
                        <h3 className="text-secondary text-[11px] font-bold tracking-wider uppercase pb-2 mb-2 border-b border-secondary/20">
                          {section.category}
                        </h3>
                        {/* Items */}
                        <ul className="space-y-0">
                          {section.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link
                                href={item.href}
                                className="block py-[6px] text-dimWhite text-[13px] hover:text-secondary transition-colors duration-150"
                              >
                                {item.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* Mobile Menu Toggle Button */}
      <div className="sm:hidden flex flex-1 justify-end items-center">
        <Image
          src={toggle ? close : menu}
          alt="menu"
          className="object-contain cursor-pointer"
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
        className={`${toggle ? "flex" : "hidden"} fixed top-0 right-0 w-[80%] max-w-[300px] h-full p-6 bg-primary z-50 sm:hidden flex-col overflow-y-auto border-l border-dimBlue`}
      >
        <div className="flex justify-between items-center mb-6">
          <Link href="/" onClick={() => setToggle(false)}>
            <Image src="/assets/GrowVisaLogos.png" alt="GrowVisa" width={100} height={26} />
          </Link>
          <Image
            src={close}
            alt="close"
            className="object-contain cursor-pointer"
            width={28}
            height={28}
            onClick={() => setToggle(false)}
          />
        </div>

        <ul className="list-none flex flex-col justify-start items-start flex-1 w-full">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className="font-poppins font-normal cursor-pointer text-[16px] text-white mb-3 w-full border-b border-dimBlue pb-3"
            >
              {nav.id === "home" ? (
                <Link href="/" className="block" onClick={() => setToggle(false)}>
                  {nav.title}
                </Link>
              ) : nav.id === "aboutus" ? (
                <Link href="/about-us" className="block" onClick={() => setToggle(false)}>
                  {nav.title}
                </Link>
              ) : nav.id === "contact" ? (
                <Link href="/contact-us" className="block" onClick={() => setToggle(false)}>
                  {nav.title}
                </Link>
              ) : megaMenuCategories[nav.id as MegaMenuKey] ? (
                <>
                  <div
                    className="flex justify-between items-center w-full"
                    onClick={() => setMobileDropdown(mobileDropdown === nav.id ? null : nav.id)}
                  >
                    <span>{nav.title}</span>
                    <span className={`text-xs text-secondary transition-transform duration-200 ${mobileDropdown === nav.id ? 'rotate-180' : ''}`}>▼</span>
                  </div>

                  {mobileDropdown === nav.id && (
                    <div className="mt-4 space-y-4">
                      {megaMenuCategories[nav.id as MegaMenuKey].map((section, sectionIdx) => (
                        <div key={sectionIdx} className="bg-black-gradient rounded-[12px] p-4 border border-gray-800">
                          {/* Category Header - Always visible */}
                          <h4 className="text-secondary text-[11px] font-bold uppercase mb-3 pb-2 border-b border-secondary/20 tracking-wider">
                            {section.category}
                          </h4>

                          {/* All Items - Always visible under category */}
                          <div className="space-y-1">
                            {section.items.map((item, itemIdx) => (
                              <Link
                                key={itemIdx}
                                href={item.href}
                                className="flex items-center gap-2 text-dimWhite text-[14px] hover:text-secondary py-2 px-2 rounded-lg hover:bg-white/5 transition-all duration-200"
                                onClick={() => setToggle(false)}
                              >
                                <span className="w-1 h-1 bg-secondary/50 rounded-full"></span>
                                {item.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <span>{nav.title}</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        @keyframes dropdown {
          0% {
            opacity: 0;
            transform: translateY(-8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-dropdown {
          animation: dropdown 0.15s ease-out forwards;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
