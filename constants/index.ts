import { people01, people02, people03, facebook, instagram, linkedin, twitter, airbnb, binance, coinbase, dropbox, send, shield, star, verified } from "@/public/assets";

export const navLinks = [
    {
        id: "home",
        title: "Home",
    },
    {
        id: "Whatweexcelin",
        title: "What we excel in", // dropdown will appear here
    },
    {
        id: "services",
        title: "Services", // dropdown will appear here
    },
    {
        id: "referalprogram",
        title: "Referal Program",
    },
    {
        id: "aboutus",
        title: "About us",
    },
    {
        id: "contact",
        title: "Contact Us",
    },

];


export const features = [
    {
        id: "feature-1",
        icon: star,
        title: "Software Development",
        content:
            "To make your business versatile our software development services can provide your business with cutting edge technologies and open you up to get high-end opportunities.",
    },
    {
        id: "feature-2",
        icon: shield,
        title: "Staffing Solutions",
        content:
            "Our comprehensive staffing solutions can provide you with an in-depth study of your profile and match you with the right opportunities.",
    },
    {
        id: "feature-3",
        icon: send,
        title: "IT Trainings",
        content:
            "Our advanced IT training courses will help you stay ahead of competitors by improving skills and preparing for industry challenges.",
    },
    {
        id: "feature-4",
        icon: verified,
        title: "Quality Assurance",
        content:
            "Get your most elevated quality product from our quality assurance services, ensuring your product is tested, reliable, and market-ready.",
    },
];
export const feedback = [
    {
        id: "feedback-1",
        content:
            "Amazing service! The team helped me improve my resume, prepare for interviews, and connect with the right IT companies",
        name: "Vishnu Raman",
        title: "AI/ML Engineer",
    },
    {
        id: "feedback-2",
        content:
            "They don’t just promise — they actually deliver. The consulting sessions were very clear, and the placement support was amazing. Perfect choice for anyone serious about advancing their IT career.",
        name: "Komal Solanki",
        title: "Sr. Data Analyst",
        // img: people02,
    },
    {
        id: "feedback-3",
        content:
            "The entire team at GrowVisa is very professional. They understood my skills well and matched me with opportunities that fit perfectly. I gained a lot of confidence through their training and guidance.",
        name: "Rachit Patel ",
        title: "Full Stack Developer",
        // img: people03,
    },
];

export const stats = [
    {
        id: "stats-1",
        title: "User Active",
        value: "3800+",
    },
    {
        id: "stats-2",
        title: "Trusted by Company",
        value: "230+",
    },
    {
        id: "stats-3",
        title: "Transaction",
        value: "$230M+",
    },
];

