"use client"
import styles from "@/styles/style";
import { Navbar, Footer, TopBar } from "@/components"
import Image from 'next/image';
import { star, shield, send } from "@/public/assets";
import Link from 'next/link';

const AboutUsPage = () => {
    const whyUsPoints = [
        {
            icon: star,
            title: "Guaranteed Placement",
            description: "We don't just train you – we guarantee your placement in top IT companies across USA and Canada."
        },
        {
            icon: shield,
            title: "Real-World Projects",
            description: "Work on live projects that mirror actual industry scenarios. Build a portfolio that impresses employers."
        },
        {
            icon: send,
            title: "Expert Mentorship",
            description: "Learn from industry veterans who bring years of real-world experience to every session."
        },
        {
            icon: star,
            title: "Flexible Learning",
            description: "Choose between online and offline classes. Learn at your own pace with our flexible schedules."
        }
    ];

    const howWeDoIt = [
        {
            number: "01",
            title: "Critical Thinking Training",
            description: "Develop problem-solving skills through our structured training programs designed for the tech industry."
        },
        {
            number: "02",
            title: "Live Project Experience",
            description: "Work on real client projects to gain hands-on experience that employers value most."
        },
        {
            number: "03",
            title: "Mock Interviews",
            description: "Multiple rounds of mock interviews until you're fully prepared to ace any technical interview."
        },
        {
            number: "04",
            title: "Complete Career Support",
            description: "From resume building to salary negotiation – we support you at every step of your career journey."
        }
    ];

    const whyDifferent = [
        "Guaranteed placement in top IT companies",
        "Work on real-world industry projects",
        "Develop problem-solving and critical thinking skills",
        "Flexible online and offline learning options",
        "Comprehensive interview preparation with mock rounds",
        "Best-in-class post-training support",
        "Career guidance from industry experts"
    ];

    return (
        <div className="bg-primary w-full overflow-hidden min-h-screen flex flex-col">
            {/* Top Bar with Email and LinkedIn */}
            <TopBar />
            <div className={`${styles.paddingX} ${styles.flexCenter}`}>
                <div className={`${styles.boxWidth}`}>
                    <Navbar />
                </div>
            </div>

            <div className={`bg-primary ${styles.flexStart} flex-1`}>
                <div className={`${styles.boxWidth} flex flex-col py-12 px-6`}>

                    {/* Hero Section */}
                    <section className="relative mb-20 text-center">
                        <div className="absolute z-[0] w-[60%] h-[60%] -top-20 left-1/2 -translate-x-1/2 pink__gradient opacity-50" />
                        <div className="absolute z-[0] w-[40%] h-[40%] -top-10 right-0 blue__gradient opacity-40" />

                        <div className="relative z-[5]">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-secondary/20 to-transparent px-6 py-2 rounded-full mb-8 border border-secondary/30">
                                <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                                <span className="text-secondary text-[14px] font-medium uppercase tracking-wider">About GrowVisa</span>
                            </div>

                            <h1 className="font-poppins font-bold text-[42px] md:text-[62px] lg:text-[72px] text-white leading-tight mb-6">
                                About <span className="text-gradient">Us</span>
                            </h1>

                            <p className={`${styles.paragraph} max-w-[900px] mx-auto text-dimWhite text-[17px] md:text-[19px] leading-8`}>
                                At <span className="text-white font-semibold">GrowVisa</span>, we don't simply teach. We are grooming the next era of IT experts.
                                Our hands-on approach and real-world projects ensure you gain skills that employers truly value.
                                Join us to enhance your career and secure your future in the technology industry!
                            </p>

                            <div className="mt-8 inline-block bg-gradient-to-r from-secondary/20 via-secondary/10 to-secondary/20 px-8 py-4 rounded-[16px] border border-secondary/30">
                                <p className="text-white text-[18px] font-medium">
                                    🎯 Unlock your potential with a <span className="text-gradient font-bold">guaranteed placement</span>
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Our Mission Section */}
                    <section className="relative z-[5] mb-20">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <span className="text-secondary text-[13px] font-semibold tracking-widest uppercase mb-4 block">Our Mission</span>
                                <h2 className="font-poppins font-semibold text-[32px] md:text-[40px] text-white mb-6 leading-tight">
                                    Why Choose <span className="text-gradient">Ordinary</span> Education?
                                </h2>
                                <p className="text-dimWhite text-[16px] leading-8 mb-6">
                                    When the path to success is clear, why settle for less? Our courses come with a
                                    <span className="text-secondary font-semibold"> placement guarantee</span>, giving you the confidence to pursue your goals.
                                    With flexible online and offline lessons, you can learn at your own pace while participating in meaningful projects.
                                </p>
                                <p className="text-dimWhite text-[16px] leading-8">
                                    Start your journey with us today! Grow your career with professional IT services. Beyond education,
                                    <span className="text-white font-semibold"> GrowVisa</span> provides complete IT solutions to suit your needs.
                                </p>
                            </div>
                            <div className="bg-black-gradient-2 rounded-[24px] p-8 border border-gray-800">
                                <h3 className="text-white font-semibold text-[20px] mb-6">Our Services Include:</h3>
                                <ul className="space-y-4">
                                    {["Website Development", "Digital Marketing", "AI-Powered Marketing", "SEO Optimization", "Brand Recognition Management", "Career Consulting"].map((service, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-dimWhite">
                                            <span className="w-2 h-2 bg-secondary rounded-full"></span>
                                            {service}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Why Us Section */}
                    <section className="relative z-[5] mb-20">
                        <div className="text-center mb-12">
                            <span className="text-secondary text-[13px] font-semibold tracking-widest uppercase mb-4 block">Why GrowVisa</span>
                            <h2 className="font-poppins font-semibold text-[32px] md:text-[40px] text-white mb-4">
                                Why <span className="text-gradient">Us?</span>
                            </h2>
                            <p className="text-dimWhite text-[16px] max-w-[600px] mx-auto">
                                You need to upgrade your skill set to land a high-paying job. GrowVisa's training curriculum helps you acquire competitive skills and techniques to stay ahead in the job market.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {whyUsPoints.map((point, index) => (
                                <div
                                    key={index}
                                    className="group bg-black-gradient-2 rounded-[20px] p-6 border border-gray-800 hover:border-secondary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/10 text-center"
                                >
                                    <div className={`w-[60px] h-[60px] rounded-full ${styles.flexCenter} bg-dimBlue mb-5 mx-auto group-hover:bg-secondary/20 transition-all duration-300`}>
                                        <Image
                                            src={point.icon}
                                            alt={point.title}
                                            className="w-[50%] h-[50%] object-contain"
                                        />
                                    </div>
                                    <h3 className="font-poppins font-semibold text-white text-[18px] mb-3 group-hover:text-secondary transition-colors duration-300">
                                        {point.title}
                                    </h3>
                                    <p className="font-poppins font-normal text-dimWhite text-[14px] leading-[24px]">
                                        {point.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* How We Do It Section */}
                    <section className="relative z-[5] mb-20">
                        <div className="text-center mb-12">
                            <span className="text-secondary text-[13px] font-semibold tracking-widest uppercase mb-4 block">Our Process</span>
                            <h2 className="font-poppins font-semibold text-[32px] md:text-[40px] text-white mb-4">
                                How We <span className="text-gradient">Do It</span>
                            </h2>
                            <p className="text-dimWhite text-[16px] max-w-[600px] mx-auto">
                                Develop critical-thinking skills with our training program. We train you on live projects, conduct hackathons, and organize career-boosting events.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {howWeDoIt.map((step, index) => (
                                <div
                                    key={index}
                                    className="group relative bg-black-gradient-2 rounded-[20px] p-8 border border-gray-800 hover:border-secondary/40 transition-all duration-500"
                                >
                                    <div className="absolute -top-4 -left-4 w-14 h-14 bg-blue-gradient rounded-full flex items-center justify-center font-poppins font-bold text-primary text-[18px]">
                                        {step.number}
                                    </div>
                                    <div className="ml-6">
                                        <h3 className="font-poppins font-semibold text-white text-[20px] mb-3 group-hover:text-secondary transition-colors duration-300">
                                            {step.title}
                                        </h3>
                                        <p className="font-poppins font-normal text-dimWhite text-[15px] leading-[26px]">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Why We're Different Section */}
                    <section className="relative z-[5] mb-20">
                        <div className="bg-gradient-to-r from-secondary/10 via-primary to-secondary/10 rounded-[24px] p-8 md:p-12 border border-secondary/20">
                            <div className="grid md:grid-cols-2 gap-10 items-center">
                                <div>
                                    <span className="text-secondary text-[13px] font-semibold tracking-widest uppercase mb-4 block">What Sets Us Apart</span>
                                    <h2 className="font-poppins font-semibold text-[28px] md:text-[36px] text-white mb-6 leading-tight">
                                        Why We're <span className="text-gradient">Different</span>
                                    </h2>
                                    <p className="text-dimWhite text-[15px] leading-7 mb-6">
                                        "Joining GrowVisa comes with a bunch of great perks! Get a guaranteed placement, work on real projects,
                                        develop awesome problem-solving skills and choose between online and offline classes. Plus, we've got your back with
                                        complete interview preparation - mock rounds till you are prepared. We have the best post-training support.
                                        It's your ticket to a successful and invoking journey into the world of IT. Come learn and grow with us!"
                                    </p>
                                </div>
                                <div className="space-y-3">
                                    {whyDifferent.map((point, idx) => (
                                        <div key={idx} className="flex items-center gap-3 bg-primary/50 rounded-[12px] px-5 py-3 border border-gray-800">
                                            <div className="w-6 h-6 bg-blue-gradient rounded-full flex items-center justify-center flex-shrink-0">
                                                <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <span className="text-white text-[14px]">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Stats Section */}
                    <section className="relative z-[5] mb-20">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { number: "100+", label: "Students Placed" },
                                { number: "10+", label: "Partner Companies" },
                                { number: "95%", label: "Success Rate" },
                                { number: "24/7", label: "Support Available" }
                            ].map((stat, idx) => (
                                <div key={idx} className="bg-black-gradient-2 rounded-[20px] p-6 text-center border border-gray-800">
                                    <div className="text-[36px] md:text-[48px] font-bold text-gradient mb-2">{stat.number}</div>
                                    <p className="text-dimWhite text-[14px]">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Join Us CTA */}
                    <section className={`${styles.flexCenter} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>
                        <div className="flex-1 flex flex-col">
                            <h2 className="font-poppins font-semibold text-[28px] md:text-[40px] text-white leading-tight">
                                Ready to <span className="text-gradient">Join Us?</span>
                            </h2>
                            <p className={`${styles.paragraph} max-w-[500px] mt-5`}>
                                Take the first step towards a successful IT career. Join GrowVisa today and unlock your true potential with guaranteed placement support!
                            </p>
                        </div>
                        <div className={`${styles.flexCenter} sm:ml-10 ml-0 sm:mt-0 mt-10 flex-col sm:flex-row gap-4`}>
                            <a
                                href="mailto:info@growvisas.com"
                                className="py-4 px-8 bg-blue-gradient font-poppins font-medium text-[18px] text-primary outline-none rounded-[10px] hover:brightness-110 hover:scale-105 transition-all duration-300"
                            >
                                Contact Us
                            </a>
                            <Link
                                href="/referral-program"
                                className="py-4 px-8 border-2 border-secondary font-poppins font-medium text-[18px] text-secondary outline-none rounded-[10px] hover:bg-secondary hover:text-primary transition-all duration-300"
                            >
                                Refer & Earn
                            </Link>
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

export default AboutUsPage;
