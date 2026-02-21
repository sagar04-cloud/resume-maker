export interface PersonalInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    github: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    current: boolean;
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    current: boolean;
}

export interface Skill {
    id: string;
    name: string;
    level: string; // e.g., Beginner, Intermediate, Advanced, Expert
}

export interface Project {
    id: string;
    name: string;
    description: string;
    link: string;
}

export interface Certification {
    id: string;
    name: string;
    issuer: string;
    date: string;
}

export interface ResumeData {
    personalInfo: PersonalInfo;
    summary: string;
    experience: Experience[];
    education: Education[];
    skills: Skill[];
    projects: Project[];
    certifications: Certification[];
}

export const initialResumeData: ResumeData = {
    personalInfo: {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        phone: "(555) 123-4567",
        location: "San Francisco, CA",
        website: "johndoe.com",
        linkedin: "linkedin.com/in/johndoe",
        github: "github.com/johndoe"
    },
    summary: "Results-driven Software Engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and modern web technologies.",
    experience: [
        {
            id: "1",
            company: "Tech Solutions Inc.",
            position: "Senior Frontend Engineer",
            startDate: "2020",
            endDate: "Present",
            description: "- Engineered scalable frontend architecture using React and TypeScript, resulting in a 30% increase in application performance.\\n- Mentored junior developers and led code review sessions.\\n- Collaborated with product designers to implement pixel-perfect user interfaces.",
            current: true
        }
    ],
    education: [
        {
            id: "1",
            school: "University of Technology",
            degree: "Bachelor of Science",
            field: "Computer Science",
            startDate: "2016",
            endDate: "2020",
            current: false
        }
    ],
    skills: [
        { id: "1", name: "JavaScript/TypeScript", level: "Expert" },
        { id: "2", name: "React.js", level: "Expert" },
        { id: "3", name: "Node.js", level: "Advanced" },
        { id: "4", name: "Tailwind CSS", level: "Advanced" }
    ],
    projects: [
        {
            id: "1",
            name: "E-commerce Dashboard",
            description: "Developed a comprehensive admin dashboard for e-commerce platforms using React, Redux, and Chart.js. Includes real-time analytics and inventory management.",
            link: "github.com/johndoe/ecommerce-dashboard"
        }
    ],
    certifications: [
        {
            id: "1",
            name: "AWS Certified Developer - Associate",
            issuer: "Amazon Web Services",
            date: "2022"
        }
    ]
};