export const megaMenuCategories = {
    services: [
        {
            category: "SUPPORTING PARTNER SERVICES",
            items: [
                { title: "30+ Resume and CV Templates", href: "/services/supporting-partner-services/resume-cv-templates" },
                { title: "Cover Letter Examples", href: "/services/supporting-partner-services/cover-letter-examples" },
                { title: "Sample Resumes", href: "/services/supporting-partner-services/sample-resumes" },
                { title: "LinkedIn Resume Builder", href: "/services/supporting-partner-services/linkedin-resume-builder" },
                { title: "Resume/CV Builder", href: "/services/supporting-partner-services/resume-cv-builder" },
                { title: "International CV & Resume", href: "/services/supporting-partner-services/international-cv-resume" },
            ]
        },
        {
            category: "STAFFING & RECRUITMENT SERVICES",
            items: [
                { title: "USA IT Staffing", href: "/services/staffing-recruitment-services/usa-it-staffing" },
                { title: "Canada IT Staffing", href: "/services/staffing-recruitment-services/canada-it-staffing" },
                { title: "Talent Acquisition", href: "/services/staffing-recruitment-services/talent-acquisition" },
            ]
        },
        {
            category: "SOFTWARE DEVELOPMENT SERVICES",
            items: [
                { title: "Website Development", href: "/services/software-development-services/website-dev" },
                { title: "Mobile Applications Development", href: "/services/software-development-services/mobile-dev" },
                { title: "Customized Platforms", href: "/services/software-development-services/custom-platforms" },
            ]
        },
        {
            category: "QA SERVICES",
            items: [
                { title: "Manual Testing Services", href: "/services/qa-services/manual-testing" },
                { title: "Automation Testing Services", href: "/services/qa-services/automation-testing" },
                { title: "API Testing Services", href: "/services/qa-services/api-testing" },
                { title: "Mobile Application Testing Services", href: "/services/qa-services/mobile-testing" },
                { title: "Performance and Load Testing Services", href: "/services/qa-services/performance-testing" },
            ]
        },
        {
            category: "CLOUD SERVICES",
            items: [
                { title: "DevOps Services", href: "/services/cloud-services/devops" },
                { title: "On-Demand Cloud Services", href: "/services/cloud-services/on-demand-cloud" },
            ]
        },
    ],
    Whatweexcelin: [
        {
            category: "WHAT WE EXCEL IN",
            items: [
                { title: "Career Adviser", href: "/what-we-excel-in/career-adviser" },
                { title: "Professional Resume Creation", href: "/what-we-excel-in/professional-resume-creation" },
                { title: "Profile Marketing", href: "/what-we-excel-in/profile-marketing" },
                { title: "Technical Training", href: "/what-we-excel-in/technical-training" },
                { title: "Bootcamps", href: "/what-we-excel-in/bootcamps" },
                { title: "Software Development Services", href: "/what-we-excel-in/software-development-services" },
            ]
        },
    ],
    referalprogram: [
        {
            category: "REFERRAL PROGRAM",
            items: [
                { title: "Referral Page", href: "/referral-program" },
            ]
        },
    ],
};

export const footerLinks = [
    {
        id: "footerLinks-1",
        title: "Company",
        links: [
            { name: "Home", link: "/" },
            { name: "About Us", link: "/about-us" },
            { name: "Referral Program", link: "/referral-program" },
            { name: "Contact Us", link: "/contact-us" },
        ],
    },
    {
        id: "footerLinks-2",
        title: "Services",
        links: [
            { name: "USA IT Staffing", link: "/services/staffing-recruitment-services/usa-it-staffing" },
            { name: "Website Development", link: "/services/software-development-services/website-dev" },
            { name: "Mobile Applications", link: "/services/software-development-services/mobile-dev" },
            { name: "DevOps Services", link: "/services/cloud-services/devops" },
            { name: "Automation Testing", link: "/services/qa-services/automation-testing" },
        ],
    },
    {
        id: "footerLinks-3",
        title: "Expertise",
        links: [
            { name: "Career Adviser", link: "/what-we-excel-in/career-adviser" },
            { name: "Profile Marketing", link: "/what-we-excel-in/profile-marketing" },
            { name: "Technical Training", link: "/what-we-excel-in/technical-training" },
            { name: "Bootcamps", link: "/what-we-excel-in/bootcamps" },
        ],
    },
    {
        id: "footerLinks-4",
        title: "Resources",
        links: [
            { name: "Resume Templates", link: "/services/supporting-partner-services/resume-cv-templates" },
            { name: "Resume Builder", link: "/services/supporting-partner-services/resume-cv-builder" },
            { name: "Cover Letters", link: "/services/supporting-partner-services/cover-letter-examples" },
            { name: "Sample Resumes", link: "/services/supporting-partner-services/sample-resumes" },
        ],
    },
];

export const socialMedia = [
    // {
    //     id: "social-media-1",
    //     icon: instagram,
    //     link: "https://www.instagram.com/",
    // },
    // {
    //     id: "social-media-2",
    //     icon: facebook,
    //     link: "https://www.facebook.com/",
    // },
    // {
    //     id: "social-media-3",
    //     icon: twitter,
    //     link: "https://www.twitter.com/",
    // },
    {
        id: "social-media-4",
        icon: linkedin,
        link: "https://www.linkedin.com/company/growvisa-it-solutions/",
    },
];

export const clients = [
    {
        id: "client-1",
        logo: airbnb,
    },
    {
        id: "client-2",
        logo: binance,
    },
    {
        id: "client-3",
        logo: coinbase,
    },
    {
        id: "client-4",
        logo: dropbox,
    },
];