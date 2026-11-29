import { ExperienceCard } from '../components/ExperienceCard';
import facultyOfComputerScienceUniversityOfIndonesiaLogo from '../assets/logos/faculty_of_computer_science_universitas_indonesia_logo.jpg';
import ddp0Logo from '../assets/logos/ddp0.jpg';
import gcaLogo from '../assets/logos/gca-logo.jpg';
import pplLogo from '../assets/logos/ppl.png';
import mstLogo from '../assets/logos/mst-logo.jpg'; 
import { FadeIn } from '../components/FadeIn';

const Experiences = [
  {
    logo: mstLogo,
    title: 'Software Developer',
    subtitle: 'PT Mitra Solusi Telematika (Internship) · July 2026 - Present',
    points: [
      "Collaborated within an Agile/Scrum team alongside senior developers, Tech Leads, System Analysts, and QA engineers through Daily Scrums, code reviews, and SIT/UAT cycles to clarify business rules and ship production-ready features.",
      "Engineered full-stack features and resolved UAT/production issues across enterprise procurement and HR platforms (SCCP One and Talent Management) using .NET, React JS, TypeScript, and Microsoft SQL Server.",
      "Analyzed & Eliminated Request Timeout (RTO) bottlenecks on high-volume Purchase Order lists by tuning SQL Server table indexes and implementing adaptive pagination direction, significantly reducing query response times.",
      "Implemented granular Role-Based Access Control (RBAC) visibility by Plant/Purchasing Group, tri-state compliance workflows (SHE Review), and direct Amazon S3 Presigned URL transfers supporting up to 50 MB evidence uploads.",
      "Configured automated testing and Static Application Security Testing (SAST / SonarQube) quality gates across multiple CI/CD project pipelines, before giving them to their perspective Development Teams.",
      "Built an internal Node.js IoT/RFID local simulator (Zebra IoT Connector) featuring scan deduplication and SAP mock integration, alongside a Keycloak OIDC Single Sign-On (SSO) authentication prototype."
    ]
  },
  {
    logo: gcaLogo,
    title: "Backend Developer",
    subtitle: "Garuda Cendekia Academy (Freelance) · Feb 2026 - Present",
    points: [
      "Designed and built an end-to-end school academic information system using Spring Boot and PostgreSQL.",
      "Implemented secure authentication and authorization using Spring Security and JWT, and integrated email automation services via Resend API.",
      "Designed and developed role-based, paginated REST APIs for features across different user roles.",
      "Worked directly with stakeholders & a team of developers to translate business requirements into technical solutions."
    ]
  },
  {
    logo: pplLogo,
    title: "Full Stack Engineer",
    subtitle: "Software Development Project · Feb 2026 - June 2026",
    points: [
      "Collaborated in an agile cross-functional team running weekly Scrums and sprints to build and launch an interactive campus event web platform, delivering end-to-end features from Django REST Framework backends to React/TypeScript interfaces.",
      "Applied Test-Driven Development (TDD) across the stack, writing unit and integration suites to safeguard business logic, capture edge cases, and maintain high test coverage before code review.",
      "Conducted load, stress, and spike testing using k6, leveraging Grafana and Prometheus metrics to identify and optimize performance bottlenecks and improve system reliability.",
      "Maintained GitLab CI/CD pipelines and improved code quality through SonarQube static analysis and security checks"
    ]
  },
  {
    logo: facultyOfComputerScienceUniversityOfIndonesiaLogo,
    title: "TA of Security-Driven Software Development",
    subtitle: "Fasilkom UI · Jan 2026 - June 2026",
    points: [
      "Assisted instructors in course delivery and assignment evaluation for an introductory secure software development course",
      "Reviewed student submissions and provided feedback on software security concepts and development practices.",
      "Collaborated with faculty members to support learning activities and assessment"
    ]
  },
  {
    logo: ddp0Logo,
    title: "Python Student Mentor",
    subtitle: "Dasar-Dasar Pemrograman 0 · Aug 2024 - Sep 2024",
    points: [
      "Mentored first-year students on Python fundamentals, basic data structures, and computational thinking concepts",
      "Assisted students in preparing for introductory programming coursework"
    ]
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full bg-bg-main py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <FadeIn direction="up" className="mb-16 inline-block">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary">Experiences.</h2>
          <div className="h-1.5 w-32 bg-text-primary mt-2 rounded-full"></div>
        </FadeIn>

        {/* Timeline Container */}
        <div className="relative pt-10 pb-10">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-text-primary"></div>

          {/* Timeline Start/End Dots */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 w-5 h-5 rounded-full bg-text-primary"></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-5 h-5 rounded-full bg-text-primary"></div>

          {/* Cards Wrapper */}
          <div className="flex flex-col gap-16 relative z-10 w-full max-w-4xl mx-auto">
            {Experiences.map((exp, index) => (
              <FadeIn key={exp.title} delay={index * 100} direction="up">
                <ExperienceCard
                  title={exp.title}
                  subtitle={exp.subtitle}
                  points={exp.points}
                  logo={<img src={exp.logo} alt={exp.title} className="w-full h-full object-contain" />}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
