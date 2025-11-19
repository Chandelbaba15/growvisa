"use client";
import { useState, useEffect } from "react";
import styles from "@/styles/style";
import { discount, robot } from "@/public/assets";
import GetStarted from "./GetStarted";
import Image from "next/image";

const Hero: React.FC = () => {
  const texts = [
    "GrowVisa IT Solutions",
    "Global Job Placement",
    "Career Consulting",
    "Your Gateway to a Successful Tech Career.",
  ];

  const [currentText, setCurrentText] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delayBetween = 1000;

    const fullText = texts[currentText];
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayText.length < fullText.length) {
      timer = setTimeout(() => {
        setDisplayText(fullText.substring(0, displayText.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayText.length === fullText.length) {
      timer = setTimeout(() => setIsDeleting(true), delayBetween);
    } else if (isDeleting && displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(fullText.substring(0, displayText.length - 1));
      }, deletingSpeed);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setCurrentText((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentText]);

  return (
    <section id="home" className={`flex md:flex-row flex-col ${styles.paddingY}`}>
      {/* LEFT SIDE CONTENT */}
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
        {/* Banner */}
        <div className="flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2">
          <Image src={discount} alt="discount" className="w-[32px] h-[32px]" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-white">Free</span> Consultation For Job Seekers
          </p>
        </div>

        {/* MAIN HEADING */}
        <div className="flex flex-row justify-between items-center w-full">
          <h1
            className="flex-1 font-poppins font-semibold 
            ss:text-[72px] text-[36px] sm:text-[48px] text-white 
            ss:leading-[100px] leading-[60px] sm:leading-[70px]"
          >
            Welcome to <br className="sm:block hidden" />{" "}
            <span className="text-gradient inline-block min-h-[60px] sm:min-h-[80px]">
              {displayText}
              <span className="text-white animate-pulse">|</span>
            </span>
          </h1>


        </div>

        {/* DESCRIPTION with Enhanced Animated Underline */}
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          At{" "}
          <span className="relative font-semibold text-white inline-block">
            GrowVisa IT Solutions
            {/* Glowing Animated Gradient Line */}
            <span className="absolute left-0 bottom-[-5px] w-full h-[4px] rounded-full overflow-hidden">
              <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-[length:200%_200%] animate-gradientMove blur-[1px] opacity-90 shadow-[0_0_12px_rgba(255,255,255,0.6)]"></span>
            </span>
          </span>
          , we help skilled professionals build successful international careers.
          Our team provides expert guidance on U.S.And
          job placement in the IT and tech industry, and end-to-end career
          consultation to make your overseas journey smooth and successful.
        </p>
      </div>

      {/* RIGHT SIDE IMAGE */}
      {/* <div className={`${styles.flexCenter} flex-1 flex md:my-0 my-10 relative`}>
        <Image
          src={robot}
          alt="GrowVisa IT Solutions"
          className="w-[100%] h-[100%] relative z-[5]"
        />
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full bottom-40 white__gradient" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
      </div> */}
      <div className={`${styles.flexCenter} flex-1 flex md:my-0 my-10 relative`}>
        <Image
          src="/assets/Front.png"
          alt="GrowVisa IT Solutions"
          className="w-[100%] h-[100%] relative z-[5]"
          width={600}
          height={600}
        />

        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full bottom-40 white__gradient" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
      </div>

      {/* Custom Keyframes */}
      <style jsx>{`
        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradientMove {
          animation: gradientMove 3s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
