"use client"
import { useParams } from 'next/navigation'
import styles, { layout } from "@/styles/style";
import { Navbar, Footer, TopBar } from "@/components"
import { servicesDetails } from "@/constants/servicesDetails";
import Image from 'next/image';
import { star, shield, send } from "@/public/assets";

const ServicePage = () => {
    const params = useParams();
    const slug = params.slug as string;
    const service = servicesDetails[slug];

    if (!service) {
        return (
            <div className="bg-primary w-full overflow-hidden min-h-screen text-white flex flex-col">
                <TopBar />
                <div className={`${styles.paddingX} ${styles.flexCenter}`}>
                    <div className={`${styles.boxWidth}`}>
                        <Navbar />
                    </div>
                </div>
                <div className={`flex-1 ${styles.flexCenter} flex-col`}>
                    <h1 className="font-poppins font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100px] leading-[75px]">
                        404
                    </h1>
                    <p className={`${styles.paragraph} text-center max-w-[470px] mt-5`}>
                        Service not found.
                    </p>
                </div>
                <div className={`bg-primary ${styles.paddingX} ${styles.flexStart}`}>
                    <div className={`${styles.boxWidth}`}>
                        <Footer />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-primary w-full overflow-hidden min-h-screen flex flex-col">
            <TopBar />
            <div className={`${styles.paddingX} ${styles.flexCenter}`}>
                <div className={`${styles.boxWidth}`}>
                    <Navbar />
                </div>
            </div>

            <div className={`bg-primary ${styles.flexStart} flex-1`}>
                <div className={`${styles.boxWidth} flex flex-col py-12 px-6`}>
                    {/* Hero Section */}
                    <section className={`flex flex-col items-center text-center mb-24 relative`}>
                        <div className="absolute z-[0] w-[50%] h-[50%] -top-20 -left-20 pink__gradient opacity-60" />
                        <div className="absolute z-[0] w-[30%] h-[30%] -top-10 right-0 blue__gradient opacity-40" />

                        <h1 className="font-poppins font-semibold xs:text-[72px] text-[48px] text-white xs:leading-[100px] leading-[75px] w-full mb-6 relative z-[5] drop-shadow-lg">
                            <span className="text-gradient">{service.title}</span>
                        </h1>
                        <p className={`${styles.paragraph} max-w-[800px] text-dimWhite text-lg leading-8`}>
                            {service.description}
                        </p>
                    </section>

                    {/* Features Grid Section */}
                    <section className="relative z-[5] mb-20">
                        <h2 className={`${styles.heading2} text-center mb-12`}>Why Choose This Service?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {service.features.map((feature, index) => (
                                <div key={index} className="feature-card p-6 rounded-[20px] transition-all duration-300 hover:bg-black-gradient-2 hover:shadow-card cursor-default border border-gray-800">
                                    <div className={`w-[64px] h-[64px] rounded-full ${styles.flexCenter} bg-dimBlue mb-4`}>
                                        <Image src={index % 2 === 0 ? star : shield} alt="icon" className="w-[50%] h-[50%] object-contain" />
                                    </div>
                                    <h3 className="font-poppins font-semibold text-white text-[20px] mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="font-poppins font-normal text-dimWhite text-[16px] leading-[26px]">
                                        {feature.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Call to Action */}
                    <section className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>
                        <div className="flex-1 flex flex-col">
                            <h2 className={styles.heading2}>Ready to get started?</h2>
                            <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
                                Take the next step in your journey with our {service.title} expert team. Contact us today to discuss your goals.
                            </p>
                        </div>
                        <div className={`${styles.flexCenter} sm:ml-10 ml-0 sm:mt-0 mt-10`}>
                            <a href="/contact-us" className={`py-4 px-6 bg-blue-gradient font-poppins font-medium text-[18px] text-primary outline-none rounded-[10px] hover:brightness-110 transition-all`}>
                                Get Started
                            </a>
                        </div>
                    </section>
                </div>
            </div>

            <div className={`bg-primary ${styles.paddingX} ${styles.flexStart}`}>
                <div className={`${styles.boxWidth}`}>
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default ServicePage;
