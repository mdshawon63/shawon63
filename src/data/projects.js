import bloodDonationImage from "../assets/blood-donation.png";
import jobPortalImage from "../assets/job-portal.png";
import petAdoptionImage from "../assets/pet-adoption.png";
import hatBazarImage from "../assets/hatbazar-ecommerce.png";
import roshuiGhorImage from "../assets/roshuighor-food-delivery.png";

export const projects = [
  {
    title: "Blood Donation",
    desc: "A life-saving platform that connects blood donors with patients in need, with real-time filtering.",
    tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "React JS", "JWT"],
    image: bloodDonationImage,
    github: "https://github.com/mdshawon63/Blood-Donation",
    link: "https://blood-donation-mdshawon63.vercel.app",
  },
  {
    title: "Job Portal",
    desc: "A job searching platform where employers can post jobs and users can easily search and apply for jobs.",
    tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "JavaScript", "JWT"],
    image: jobPortalImage,
    github: "https://github.com/mdshawon63/Job-Protal-Managment-System",
    link: "https://job-protal-managment-system.vercel.app/jobs",
  },
  {
    title: "Pet Adoption",
    desc: "A modern platform where users can adopt pets, browse pet details, and connect with pet owners easily.",
    tech: ["Python", "Django", "PostgreSQL", "HTML5", "CSS3", "JavaScript", "JWT"],
    image: petAdoptionImage,
    github: "https://github.com/mdshawon63/Pet-Adoption-Management-System",
    link: "https://pet-adoption-management-system-7ute.onrender.com",
  },
  {
    title: "Ecommerce",
    desc: "A modern e-commerce platform featuring seamless online shopping, secure payments, and efficient product management.",
    tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "REST API"],
    image: hatBazarImage,
    github: "https://github.com/mdshawon63/HatBazar---eccomarce-website-",
    link: "https://hera-store.onrender.com",
  },
  {
    title: "RoshuiGhor - Food Delivery",
    desc: "A food delivery app with a searchable, category-filtered menu, cart checkout, and Django REST API order management.",
    tech: ["React", "Vite", "Tailwind CSS", "Django REST Framework", "PostgreSQL", "JWT"],
    image: roshuiGhorImage,
    github: "https://github.com/mdshawon63/RoshuiGhor-food-managment-system-",
  },
];
