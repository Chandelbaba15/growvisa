"use client";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";

const TopBar: React.FC = () => {
    return (
        <div className="w-full bg-gradient-to-r from-[#00040f] via-[#0a1628] to-[#00040f] border-b border-dimBlue/30">
            <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-16">
                <div className="flex justify-between items-center py-2">
                    {/* Left Section - Email & Phone */}
                    <div className="flex items-center gap-4 sm:gap-6">
                        {/* Email */}
                        <a
                            href="mailto:info@growvisas.com"
                            className="flex items-center gap-2 text-dimWhite hover:text-secondary transition-colors duration-200 group"
                        >
                            <FiMail className="text-secondary text-[14px] group-hover:scale-110 transition-transform" />
                            <span className="font-poppins text-[12px] sm:text-[13px] hidden xs:inline">
                                info@growvisas.com
                            </span>
                        </a>

                        {/* Divider */}
                        <span className="hidden sm:block w-[1px] h-4 bg-dimBlue/50"></span>

                        {/* Phone */}
                        <a
                            className="flex items-center gap-2 text-dimWhite hover:text-secondary transition-colors duration-200 group"
                        >
                            <FiPhone className="text-secondary text-[14px] group-hover:scale-110 transition-transform" />
                            <span className="font-poppins text-[12px] sm:text-[13px] hidden xs:inline">
                                +1 210-940-9370
                            </span>
                        </a>
                    </div>

                    {/* Right Section - LinkedIn */}
                    <a
                        href="https://www.linkedin.com/company/growvisa-it-solutions/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-dimWhite hover:text-secondary transition-colors duration-200 group"
                    >
                        <span className="font-poppins text-[12px] sm:text-[13px] hidden sm:inline">
                            Connect with us
                        </span>
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                            <FaLinkedinIn className="text-secondary text-[12px]" />
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
