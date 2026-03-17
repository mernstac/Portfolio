"use client";

import Image from "next/image";
import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

const cvPath =
  process.env.NODE_ENV === "production"
    ? "/Portfolio/Arslan.CV.pdf"
    : "/Arslan.CV.pdf";

// ─── Reusable section wrapper ────────────────────────────────────────────────
function SectionReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Skill tag ───────────────────────────────────────────────────────────────
function SkillTag({ label, index }: { label: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-sm text-blue-300"
    >
      {label}
    </motion.span>
  );
}

// ─── Project card ────────────────────────────────────────────────────────────
function ProjectCard({
  title,
  desc,
  tech,
  image,
}: {
  title: string;
  desc: string;
  tech: string[];
  image: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, boxShadow: "0 0 32px rgba(139,92,246,0.35)" }}
      transition={{ type: "spring", stiffness: 300 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur"
    >
      <div className="relative h-40 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="flex-1 text-sm text-gray-400">{desc}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-purple-500/20 px-2 py-0.5 text-xs text-purple-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Timeline entry ───────────────────────────────────────────────────────────
function TimelineEntry({
  title,
  company,
  duration,
  bullets,
  index,
}: {
  title: string;
  company: string;
  duration: string;
  bullets: string[];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-8"
    >
      {/* dot */}
      <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="text-sm text-blue-400">
        {company} · {duration}
      </p>
      <ul className="mt-2 space-y-1">
        {bullets.map((b) => (
          <li key={b} className="text-sm text-gray-400 before:mr-2 before:content-['–']">
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Home() {
  const heroVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const heroItem: Variants = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const aiSkills = [
    "PyTorch",
    "Data Preprocessing",
    "Model Training",
    "CNN / Image Classification",
    "RAG & Embeddings",
    "Prompt Engineering",
    "LLMs & Fine-tuning",
    "FastAPI",
    "Streamlit",
    "Gradio",
  ];
  const webSkills = [
    "Django",
    "Python",
    "React",
    "JavaScript / TypeScript",
    "Flutter",
    "Bootstrap",
    "Tailwind CSS",
    "MongoDB",
    "SQLite",
    "Shopify",
    "WordPress",
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0f]/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-xl font-bold text-transparent">
            Arslan Khalid
          </span>
          <div className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
            {["about", "skills", "experience", "projects", "contact"].map((s) => (
              <a
                key={s}
                href={`#${s}`}
                className="capitalize transition hover:text-blue-400"
              >
                {s}
              </a>
            ))}
          </div>
          <a
            href={cvPath}
            download
            className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-sm font-medium transition hover:opacity-90"
          >
            Download CV
          </a>
        </nav>
      </header>

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 py-24">
        {/* floating blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute right-1/4 top-2/3 h-80 w-80 rounded-full bg-purple-700/20 blur-3xl" />
          <div className="absolute bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 md:flex-row md:justify-between">
          {/* text */}
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6 text-center md:text-left"
          >
            <motion.h1 variants={heroItem} className="text-5xl font-extrabold leading-tight md:text-6xl">
              <span className="block">Arslan Khalid</span>
              <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Full Stack + AI/ML Engineer
              </span>
            </motion.h1>
            <motion.p variants={heroItem} className="max-w-xl text-lg text-gray-400">
              I build production-ready web and mobile products powered by AI.{" "}
              <span className="text-blue-400">
                RAG • LLMs • Prompt Engineering • FastAPI • Streamlit/Gradio • Django • React • Flutter
              </span>
            </motion.p>
            <motion.div variants={heroItem} className="flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#featured"
                className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-medium transition hover:opacity-90"
              >
                View Featured Project
              </a>
              <a
                href={cvPath}
                download
                className="rounded-full border border-white/20 px-6 py-3 font-medium transition hover:bg-white/10"
              >
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative h-52 w-52 flex-shrink-0 md:h-64 md:w-64"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 blur-xl opacity-50" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/20">
              <Image
                src="/arslan.jpeg"
                alt="Arslan Khalid"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="mx-auto max-w-4xl px-6 py-24">
        <SectionReveal>
          <h2 className="mb-6 text-3xl font-bold">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-gray-300">
            I&apos;m a Full Stack + AI/ML Engineer who specializes in building production-ready
            products that combine modern web/mobile development with practical artificial
            intelligence. I&apos;ve completed internships in AI/ML and Generative AI, where I worked
            on RAG systems, CNN-based image classification, and LLM pipelines.
          </p>
          <h3 className="mb-3 font-semibold text-blue-400">What I bring</h3>
          <ul className="space-y-2">
            {[
              "Production-ready AI model deployment (FastAPI + Streamlit/Gradio)",
              "Full-stack web development (Django, React, Next.js)",
              "Mobile development with Flutter",
              "RAG pipelines and LLM integrations",
              "End-to-end ML workflows from data to deployment",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-gray-300">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
                {item}
              </li>
            ))}
          </ul>
        </SectionReveal>
      </section>

      {/* ── Featured Project ── */}
      <section id="featured" className="bg-white/2 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionReveal>
            <h2 className="mb-10 text-3xl font-bold">
              Featured{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Project
              </span>
            </h2>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
              <div className="flex flex-col md:flex-row">
                <div className="relative min-h-64 w-full md:w-2/5">
                  <Image
                    src="/AI.png"
                    alt="Poultry Health Assistant"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0f] md:bg-gradient-to-l" />
                </div>
                <div className="flex flex-col gap-4 p-8 md:w-3/5">
                  <div>
                    <h3 className="text-2xl font-bold text-white">Poultry Health Assistant</h3>
                    <p className="text-blue-400">AI-Powered Disease Detection for Farmers</p>
                  </div>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div>
                      <span className="font-semibold text-white">Problem: </span>
                      Poultry farmers need early disease detection; manual checks are slow and often too late.
                    </div>
                    <div>
                      <span className="font-semibold text-white">Solution: </span>
                      Mobile app where farmers upload a fecal image → AI model predicts disease risk/symptoms.
                    </div>
                    <div>
                      <span className="font-semibold text-white">How it works: </span>
                      Kaggle open-source poultry fecal dataset → preprocessing → PyTorch CNN training in
                      Google Colab → model exported → FastAPI backend → Mobile app runs offline + online on device.
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["PyTorch", "FastAPI", "Colab", "Kaggle", "Flutter", "Mobile"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="group relative inline-block w-fit">
                    <button
                      disabled
                      className="cursor-not-allowed rounded-full bg-gray-700 px-6 py-2 text-sm font-medium text-gray-400"
                      title="Demo coming soon"
                    >
                      ▶ Watch Demo (Coming Soon)
                    </button>
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-xs text-gray-300 opacity-0 transition group-hover:opacity-100">
                      Coming soon
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Experience / Internships ── */}
      <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
        <SectionReveal>
          <h2 className="mb-10 text-3xl font-bold">
            Internships &amp;{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </SectionReveal>
        <div className="relative space-y-10 border-l border-white/10 pl-4">
          {/* animated timeline line */}
          <TimelineEntry
            index={0}
            title="AI/ML Engineering Internship"
            company="DevelopersHub"
            duration="2 months"
            bullets={[
              "Data preprocessing and dataset preparation",
              "Trained and evaluated multiple ML models on different datasets using PyTorch",
              "Built and deployed demos using Streamlit and Gradio",
              "Worked with CNN-based image classification",
            ]}
          />
          <TimelineEntry
            index={1}
            title="Generative AI Internship"
            company="KICKS, UET Lahore"
            duration="2 months"
            bullets={[
              "Built a RAG-based chatbot (retrieval-augmented generation)",
              "Prompt engineering and iterative improvement",
              "Worked with LLM-based pipelines and practical GenAI applications",
              "Fine-tuning and model optimization",
            ]}
          />
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="bg-white/2 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionReveal>
            <h2 className="mb-10 text-3xl font-bold">
              Technical{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
          </SectionReveal>
          <div className="grid gap-10 md:grid-cols-2">
            <SectionReveal>
              <h3 className="mb-4 font-semibold text-blue-400">AI/ML &amp; GenAI</h3>
              <div className="flex flex-wrap gap-2">
                {aiSkills.map((s, i) => (
                  <SkillTag key={s} label={s} index={i} />
                ))}
              </div>
            </SectionReveal>
            <SectionReveal>
              <h3 className="mb-4 font-semibold text-purple-400">Full Stack</h3>
              <div className="flex flex-wrap gap-2">
                {webSkills.map((s, i) => (
                  <SkillTag key={s} label={s} index={i} />
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
        <SectionReveal>
          <h2 className="mb-10 text-3xl font-bold">
            Other{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </SectionReveal>
        <div className="grid gap-6 sm:grid-cols-2">
          <ProjectCard
            title="RAG-Based Chatbot"
            desc="Document ingestion, embeddings, retrieval + generation pipeline."
            tech={["Python", "LangChain", "Vector DB", "FastAPI"]}
            image="/AI.png"
          />
          <ProjectCard
            title="ML Model Deployments"
            desc="Multiple ML models deployed using Streamlit and Gradio interfaces."
            tech={["PyTorch", "Streamlit", "Gradio", "Python"]}
            image="/Django.png"
          />
          <ProjectCard
            title="TravelWithArslan"
            desc="Full-stack travel platform with dynamic listings and bookings."
            tech={["Django", "React", "MongoDB"]}
            image="/React.png"
          />
          <ProjectCard
            title="Flutter Mobile App"
            desc="Cross-platform mobile application with clean UI and offline support."
            tech={["Flutter", "Dart"]}
            image="/flutter.png"
          />
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="bg-white/2 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <SectionReveal>
            <h2 className="mb-8 text-3xl font-bold">
              Get in{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <div className="mb-8 flex flex-wrap gap-4 text-sm">
              <a
                href="mailto:arslankhalid2697@gmail.com"
                className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 transition hover:border-blue-500 hover:text-blue-400"
              >
                ✉ arslankhalid2697@gmail.com
              </a>
              <a
                href="https://github.com/mernstac"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 transition hover:border-blue-500 hover:text-blue-400"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/arslan-khalid"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 transition hover:border-blue-500 hover:text-blue-400"
              >
                LinkedIn
              </a>
              <a
                href={cvPath}
                download
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2 font-medium transition hover:opacity-90"
              >
                Download CV
              </a>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <h3 className="font-semibold text-white">Send a message</h3>
              <input
                type="text"
                placeholder="Your name"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500"
              />
              <input
                type="email"
                placeholder="Your email"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500"
              />
              <textarea
                rows={4}
                placeholder="Your message"
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 py-2 font-medium transition hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </SectionReveal>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        <p className="mb-2">© {new Date().getFullYear()} Arslan Khalid</p>
        <div className="flex justify-center gap-4">
          <a
            href="https://github.com/mernstac"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-blue-400"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/arslan-khalid"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-blue-400"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
