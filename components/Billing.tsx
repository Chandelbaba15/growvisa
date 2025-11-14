"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const Timeline = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const timelineSteps = [
    {
      title: "Assessment",
      description:
        "We start by assessing the candidate's skills, interests, and career goals. This gives us an understanding of their strengths and weaknesses and identifies the best opportunities for them for successful training & placement.",
    },
    {
      title: "IT Training",
      description:
        "We provide customized IT training courses to our candidates that are designed to cater to their specific needs and career goals. Our IT training & placement programs include a wide range of topics, from programming languages to mobile/web app development to cyber security.",
    },
    {
      title: "Resume Building",
      description:
        "We help our candidates build and enhance their resumes to make them stand out in the job market. We also develop our candidate’s LinkedIn profile to highlight their USPs. Our in-house experts provide coaching on how to highlight their top-notch skills and experience effectively.",
    },
    {
      title: "Interview Preparation",
      description:
        "We offer interview preparation services to our candidates to help them ace their job interviews. Our in-house team of experts provides guidance on how to crack common interview questions, how to put their best foot-forward, and how to negotiate job offers.",
    },
    {
      title: "Placement",
      description:
        "Once our candidates have completed their IT training and are ready for placement, we work closely with our network of clients to identify the best staffing opportunities for them. We provide guidance on job applications, interview scheduling, and negotiation of job offers. We also guarantee successful employment placements within 90 days of the candidate registering with us.",
    },
    {
      title: "Ongoing Support and Relationship Management",
      description:
        "A reputable IT staffing agency continues to provide support even after the placement is made. They serve as a point of contact for any issues or concerns that may arise during the engagement. Additionally, the agency maintains regular communication to ensure both you and the IT professional are satisfied with the partnership, facilitating long-term success.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Simplified Candidate Placement Process
        </h2>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          At GrowVisa IT Solution, we follow a step-by-step process to place our candidates with relevant
          organizations. IT training & placements is one of our USP offerings to aspirant job seekers.
        </p>
      </div>

      {/* Timeline */}
      <div ref={ref} className="relative">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="relative border-l border-gray-700 sm:border-l-2"
        >
          {timelineSteps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative flex flex-col sm:flex-row items-center sm:items-start mb-12"
            >
              {/* LEFT SIDE (Desktop only) */}
              <div className="hidden sm:flex w-1/2 px-4 justify-end">
                {index % 2 === 0 && (
                  <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg border border-gray-600 w-full max-w-sm">
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-gray-300">{step.description}</p>
                  </div>
                )}
              </div>

              {/* CENTER DOT */}
              <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center z-20 -ml-5 sm:-ml-5 sm:mt-0 mt-4">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>

              {/* RIGHT SIDE */}
              <div className="w-full sm:w-1/2 px-4 mt-4 sm:mt-0">
                {index % 2 !== 0 && (
                  <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg border border-gray-600 w-full max-w-sm">
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-gray-300">{step.description}</p>
                  </div>
                )}

                {/* MOBILE: show all items on right side */}
                {index % 2 === 0 && (
                  <div className="sm:hidden bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg border border-gray-600">
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-gray-300">{step.description}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

  );
};

export default Timeline;
