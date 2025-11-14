import styles from "@/styles/style";

const CTA: React.FC = () => (
  <section
    className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} sm:flex-row flex-col bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-[20px] shadow-lg`}
  >
    <div className="flex-1 flex flex-col">
      {/* Gradient & Animated Heading */}
      <h2
        className={`${styles.heading2} bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400 animate-gradient-x`}
      >
        Discover Our Solutions Today!
      </h2>

      {/* Paragraph with subtle hover */}
      <p
        className={`${styles.paragraph} max-w-[470px] mt-5 text-gray-200 transition-all duration-300 hover:text-pink-400 hover:scale-105`}
      >
        GrowVisa helps skilled professionals build successful IT careers.
        We provide expert consulting, tech staffing, and career preparation tailored to your goals.
        Our team guides you through every step — from skill enhancement to job placement.
        With GrowVisa, your career growth becomes simple and achievable.            </p>
    </div>

    {/* Tailwind animation for gradient */}
    <style jsx>{`
      @keyframes gradient-x {
        0%, 100% {
          background-position: 0% 50%;
        }
        50% {
          background-position: 100% 50%;
        }
      }
      .animate-gradient-x {
        background-size: 200% 200%;
        animation: gradient-x 5s ease infinite;
      }
    `}</style>
  </section>
);

export default CTA;
