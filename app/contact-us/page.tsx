"use client";

import { useState } from "react";
import styles, { layout } from "@/styles/style";
import { Navbar, Footer, TopBar } from "@/components";
import { FiMail, FiPhone, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

const ContactUs = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        city: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    // GOOGLE SCRIPT WEB APP URL
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmJktJMtLaSJL3Utq6b716iHmbYtgH3z0KJO142WkgqdR2N42XobIzAOV5XZqDJnc-/exec";

    // NOTE: User asked to implement it for *their* sheet. I cannot generate the URL for them. I will use a placeholder and instruct them.
    // However, to make the code compile and run without immediate errors (though it won't work), I'll handle the empty case.

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.firstName.trim()) newErrors.firstName = "First Name is required";
        if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Invalid email address";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (formData.phone.length !== 10) {
            newErrors.phone = "Phone number must be exactly 10 digits";
        }

        if (!formData.city.trim()) newErrors.city = "City is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => {
                const newErr = { ...prev };
                delete newErr[name];
                return newErr;
            });
        }
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Allow only numbers and max 10 digits
        const value = e.target.value.replace(/\D/g, "");
        if (value.length <= 10) {
            setFormData(prev => ({ ...prev, phone: value }));
            if (errors.phone) {
                setErrors(prev => {
                    const newErr = { ...prev };
                    delete newErr.phone;
                    return newErr;
                });
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsSubmitting(true);
        setStatus("idle");

        // Format data for submission (add +1 to phone)
        const submissionData = {
            ...formData,
            phone: `+1${formData.phone}`
        };

        try {
            // Check if user is using the spreadsheet URL instead of the script URL
            if (GOOGLE_SCRIPT_URL.includes("docs.google.com/spreadsheets")) {
                alert("Incorrect URL! You pasted the 'Spreadsheet URL'. You need the 'Web App URL' from the Deploy menu in Apps Script. Please follow the instructions to get the correct URL starting with 'script.google.com'.");
                setStatus("error");
                setIsSubmitting(false);
                return;
            }

            // We need the ACTUAL URL. For now, we simulate a delay if URL is missing to show the UI.
            if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_SCRIPT")) {
                await new Promise(resolve => setTimeout(resolve, 1500));
                // To support the user's request immediately, I'm just showing the success UI 
                // but I must warn them the data didn't go anywhere.
                // UNLESS I write the fetch logic now.

                // Let's assume they will fill it.
                alert("Please configure the GOOGLE_SCRIPT_URL in the code to make this work!");
                setStatus("error");
                setIsSubmitting(false);
                return;
            }

            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors", // Important for Google Apps Script simple triggers usually
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(submissionData),
            });

            // With no-cors, we can't check response.ok. We assume success if no network error.
            setStatus("success");
            setFormData({ firstName: "", lastName: "", email: "", phone: "", city: "" });

        } catch (error) {
            console.error("Error submitting form", error);
            setStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-primary w-full overflow-hidden">
            {/* Top Bar with Email and LinkedIn */}
            <TopBar />
            <div className={`${styles.paddingX} ${styles.flexCenter}`}>
                <div className={`${styles.boxWidth}`}>
                    <Navbar />
                </div>
            </div>

            <div className={`bg-primary ${styles.flexStart} ${styles.paddingX} pt-12 pb-20`}>
                <div className={`${styles.boxWidth}`}>
                    <div className="flex flex-col md:flex-row gap-16 relative">

                        {/* Left Column: Contact Info */}
                        <div className="flex-1 flex flex-col justify-center">
                            <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />

                            <h1 className={`${styles.heading2} mb-6`}>
                                Get in <span className="text-gradient">Touch</span>
                            </h1>

                            <p className={`${styles.paragraph} max-w-[470px] mb-10`}>
                                We are always here to help you. Fill out the form or contact us through the details below. We'd love to hear from you!
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-[50px] h-[50px] rounded-full bg-dimBlue flex items-center justify-center">
                                        <FiMail className="text-secondary text-2xl" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-poppins font-semibold text-[18px]">Email Us</h4>
                                        <p className="text-dimWhite font-poppins text-[16px]">info@growvisas.com</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-[50px] h-[50px] rounded-full bg-dimBlue flex items-center justify-center">
                                        <FiPhone className="text-secondary text-2xl" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-poppins font-semibold text-[18px]">Call Us</h4>
                                        <p className="text-dimWhite font-poppins text-[16px]">+1 210-940-9370</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="flex-1 bg-black-gradient-2 rounded-[20px] p-8 border border-gray-800 relative z-[1]">
                            <h2 className="text-white font-poppins font-semibold text-[24px] mb-6">
                                Send us a Message
                            </h2>

                            {status === "success" ? (
                                <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-in">
                                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                                        <FiCheckCircle className="text-green-500 text-3xl" />
                                    </div>
                                    <h3 className="text-white font-poppins font-bold text-[22px] mb-2">Message Sent!</h3>
                                    <p className="text-dimWhite font-poppins text-[16px] max-w-[300px]">
                                        Thank you for contacting us. We will get back to you shortly.
                                    </p>
                                    <button
                                        onClick={() => setStatus("idle")}
                                        className="mt-6 text-secondary font-poppins font-medium hover:text-white transition-colors"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                                    <div className="flex flex-col md:flex-row gap-6">
                                        <div className="flex-1 flex flex-col gap-2">
                                            <label className="text-white font-poppins text-[14px] ml-1">First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                placeholder="John"
                                                className={`bg-primary border ${errors.firstName ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white font-poppins outline-none focus:border-secondary transition-colors`}
                                            />
                                            {errors.firstName && <span className="text-red-500 text-xs ml-1">{errors.firstName}</span>}
                                        </div>
                                        <div className="flex-1 flex flex-col gap-2">
                                            <label className="text-white font-poppins text-[14px] ml-1">Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                placeholder="Doe"
                                                className={`bg-primary border ${errors.lastName ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white font-poppins outline-none focus:border-secondary transition-colors`}
                                            />
                                            {errors.lastName && <span className="text-red-500 text-xs ml-1">{errors.lastName}</span>}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-white font-poppins text-[14px] ml-1">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            className={`bg-primary border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white font-poppins outline-none focus:border-secondary transition-colors`}
                                        />
                                        {errors.email && <span className="text-red-500 text-xs ml-1">{errors.email}</span>}
                                    </div>

                                    <div className="flex flex-col md:flex-row gap-6">
                                        <div className="flex-1 flex flex-col gap-2">
                                            <label className="text-white font-poppins text-[14px] ml-1">Phone Number</label>
                                            <div className="flex">
                                                <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-700 bg-gray-900/50 text-white font-poppins text-[16px]">
                                                    +1
                                                </span>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handlePhoneChange}
                                                    placeholder="(555) 000-0000"
                                                    className={`w-full bg-primary border ${errors.phone ? 'border-red-500' : 'border-gray-700'} rounded-r-lg p-3 text-white font-poppins outline-none focus:border-secondary transition-colors`}
                                                />
                                            </div>
                                            {errors.phone && <span className="text-red-500 text-xs ml-1">{errors.phone}</span>}
                                        </div>
                                        <div className="flex-1 flex flex-col gap-2">
                                            <label className="text-white font-poppins text-[14px] ml-1">City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                placeholder="New York"
                                                className={`bg-primary border ${errors.city ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white font-poppins outline-none focus:border-secondary transition-colors`}
                                            />
                                            {errors.city && <span className="text-red-500 text-xs ml-1">{errors.city}</span>}
                                        </div>
                                    </div>

                                    {status === "error" && (
                                        <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                                            <FiAlertCircle />
                                            <span className="text-sm">Something went wrong. Please try again or email us directly.</span>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`py-4 px-6 bg-blue-gradient font-poppins font-medium text-[18px] text-primary outline-none rounded-[10px] mt-4 hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed`}
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                    </button>
                                </form>
                            )}
                        </div>

                    </div>
                </div>
            </div>

            <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
                <div className={`${styles.boxWidth}`}>
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
