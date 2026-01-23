"use client"
import styles from "@/styles/style";
import { Navbar, Footer, TopBar } from "@/components"
import Image from 'next/image';
import { star, shield, send } from "@/public/assets";

const ReferralProgramPage = () => {
    const referralSteps = [
        {
            icon: send,
            title: "Easy Referral",
            description: "Share your unique referral link or contact details of your referrals with us. It's simple and takes just a few seconds."
        },
        {
            icon: star,
            title: "Successful Placement",
            description: "Earn rewards when your referred candidate gets placed in a reputed IT job. We celebrate every success together."
        },
        {
            icon: shield,
            title: "Unlimited Earnings",
            description: "Refer as many people as you want and increase your rewards. There's no cap on how much you can earn."
        },
        {
            icon: star,
            title: "Transparent Process",
            description: "We keep you updated every step of the way. Track your referrals and rewards in real-time."
        }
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
                                <span className="text-secondary text-[14px] font-medium uppercase tracking-wider">Earn While You Refer</span>
                            </div>

                            <h1 className="font-poppins font-bold text-[42px] md:text-[62px] lg:text-[72px] text-white leading-tight mb-6">
                                Refer & <span className="text-gradient">Earn Program</span>
                            </h1>

                            <p className={`${styles.paragraph} max-w-[800px] mx-auto text-dimWhite text-[17px] md:text-[19px] leading-8`}>
                                At <span className="text-white font-semibold">GrowVisa</span>, we believe great talent deserves great rewards.
                                Invite your friends and colleagues to join our network and earn exciting incentives when they
                                successfully secure a job through our recruitment services in the <span className="text-secondary">USA</span> and <span className="text-secondary">Canada</span>.
                            </p>
                        </div>
                    </section>

                    {/* How It Works Section */}
                    <section className="relative z-[5] mb-20">
                        <div className="text-center mb-12">
                            <h2 className="font-poppins font-semibold text-[32px] md:text-[40px] text-white mb-4">
                                How It <span className="text-gradient">Works</span>
                            </h2>
                            <p className="text-dimWhite text-[16px] max-w-[500px] mx-auto">
                                Four simple steps to start earning with GrowVisa's referral program
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {referralSteps.map((step, index) => (
                                <div
                                    key={index}
                                    className="group relative bg-black-gradient-2 rounded-[24px] p-8 border border-gray-800 hover:border-secondary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/10"
                                >
                                    {/* Step Number */}
                                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-blue-gradient rounded-full flex items-center justify-center font-poppins font-bold text-primary text-[18px]">
                                        {index + 1}
                                    </div>

                                    {/* Icon */}
                                    <div className={`w-[70px] h-[70px] rounded-full ${styles.flexCenter} bg-dimBlue mb-6 group-hover:bg-secondary/20 transition-all duration-300`}>
                                        <Image
                                            src={step.icon}
                                            alt={step.title}
                                            className="w-[50%] h-[50%] object-contain"
                                        />
                                    </div>

                                    <h3 className="font-poppins font-semibold text-white text-[22px] mb-4 group-hover:text-secondary transition-colors duration-300">
                                        {step.title}
                                    </h3>
                                    <p className="font-poppins font-normal text-dimWhite text-[15px] leading-[28px]">
                                        {step.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Benefits Highlight */}
                    <section className="relative z-[5] mb-20">
                        <div className="bg-gradient-to-r from-secondary/10 via-primary to-secondary/10 rounded-[24px] p-8 md:p-12 border border-secondary/20">
                            <div className="grid md:grid-cols-3 gap-8 text-center">
                                <div className="space-y-2">
                                    <div className="text-[48px] font-bold text-gradient">$200</div>
                                    <p className="text-dimWhite text-[14px]">Average Reward Per Referral</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-[48px] font-bold text-gradient">100%</div>
                                    <p className="text-dimWhite text-[14px]">Transparent Process</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-[48px] font-bold text-gradient">∞</div>
                                    <p className="text-dimWhite text-[14px]">Unlimited Referrals</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Contact CTA Section */}
                    <section className="relative z-[5] mb-10">
                        <div className="bg-black-gradient-2 rounded-[24px] p-8 md:p-12 border border-gray-800 text-center">
                            <div className="max-w-[700px] mx-auto">
                                <h2 className="font-poppins font-semibold text-[28px] md:text-[36px] text-white mb-6">
                                    Ready to Start <span className="text-gradient">Earning?</span>
                                </h2>

                                <p className="text-dimWhite text-[16px] mb-8 leading-7">
                                    For referrals, kindly email us with the details of the candidate you'd like to refer.
                                    Our team will guide you through the process.
                                </p>

                                {/* Email Box */}
                                <div className="inline-flex items-center gap-4 bg-primary rounded-[16px] px-8 py-5 border border-secondary/30 mb-8">
                                    <div className="w-12 h-12 bg-blue-gradient rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                        </svg>
                                    </div>
                                    <div className="text-left">
                                        <p className="text-dimWhite text-[12px] uppercase tracking-wider mb-1">Email Us At</p>
                                        <a
                                            href="mailto:info@growvisa.com"
                                            className="text-secondary text-[18px] md:text-[20px] font-semibold hover:text-white transition-colors"
                                        >
                                            info@growvisa.com
                                        </a>
                                    </div>
                                </div>

                                <p className="text-white text-[18px] font-medium">
                                    Start referring today and grow with <span className="text-gradient font-bold">GrowVisa!</span>
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Bottom CTA */}
                    <section className={`${styles.flexCenter} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>
                        <div className="flex-1 flex flex-col">
                            <h2 className="font-poppins font-semibold text-[24px] md:text-[32px] text-white leading-tight">
                                Have Questions?
                            </h2>
                            <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
                                Our team is ready to help you understand the referral process and maximize your earnings. Reach out to us today!
                            </p>
                        </div>
                        <div className={`${styles.flexCenter} sm:ml-10 ml-0 sm:mt-0 mt-10`}>
                            <a
                                href="mailto:info@growvisa.com"
                                className="py-4 px-8 bg-blue-gradient font-poppins font-medium text-[18px] text-primary outline-none rounded-[10px] hover:brightness-110 hover:scale-105 transition-all duration-300"
                            >
                                Contact Us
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

export default ReferralProgramPage;
