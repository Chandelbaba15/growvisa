import styles, { layout } from "@/styles/style";
import { features } from "@/constants"; // you can update features in constants.ts accordingly
import Button from "./Button";
import Image from "next/image";
import { FeatredCardProps } from "@types";

// Feature Card Component
const FeaturesCard: React.FC<FeatredCardProps> = ({ icon, title, content, index }) => (
  <div
    className={`flex flex-row p-6 rounded-[20px] ${index !== features.length - 1 ? "mb-6" : "mb-0"
      } feature-card bg-[#1f1f2e] hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-300`}
  >
    <div
      className={`w-[64px] h-[64px] rounded-full bg-dimBlue ${styles.flexCenter}`}
    >
      <Image src={icon} alt="icon" className="w-[50%] h-[50%] object-contain" />
    </div>
    <div className="flex-1 flex flex-col ml-3">
      <h4 className="font-poppins font-semibold text-white text-[18px] leading-[24px]">
        {title}
      </h4>
      <p className="font-poppins font-normal text-dimWhite text-[16px] leading-[24px]">
        {content}
      </p>
    </div>
  </div>
);

// Main Business Section
const Business: React.FC = () => (
  <section id="features" className={`${layout.section}`}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        You focus on your dreams, <br className="sm:block hidden" />
        We’ll get you your dream job.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
        At <span className="text-white font-semibold">GrowVisa IT Solutions</span>, we
        provide a unique journey for IT professionals. From resume building and skill
        enhancement to landing your dream job, we cover it all. Our training is
        designed to match current market needs, keeping you up-to-date with the latest
        trends and making you the top candidate for recruiters.
      </p>
      {/* <Button styles="mt-10" /> */}
    </div>

    <div className={`${layout.sectionImg} flex-col`}>
      {features.map((feature, index) => (
        <FeaturesCard key={feature.id} {...feature} index={index} />
      ))}
    </div>
  </section>
);

export default Business;
