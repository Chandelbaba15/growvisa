import { card } from "@/public/assets";
import styles, { layout } from "@/styles/style";
import Button from "./Button";
import Image from "next/image";
const CardDeal: React.FC = () => (
  <section className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        Step Into a Better Career <br className="sm:block hidden" /> Path With Guidance.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
        GrowVisa helps you enhance your professional profile through expert resume creation, profile marketing, and technical training — all designed to increase your chances of getting hired faster.
      </p>
      {/* <Button styles="mt-10" /> */}
    </div>
    {/* <div className={layout.sectionImg}>
      <Image src={card} alt="card" className="w-[100%] h-[100%]" />
    </div> */}
    <div className={layout.sectionImg}>
      <Image
        src="/assets/M1Image.png"
        alt="GrowVisa Middle Image"
        className="w-[100%] h-[90%]  rounded-[40px]"
        width={500}
        height={100}
      />
    </div>


  </section>
);

export default CardDeal;
