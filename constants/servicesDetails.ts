
import { shield, star, send } from "@/public/assets";

export const servicesDetails: Record<string, { title: string; description: string; features: { title: string; content: string }[] }> = {
    "career-adviser": {
        title: "Career Adviser",
        description: "Navigate your professional journey with confidence. Our Career Adviser service offers personalized guidance to help you identify your strengths, map out your career path, and make informed decisions. We analyze your skills and aspirations to align you with the best opportunities in the market, ensuring long-term growth and satisfaction.",
        features: [
            { title: "Personalized Roadmap", content: "Tailored career plans based on your unique skills, goals, and market trends." },
            { title: "Interview Mastery", content: "Mock interviews and feedback sessions to help you articulate your value effectively." },
            { title: "Salary Negotiation", content: "Expert strategies to ensure you get the compensation you deserve." },
            { title: "Market Insights", content: "Deep dives into industry tends to position you ahead of the curve." },
        ],
    },
    "professional-resume-creation": {
        title: "Professional Resume Creation",
        description: "Your resume is your first impression. We craft compelling, ATS-optimized resumes that showcase your achievements and expertise. Our team highlights your key contributions and tailors your profile to attractive top-tier recruiters, increasing your chances of landing interviews.",
        features: [
            { title: "ATS Optimization", content: "Formatting and keyword strategies to pass Applicant Tracking Systems with ease." },
            { title: "Impactful Writing", content: "Action-oriented language that turns duties into impressive achievements." },
            { title: "Visual Appeal", content: "Clean, professional designs that make your document easy to read." },
            { title: "Cover Letters", content: "Customized cover letters that tell your story and complement your resume." },
        ],
    },
    "profile-marketing": {
        title: "Profile Marketing",
        description: "In the digital age, your online presence is your brand. We optimize your LinkedIn and other professional profiles to attract the right attention. Our strategies increase your visibility to recruiters and hiring managers, turning your profile into a powerful magnet for opportunities.",
        features: [
            { title: "LinkedIn Overhaul", content: "Complete profile optimization to reach All-Star status and rank higher in searches." },
            { title: "Personal Branding", content: "Defining your unique value proposition to stand out in a crowded market." },
            { title: "Network Growth", content: "Strategies to expand your professional network with meaningful connections." },
            { title: "Content Strategy", content: "Guidance on sharing insights to establish thought leadership." },
        ],
    },
    "technical-training": {
        title: "Technical Training",
        description: "Stay competitive in the fast-evolving tech landscape. Our technical training programs are designed to provide hands-on experience with the latest tools and languages. Whether you're upskilling or pivoting, our curriculum ensures you gain the practical knowledge employers demand.",
        features: [
            { title: "Hands-on Labs", content: "Real-world coding exercises to build muscle memory and practical skills." },
            { title: "Expert Instructors", content: "Learn from industry veterans who bring real job scenarios to the classroom." },
            { title: "Current Stack", content: "Training on modern technologies like React, Node.js, Python, and Cloud." },
            { title: "Project Based", content: "Build a portfolio of projects to demonstrate your competency." },
        ],
    },
    "bootcamps": {
        title: "Bootcamps",
        description: "Accelerate your career transformation with our intensive bootcamps. These immersive programs are designed to take you from novice to job-ready in weeks. You will eat, sleep, and breathe code, working in a collaborative environment that mirrors professional development teams.",
        features: [
            { title: "Full-Stack Dev", content: "Master both front-end and back-end technologies to build complete applications." },
            { title: "Career Support", content: "Built-in career coaching, resume reviews, and hiring partner introductions." },
            { title: "Agile Workflow", content: "Experience daily standups, sprints, and code reviews just like in the industry." },
            { title: "Alumni Network", content: "Join a community of graduates for lifelong support and networking." },
        ],
    },
    "software-development-services": {
        title: "Software Development Services",
        description: "Empower your business with robust, scalable software solutions. From custom web applications to enterprise systems, we deliver high-quality code that drives efficiency and growth. We partner with you from the initial concept through to deployment and maintenance.",
        features: [
            { title: "Custom Solutions", content: "Tailor-made software built specifically to solve your unique business challenges." },
            { title: "Mobile & Web", content: "Seamless experiences across all devices with responsive web and native mobile apps." },
            { title: "Scalable Arch", content: "Future-proof architectures designed to grow with your user base." },
            { title: "Cloud Native", content: "Leveraging cloud platforms for reliability, security, and global reach." },
        ],
    },
    // New Services from Navbar
    "staffing-recruitment-services": {
        title: "Staffing & Recruitment Services",
        description: "Find the right talent to drive your business forward. Our staffing and recruitment services are designed to connect you with top-tier professionals who match your company culture and technical requirements. We handle the sourcing, screening, and interviewing process to save you time and ensure quality.",
        features: [
            { title: "Talent Sourcing", content: "Access to a vast network of qualified candidates across various industries." },
            { title: "Screening & Vetting", content: "Rigorous assessment processes to ensure candidate quality and fit." },
            { title: "Permanent Placement", content: "Finding long-term additions to your team who will grow with your business." },
            { title: "Contract Staffing", content: "Flexible staffing solutions for project-based or temporary needs." },
        ],
    },
    "usa-it-staffing": {
        title: "USA IT Staffing",
        description: "Specialized IT staffing solutions for the US market. We understand the nuances of the US tech industry and provide expertise in local compliance, visa regulations, and market rates. Whether you need onsite or remote developers, we bridge the gap between your needs and available talent.",
        features: [
            { title: "Local Compliance", content: "Adherence to US labor laws and tax regulations." },
            { title: "Visa Support", content: "Guidance on work authorization and visa sponsorship requirements." },
            { title: "Rapid Deployment", content: "Quick turnaround times to fill critical roles in your US operations." },
            { title: "Niche Skills", content: "Sourcing hard-to-find technical skills specific to the US market." },
        ],
    },
    "canada-it-staffing": {
        title: "Canada IT Staffing",
        description: "Expert IT staffing services tailored for Canadian businesses. From Toronto to Vancouver, we help you build high-performing tech teams. We navigate the Canadian job market to bring you the best local and international talent suited for your projects.",
        features: [
            { title: "Cross-Province Reach", content: "Serving major tech hubs across all Canadian provinces." },
            { title: "Bilingual Talent", content: "Sourcing professionals proficient in both English and French where needed." },
            { title: "Remote Ready", content: "Connecting you with remote workers to expand your talent pool." },
            { title: "Immigration Assist", content: "Support with navigating Canadian work permit pathways for global talent." },
        ],
    },
    "talent-acquisition": {
        title: "Talent Acquisition",
        description: "Strategic talent acquisition to build your workforce of the future. We go beyond simple recruiting to help you plan your long-term human resource strategy. Our approach ensures you have a continuous pipeline of potential candidates ready to step in when you need them.",
        features: [
            { title: "Employer Branding", content: "Enhancing your company's image to attract top talent naturally." },
            { title: "Pipeline Building", content: "Creating a reserve of potential candidates for future openings." },
            { title: "Diversity & Inclusion", content: "Strategies to ensure a diverse and inclusive hiring process." },
            { title: "Data-Driven", content: "Using analytics to optimize your hiring funnel and retention rates." },
        ],
    },
    "qa-services": {
        title: "QA Services",
        description: "Comprehensive Quality Assurance services to ensure your software is bug-free and reliable. We provide end-to-end testing solutions, from strategy through execution, ensuring your product meets the highest standards of quality before it reaches your users.",
        features: [
            { title: "Test Strategy", content: "Developing a customized testing approach aligned with your development cycle." },
            { title: "Regression Testing", content: "Ensuring new features don't break existing functionality." },
            { title: "Defect Management", content: "Efficient tracking and reporting of bugs for quick resolution." },
            { title: "User Acceptance", content: "Facilitating UAT to ensure the product meets business requirements." },
        ],
    },
    "manual-testing": {
        title: "Manual Testing Services",
        description: "Meticulous manual testing to catch issues automated scripts might miss. Our creative testers explore your application from a user's perspective, uncovering usability issues and edge cases to ensure a smooth and intuitive user experience.",
        features: [
            { title: "Exploratory Testing", content: "Unscripted testing to discover unexpected behaviors and bugs." },
            { title: "Usability Testing", content: "Evaluating the application's ease of use and user flow." },
            { title: "Cross-Platform", content: "Verifying consistency across different browsers and devices manually." },
            { title: "Visual Inspection", content: "Checking for UI/UX glitches and design inconsistencies." },
        ],
    },
    "automation-testing": {
        title: "Automation Testing Services",
        description: "Accelerate your release cycle with robust test automation. We build scalable automation frameworks that run repeatedly and reliably, giving you fast feedback on code changes and freeing up your team to focus on complex problem-solving.",
        features: [
            { title: "Framework Design", content: "Custom automation frameworks using tools like Selenium, Cypress, or Playwright." },
            { title: "CI/CD Integration", content: "Seamless integration of tests into your continuous delivery pipeline." },
            { title: "Script Maintenance", content: "Ongoing updates to test scripts to match application changes." },
            { title: "Performance Reports", content: "Detailed reporting on test execution and pass/fail rates." },
        ],
    },
    "api-testing": {
        title: "API Testing Services",
        description: "Ensure the backbone of your application is solid with rigorous API testing. We validate the logic, reliability, performance, and security of your APIs, ensuring seamless communication between your services and third-party integrations.",
        features: [
            { title: "Functional Testing", content: "Verifying that API endpoints return the correct responses." },
            { title: "Load Testing", content: "Testing API performance under heavy traffic and concurrency." },
            { title: "Security Checks", content: "Ensuring APIs are secure against common vulnerabilities." },
            { title: "Contract Testing", content: "Validating that API consumers and providers are in sync." },
        ],
    },
    "mobile-testing": {
        title: "Mobile Application Testing Services",
        description: "Deliver flawless mobile experiences on iOS and Android. We test your mobile apps on real devices to ensure compatibility, performance, and usability across the fragmented mobile landscape.",
        features: [
            { title: "Real Device Cloud", content: "Testing on a vast array of physical devices for accurate results." },
            { title: "Network Conditions", content: "Simulating various network speeds and interruptions." },
            { title: "Battery & Resource", content: "Monitoring battery drain and memory usage during app operation." },
            { title: "App Store Standards", content: "Ensuring compliance with Apple and Google submission guidelines." },
        ],
    },
    "performance-testing": {
        title: "Performance and Load Testing Services",
        description: "Prepare your application for peak traffic. We simulate high user loads to identify bottlenecks and ensure your system remains stable and responsive under pressure, preventing downtime during critical business moments.",
        features: [
            { title: "Stress Testing", content: "Determining the breaking point of your application infrastructure." },
            { title: "Scalability Testing", content: "Verifying that your system can scale up or down as needed." },
            { title: "Endurance Testing", content: "Testing system stability over long periods of continuous load." },
            { title: "Bottleneck Analysis", content: "Pinpointing slow database queries or inefficient code paths." },
        ],
    },
    "website-dev": {
        title: "Website Development",
        description: "Create a stunning digital presence with our website development services. We build responsive, accessible, and high-performance websites that represent your brand effectively and convert visitors into customers.",
        features: [
            { title: "Responsive Design", content: "Websites that look and work great on desktops, tablets, and phones." },
            { title: "SEO Friendly", content: "Built with best practices to help you rank higher in search results." },
            { title: "CMS Integration", content: "Easy content management with platforms like WordPress or headless CMS." },
            { title: "Performance Tuned", content: "Optimized for fast loading speeds and smooth interactions." },
        ],
    },
    "mobile-dev": {
        title: "Mobile Applications Development",
        description: "Engage your users on the go with custom mobile applications. We develop native and cross-platform mobile apps that offer rich functionality, intuitive design, and seamless performance on both iOS and Android platforms.",
        features: [
            { title: "Native & Hybrid", content: "Expertise in Swift, Kotlin, React Native, and Flutter." },
            { title: "User-Centric UI", content: "Designing interfaces that are easy to navigate and visually appealing." },
            { title: "Offline Mode", content: "Building capabilities for the app to function without internet connectivity." },
            { title: "Push Notifications", content: "Implementing engagement strategies to keep users coming back." },
        ],
    },
    "custom-platforms": {
        title: "Customized Platforms",
        description: "Build platforms that perfectly fit your unique business models. Whether it's a multi-vendor marketplace, a specialized CRM, or a community portal, we architect and develop platforms that support your specific operational needs.",
        features: [
            { title: "Scalable Architecture", content: "Designed to handle growth in users, data, and feature complexity." },
            { title: "Third-party APIs", content: "Integrating with payment gateways, maps, and other external services." },
            { title: "Role Management", content: "Complex user roles and permissions for different stakeholder access." },
            { title: "Analytics Dashboard", content: "Custom reporting tools to track platform performance and KPIs." },
        ],
    },
    "cloud-services": {
        title: "Cloud Services",
        description: "Unlock the power of the cloud for your business. We help you migrate, manage, and optimize your infrastructure on major cloud platforms like AWS, Azure, and Google Cloud, reducing costs and increasing agility.",
        features: [
            { title: "Migration Strategy", content: "Planning and executing safe migration of legacy systems to the cloud." },
            { title: "Cost Optimization", content: "Analyzing usage to reduce unnecessary cloud infrastructure spend." },
            { title: "Serverless", content: "Building architectures that run without managing servers." },
            { title: "Disaster Recovery", content: "Implementing robust backup and recovery plans for business continuity." },
        ],
    },
    "devops": {
        title: "DevOps Services",
        description: "Streamline your development and operations for faster delivery. Our DevOps services automate infrastructure provisioning, configuration management, and deployment processes, fostering a culture of collaboration and continuous improvement.",
        features: [
            { title: "CI/CD Pipelines", content: "Automating the build, test, and deploy process for rapid iteration." },
            { title: "Infrastructure as Code", content: "Managing infrastructure through code for consistency and versioning." },
            { title: "Monitoring", content: "Real-time logging and alerting to detect and resolve issues quickly." },
            { title: "Security (DevSecOps)", content: "Integrating security practices early into the development lifecycle." },
        ],
    },
    "on-demand-cloud": {
        title: "On-demand Cloud",
        description: "Flexible cloud resources when you need them. Our on-demand cloud services provide elastic computing power, storage, and specialized services that adapt to your fluctuating business demands instantly.",
        features: [
            { title: "Elastic Scaling", content: "Automatically adjusting resources based on real-time traffic." },
            { title: "Pay-as-you-go", content: "Optimizing costs by paying only for the resources you actively use." },
            { title: "Rapid Provisioning", content: "Spinning up new environments in minutes for testing or production." },
            { title: "Global Availability", content: "Deploying resources in regions closest to your users for low latency." },
        ],
    },
    // SUPPORTING PARTNER SERVICES
    "resume-cv-templates": {
        title: "30+ Resume and CV Templates",
        description: "Access our extensive library of over 30 professionally designed resume and CV templates. Each template is crafted by industry experts to help you make a lasting impression on recruiters and hiring managers. Choose from modern, creative, classic, and industry-specific designs that are fully customizable.",
        features: [
            { title: "Modern Designs", content: "Contemporary layouts that align with current hiring trends and catch recruiter attention." },
            { title: "ATS-Friendly", content: "All templates are optimized to pass Applicant Tracking Systems without losing formatting." },
            { title: "Easy Customization", content: "Fully editable templates in Word, Google Docs, and PDF formats." },
            { title: "Industry Specific", content: "Templates tailored for tech, healthcare, finance, creative, and more industries." },
        ],
    },
    "cover-letter-examples": {
        title: "Cover Letter Examples",
        description: "Craft compelling cover letters with our curated collection of examples across various industries and job levels. Learn the art of introducing yourself effectively, highlighting relevant experiences, and expressing genuine interest in the role. Each example comes with detailed annotations explaining what makes it effective.",
        features: [
            { title: "Industry Examples", content: "Cover letters for IT, marketing, healthcare, education, and many more sectors." },
            { title: "Level-Appropriate", content: "Examples for entry-level, mid-career, senior, and executive positions." },
            { title: "Annotated Guides", content: "Line-by-line explanations of effective writing techniques and strategies." },
            { title: "Customizable Templates", content: "Download and adapt examples to match your personal voice and experience." },
        ],
    },
    "sample-resumes": {
        title: "Sample Resumes",
        description: "Explore our comprehensive library of sample resumes that have successfully landed candidates their dream jobs. These real-world examples showcase effective formatting, impactful language, and strategic content placement. Use them as inspiration to craft your own winning resume.",
        features: [
            { title: "Proven Success", content: "Sample resumes from candidates who successfully landed positions at top companies." },
            { title: "Diverse Roles", content: "Examples spanning software engineering, product management, data science, and more." },
            { title: "Career Transitions", content: "Samples showing how to position yourself when changing industries or roles." },
            { title: "Format Variety", content: "Chronological, functional, and hybrid resume formats to suit your story." },
        ],
    },
    "linkedin-resume-builder": {
        title: "LinkedIn Resume Builder",
        description: "Transform your LinkedIn profile into a polished, professional resume with our intelligent builder tool. Import your profile data seamlessly and convert it into a beautifully formatted resume. Our tool analyzes your LinkedIn content and suggests improvements to maximize impact.",
        features: [
            { title: "One-Click Import", content: "Instantly pull your experience, education, and skills from LinkedIn." },
            { title: "Smart Formatting", content: "Automatically structures your LinkedIn content into resume-ready sections." },
            { title: "Content Suggestions", content: "AI-powered recommendations to strengthen weak sections and add keywords." },
            { title: "Multiple Exports", content: "Download your finished resume in PDF, Word, or shareable link format." },
        ],
    },
    "resume-cv-builder": {
        title: "Resume/CV Builder",
        description: "Create stunning resumes and CVs with our intuitive drag-and-drop builder. No design skills required – our intelligent system guides you through the process, suggests content improvements, and ensures your final document is polished and professional. Build, customize, and download in minutes.",
        features: [
            { title: "Drag & Drop Editor", content: "Easily arrange sections, adjust layouts, and customize fonts and colors." },
            { title: "Real-Time Preview", content: "See your changes instantly as you build, ensuring perfect results." },
            { title: "Content Wizard", content: "Step-by-step guidance with pre-written bullet points for common roles." },
            { title: "Multi-Format Export", content: "Download as PDF, Word, or share via a unique link with recruiters." },
        ],
    },
    "international-cv-resume": {
        title: "International CV & Resume",
        description: "Navigate the complexities of international job applications with our specialized CV and resume services. We understand the unique requirements of different countries – from the photo requirements in Europe to the detailed CVs expected in academia. Get a document tailored to your target country's standards.",
        features: [
            { title: "Country-Specific Formats", content: "Tailored formats for USA, Canada, UK, Germany, Australia, and more." },
            { title: "Cultural Nuances", content: "Guidance on including photos, personal details, and expected content length." },
            { title: "Language Support", content: "Assistance with resumes in English, French, German, and Spanish." },
            { title: "Visa-Ready Docs", content: "Formatting for visa applications and international employer requirements." },
        ],
    },
};
