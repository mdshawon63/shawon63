import { useState } from "react";
import SectionReveal from "../components/SectionReveal";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaBriefcase,
  FaCheckCircle,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";
import resume from "../assets/Shawon_Resume.pdf";

const whatsappUrl = `https://wa.me/8801960122965?text=${encodeURIComponent(
  "Hi Shawon, I saw your portfolio and would like to talk about a project."
)}`;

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
    <section className="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 md:py-24">
      <SectionReveal>
        <div className="mb-12 max-w-4xl md:mb-16">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
            <span className="h-px w-8 bg-indigo-400" />
            Let’s connect
          </p>
          <h1 className="hero-display text-4xl font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl">
            HAVE A GOOD
            <span className="block text-indigo-400">IDEA<span className="text-white">?</span></span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            Have a project in mind or just want to say hi? Tell me what you’re
            working on and let’s make something useful together.
          </p>
        </div>
      </SectionReveal>

      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="space-y-7">
          <SectionReveal direction="left">
            <div className="space-y-4">
              <h2 className="mb-5 text-2xl font-bold text-white">
                Contact details
              </h2>

              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:border-indigo-400/40 hover:bg-white/[0.045] sm:p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-xl text-indigo-400 transition-colors group-hover:bg-indigo-500/25">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {info.label}
                    </p>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="mt-1 block break-all font-semibold text-slate-100 transition hover:text-indigo-300"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-semibold text-slate-100">
                        {info.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal direction="left" delay={0.1}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-emerald-500/[0.03] p-5 transition hover:border-emerald-400/40 hover:from-emerald-500/15"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-2xl text-emerald-400">
                <FaWhatsapp />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-white">
                  Chat on WhatsApp
                </span>
                <span className="mt-1 block text-sm text-slate-400">
                  01960122965
                </span>
              </span>
              <FaArrowRight className="shrink-0 text-emerald-400 transition-transform group-hover:translate-x-1" />
            </a>
          </SectionReveal>

          <SectionReveal direction="left" delay={0.15}>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
              <div>
                <h3 className="font-bold text-white">Around the web</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Find me on these platforms
                </p>
              </div>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-800 text-lg text-slate-300 transition hover:border-indigo-400/50 hover:bg-indigo-500 hover:text-white"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="left" delay={0.25}>
            <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/10 via-indigo-500/[0.04] to-transparent p-5 sm:p-6">
              <p className="flex items-center gap-2 text-sm font-bold text-indigo-300">
                <FaBriefcase />
                Open to opportunities
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Freelance projects, full-time roles, and collaborations on
                full-stack web applications.
              </p>
              <div className="mt-5">
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-indigo-300"
                >
                  View Resume <FaArrowRight className="text-xs" />
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>

        <SectionReveal direction="right">
          <form
            onSubmit={handleSubmit}
            className="relative space-y-5 overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-slate-800/95 to-slate-900 p-6 shadow-2xl shadow-black/20 sm:p-8 lg:p-10"
          >
            <div className="mb-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-indigo-400">
                Start a conversation
              </p>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Send a Message
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                Tell me a little about what you need, and I’ll get back to you.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-slate-300"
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
                  className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-slate-300"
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
                  className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-semibold text-slate-300"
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
                className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold text-slate-300"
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
                className="w-full resize-y rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3.5 text-white placeholder-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/30"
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
