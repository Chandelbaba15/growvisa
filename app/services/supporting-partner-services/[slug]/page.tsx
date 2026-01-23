"use client"
import { useParams } from 'next/navigation'
import styles from "@/styles/style";
import { Navbar, Footer, TopBar } from "@/components"
import { servicesDetails } from "@/constants/servicesDetails";
import Image from 'next/image';
import Link from 'next/link';
import { star, shield } from "@/public/assets";

// All items in SUPPORTING PARTNER SERVICES category
const categoryItems = [
    { title: "30+ Resume and CV Templates", slug: "resume-cv-templates" },
    { title: "Cover Letter Examples", slug: "cover-letter-examples" },
    { title: "Sample Resumes", slug: "sample-resumes" },
    { title: "LinkedIn Resume Builder", slug: "linkedin-resume-builder" },
    { title: "Resume/CV Builder", slug: "resume-cv-builder" },
    { title: "International CV & Resume", slug: "international-cv-resume" },
];

const SupportingPartnerServicePage = () => {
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

                    {/* Category Header */}
                    <section className="relative mb-8">
                        <div className="absolute z-[0] w-[40%] h-[40%] -top-10 -left-10 pink__gradient opacity-50" />
                        <div className="absolute z-[0] w-[25%] h-[25%] -top-5 right-0 blue__gradient opacity-30" />

                        <div className="relative z-[5]">
                            <span className="text-secondary text-[13px] font-semibold tracking-widest uppercase mb-3 block">
                                SUPPORTING PARTNER SERVICES
                            </span>
                            <div className="h-[2px] w-[80px] bg-gradient-to-r from-secondary to-transparent mb-6" />
                        </div>
                    </section>

                    {/* Main Content Layout */}
                    <div className="flex flex-col lg:flex-row gap-10 relative z-[5]">

                        {/* Sidebar Navigation */}
                        <aside className="lg:w-[300px] flex-shrink-0">
                            <div className="sticky top-6 bg-black-gradient-2 rounded-[20px] p-6 border border-gray-800">
                                <h3 className="text-white font-poppins font-semibold text-[18px] mb-5 pb-3 border-b border-gray-700">
                                    All Services
                                </h3>
                                <nav className="space-y-1">
                                    {categoryItems.map((item) => (
                                        <Link
                                            key={item.slug}
                                            href={`/services/supporting-partner-services/${item.slug}`}
                                            className={`block py-3 px-4 rounded-lg text-[14px] font-poppins transition-all duration-300 
                                                ${slug === item.slug
                                                    ? 'bg-gradient-to-r from-secondary/20 to-transparent text-secondary font-medium border-l-3 border-secondary'
                                                    : 'text-dimWhite hover:text-white hover:bg-white/5'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                {slug === item.slug && (
                                                    <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse" />
                                                )}
                                                {item.title}
                                            </span>
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <div className="flex-1">
                            {/* Title & Description */}
                            <section className="mb-12">
                                <h1 className="font-poppins font-semibold text-[36px] md:text-[48px] text-white leading-tight mb-6">
                                    <span className="text-gradient">{service.title}</span>
                                </h1>
                                <p className={`${styles.paragraph} text-dimWhite text-[16px] md:text-[18px] leading-8 max-w-[800px]`}>
                                    {service.description}
                                </p>
                            </section>

                            {/* Features Grid */}
                            <section className="mb-12">
                                <h2 className="font-poppins font-semibold text-[24px] md:text-[28px] text-white mb-8">
                                    Why Choose This Service?
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {service.features.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="feature-card p-6 rounded-[20px] transition-all duration-300 hover:bg-black-gradient-2 hover:shadow-card cursor-default border border-gray-800 group hover:border-secondary/30"
                                        >
                                            <div className={`w-[56px] h-[56px] rounded-full ${styles.flexCenter} bg-dimBlue mb-4 group-hover:bg-secondary/20 transition-colors duration-300`}>
                                                <Image
                                                    src={index % 2 === 0 ? star : shield}
                                                    alt="icon"
                                                    className="w-[50%] h-[50%] object-contain"
                                                />
                                            </div>
                                            <h3 className="font-poppins font-semibold text-white text-[18px] mb-3 group-hover:text-secondary transition-colors duration-300">
                                                {feature.title}
                                            </h3>
                                            <p className="font-poppins font-normal text-dimWhite text-[15px] leading-[26px]">
                                                {feature.content}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Call to Action */}
                            <section className={`${styles.flexCenter} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>
                                <div className="flex-1 flex flex-col">
                                    <h2 className="font-poppins font-semibold text-[24px] md:text-[32px] text-white leading-tight">
                                        Ready to get started?
                                    </h2>
                                    <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
                                        Take the next step in your journey with our {service.title} expert team. Contact us today to discuss your goals.
                                    </p>
                                </div>
                                <div className={`${styles.flexCenter} sm:ml-10 ml-0 sm:mt-0 mt-10`}>
                                    <a
                                        href="/contact-us"
                                        className="py-4 px-8 bg-blue-gradient font-poppins font-medium text-[18px] text-primary outline-none rounded-[10px] hover:brightness-110 hover:scale-105 transition-all duration-300"
                                    >
                                        Get Started
                                    </a>
                                </div>
                            </section>
                        </div>
                    </div>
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

export default SupportingPartnerServicePage;
