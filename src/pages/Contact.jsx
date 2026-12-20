import { useState } from "react";
import SectionReveal from "../components/SectionReveal";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaDownload,
  FaBriefcase,
  FaCheckCircle,
} from "react-icons/fa";
import resume from "../assets/Shawon_Sikdar_Resume.pdf";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "01960122965",
      link: "tel:01960122965",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "shawonsikdar632@gmail.com",
      link: "mailto:shawonsikdar632@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Location",
      value: "Lalbagh, Dhaka, Bangladesh",
      link: null,
    },
  ];

  const socials = [
    {
      icon: <FaGithub />,
      label: "GitHub",
      link: "https://github.com/mdshawon63",
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/mohammad-shawon-sikdar-b67098388/",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
      {/* Title */}
      <SectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Contact <span className="text-indigo-400">Me</span>
        </h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14">
          Have a project in mind or just want to say hi? Feel free to reach
          out — I'll get back to you as soon as possible.
        </p>
      </SectionReveal>

      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        {/* ============ LEFT — Contact Info ============ */}
        <div className="space-y-6">
          <SectionReveal direction="left">
            <div>
              <h3 className="text-2xl font-semibold text-indigo-400 mb-6">
                Get in Touch
              </h3>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div
                    key={info.label}
                    className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800/80 p-5 transition-all duration-300 hover:border-indigo-500/70"
                  >
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 text-xl">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">{info.label}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-white font-medium hover:text-indigo-400 transition break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Socials */}
          <SectionReveal direction="left" delay={0.15}>
            <div>
              <h3 className="text-xl font-semibold text-indigo-400 mb-4">
                Follow Me
              </h3>
              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800 text-slate-300 text-xl hover:bg-indigo-500 hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Availability box */}
          <SectionReveal direction="left" delay={0.25}>
            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/40 rounded-2xl p-5">
              <p className="text-slate-300 leading-relaxed text-sm">
                <FaBriefcase className="inline mr-2 text-indigo-400" />
                <span className="text-white font-medium">Available for:</span>{" "}
                freelance projects, full-time roles, and collaborations on full
                stack & AI-powered web applications.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <a
                  href={resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition"
                >
                  View Resume
                </a>
                <a
                  href={resume}
                  download="Md-Shawon-Sikdar-Resume.pdf"
                  className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition"
                >
                  <FaDownload />
                  Download Resume
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* ============ RIGHT — Contact Form ============ */}
        <SectionReveal direction="right">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-slate-700 bg-slate-800/80 p-6 shadow-xl shadow-black/10 sm:p-8"
          >
            <div className="mb-7">
              <h3 className="text-2xl font-semibold text-white">
                Send a Message
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Tell me a little about what you need, and I’ll get back to you.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
                className="w-full rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Write your message here..."
                className="w-full resize-y rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 py-3.5 font-semibold text-white transition-colors duration-300 hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/30"
            >
              <FaPaperPlane />
              {submitted ? "Message Sent!" : "Send Message"}
            </button>

            {submitted && (
              <p className="text-green-400 text-sm text-center">
                <FaCheckCircle className="inline mr-2" />
                Thanks! Your message has been received.
              </p>
            )}
          </form>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Contact;
