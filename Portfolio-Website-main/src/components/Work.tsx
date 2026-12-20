import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    title: "NovaFit Studio",
    category: "Business Website",
    description:
      "Responsive gym and personal training website featuring class schedules, trainer profiles, and a mobile-first inquiry flow. Built with AI-assisted layout prototyping.",
    image: "/images/project-novafit.jpg",
  },
  {
    title: "Brew & Bean Co.",
    category: "Local Cafe Site",
    description:
      "Clean storefront website for an independent cafe with an interactive menu, location details, and direct WhatsApp/Telegram ordering prompts.",
    image: "/images/project-brewbean.jpg",
  },
  {
    title: "TaskFlow Landing",
    category: "SaaS Landing Page",
    description:
      "Modern conversion-focused landing page for a productivity app, featuring crisp pricing tables, feature breakdowns, and AI-refined marketing copy.",
    image: "/images/project-taskflow.jpg",
  },
  {
    title: "Artisan Bakery & Cafe Storefront",
    category: "Local Business & Menu Site",
    description:
      "Designed a mobile-first storefront featuring an interactive menu, custom order inquiry form, and local SEO structure. Used AI workflows to organize product descriptions and refine the visual layout for higher mobile conversions.",
    image: "/images/project-bakery.jpg",
  },
  {
    title: "SaaS Launch Landing Page",
    category: "Product & Lead Capture Site",
    description:
      "Built a fast, responsive landing page with clear feature breakdowns, pricing tiers, and a streamlined waitlist signup. Leveraged AI-assisted prototyping to iterate rapidly on hero messaging and layout hierarchy.",
    image: "/images/project-saaslaunch.jpg",
  },
  {
    title: "Creative Studio Portfolio",
    category: "Portfolio & Showcase Site",
    description:
      "Developed a clean, high-contrast portfolio displaying case studies, client testimonials, and a direct booking workflow. Focused on fast load speeds, sharp typography, and seamless tablet/mobile viewing.",
    image: "/images/project-studio.jpg",
  },
];

const Work = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const flex = document.querySelector(".work-flex") as HTMLElement | null;
      const container = document.querySelector(
        ".work-container"
      ) as HTMLElement | null;
      if (!flex || !container) return;

      const getTranslateX = () =>
        Math.max(0, flex.scrollWidth - container.clientWidth + 40);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: 0.8,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(flex, {
        x: () => -getTranslateX(),
        ease: "none",
      });

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);

      return () => {
        window.clearTimeout(refreshTimer);
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Description &amp; Highlights</h4>
                <p>{project.description}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
