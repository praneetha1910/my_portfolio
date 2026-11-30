import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, Menu, X, Trophy, Award, Medal, ArrowUpRight, Code2, FlaskConical, User, ArrowUp, Phone, Send } from "lucide-react";
import { SiLeetcode, SiHackerrank, SiCodechef } from "react-icons/si";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lakshmi Praneetha Donepudi — AI/ML & Data Engineering Portfolio" },
      { name: "description", content: "CSE student exploring AI, machine learning, data engineering and research. Projects, skills, certifications and contact." },
      { property: "og:title", content: "Lakshmi Praneetha Donepudi — Portfolio" },
      { property: "og:description", content: "Aspiring AI/ML Engineer, Data Engineer and research enthusiast." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: PHOTO_URL },
      { name: "twitter:image", content: PHOTO_URL },
    ],
  }),
  component: Index,
});

const EMAIL = "praneethadonepudi@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/lakshmi-praneetha-donepudi-809132325/";
const GITHUB = "https://github.com/praneetha1910";
const RESUME_URL = "/Praneetha_Resume.pdf";
const PHOTO_URL = "/profile.jpeg";

const nav = ["Home","About","Education","Skills","Projects","Research","Certifications","Achievements","Profiles","Contact"];

const skills: [string, string[]][] = [
  ["Programming", ["Python","C","C++","Java (Basic)"]],
  ["Databases", ["SQL","MySQL","SQLite3"]],
  ["CS Fundamentals", ["Data Structures","DBMS","Operating Systems"]],
  ["Web", ["HTML","CSS","JavaScript"]],
  ["Frameworks & Backend", ["React","FastAPI","REST APIs"]],
  ["Data & ML", ["Pandas","NumPy","Isolation Forest"]],
  ["Tools", ["Git","GitHub","MS Excel","Power BI"]],
];

const projects = [
  { tag: "SIH 2026 · Team SATLYTICS", title: "Satellite Telemetry Anomaly Detection", desc: "Anomaly detection for satellite telemetry using Isolation Forest and Autoencoders, with a FastAPI backend and a dashboard to visualize results.", tech: ["Python","Machine Learning","FastAPI","Isolation Forest","Autoencoders"], url: "https://github.com/praneetha1910/SIH_PROTOTYPE--SATLYTICS-" },
  { tag: "Civic Tech", title: "Smart Utility Intelligence Platform", desc: "A platform concept for managing community complaints and utility issues — React interfaces, complaint workflows, FastAPI and SQLite services.", tech: ["Python","React","JavaScript","FastAPI","SQLite","REST APIs"], url: "https://github.com/praneetha1910/smart-utility-intelligence" },
];

const certs = [
  { name: "The Joy of Computing using Python", org: "NPTEL", badge: "Elite + Gold · 92%", url: "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs103/Course/NPTEL25CS103S105930061610295994.pdf" },
  { name: "Introduction to Industry 4.0 & Industrial IoT", org: "NPTEL", badge: "Elite + Silver · 76%", url: "https://beta.nptel.ac.in/verify/NOC-T0Y1-WR6Z-QR5XF" },
  { name: "C Essentials 1", org: "Cisco", badge: "", url: "https://www.credly.com/badges/b88c4e53-56f2-4ecf-9367-5949810c882c/public_url" },
  { name: "Relational Model (SQL) to MongoDB Document Model", org: "MongoDB", badge: "", url: "https://www.credly.com/badges/a661038c-567b-4b5b-b1c0-064e1de39a85/public_url" },
  { name: "Getting Started with AI", org: "Cisco", badge: "", url: "https://www.credly.com/badges/38d16e66-fbf3-4a20-845c-a9d025ee646a/public_url" },
  { name: "IT Specialist – HTML & CSS", org: "Certiport", badge: "", url: "https://www.credly.com/badges/d1d33570-78cb-418a-988b-c92cacc15889/public_url" },
];

const profiles = [
  { name: "LeetCode", desc: "Solving Data Structures and Algorithms problems.", url: "https://leetcode.com/u/praneetha1910/", icon: SiLeetcode, iconClassName: "text-[#ffa116]" },
  { name: "HackerRank", desc: "Python, C programming and SQL.", url: "https://www.hackerrank.com/profile/24p31a0522", icon: SiHackerrank, iconClassName: "text-[#2ec866]" },
  { name: "CodeChef", desc: "Username: band_river_37", url: "https://www.codechef.com/users/band_river_37", icon: SiCodechef, iconClassName: "text-[#ad9d5d]" },
];

function SectionTitle({ children, kicker }: { children: string; kicker?: string }) {
  return (
    <div className="mb-12 text-center">
      {kicker && <p className="font-serif text-2xl italic text-muted-foreground">{kicker}</p>}
      <h2 className="heading-xl text-5xl md:text-7xl">{children}</h2>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setSubmissionStatus("idle");

    try {
      await emailjs.sendForm(
        import.meta.env["VITE_EMAILJS_SERVICE_ID"],
        import.meta.env["VITE_EMAILJS_TEMPLATE_ID"],
        form,
        { publicKey: import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] },
      );
      form.reset();
      setSubmissionStatus("success");
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      setSubmissionStatus("error");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-serif text-3xl italic">Praneetha.</a>
          <nav className="hidden gap-6 text-sm font-medium xl:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="transition-colors hover:text-accent">{n}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105">View Resume</a>
            <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col gap-3 border-t px-6 py-4 xl:hidden">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>)}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-12 lg:grid-cols-12 lg:pt-16">
          <h1 className="fade-up text-center font-serif text-7xl italic md:text-9xl lg:col-span-12">Hey, there</h1>
          <div className="flex flex-col justify-end gap-8 lg:col-span-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-card px-4 py-2 text-sm shadow-soft">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent" /> Open to internships & research
            </span>
            <p className="heading-xl text-6xl md:text-7xl">I am<br />Praneetha</p>
            <p className="text-sm text-muted-foreground">Lakshmi Praneetha Donepudi</p>
          </div>
          <div className="lg:col-span-4">
            <div className="mx-auto flex aspect-[3/4] max-w-sm items-center justify-center overflow-hidden rounded-[2rem] bg-secondary shadow-soft">
              {PHOTO_URL ? <img src={PHOTO_URL} alt="Lakshmi Praneetha Donepudi" className="h-full w-full object-cover" /> : <User className="h-24 w-24 text-muted-foreground" strokeWidth={1} />}
            </div>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4">
            <p className="text-sm leading-relaxed">Passionate about building intelligent solutions, exploring data-driven technologies, and turning ideas into meaningful technical applications.</p>
            <p className="heading-xl text-4xl md:text-5xl">AI / ML &amp; Data<br />Engineer<br />in the making</p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground">Explore my work</a>
              <a href={RESUME_URL} download="Lakshmi_Praneetha_Donepudi_Resume.pdf" className="rounded-full border border-foreground px-5 py-2.5 text-sm">Download Resume</a>
            </div>
            <div className="flex gap-4">
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="h-5 w-5" /></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle kicker="a little">About me</SectionTitle>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>I am a third-year Computer Science Engineering student with a growing expertise in programming, data structures, and software development. My interests include data-driven technologies, artificial intelligence, and research-oriented problem solving.</p>
            <p>I enjoy exploring new concepts, developing practical applications, and turning ideas into meaningful technical solutions — committed to continuous learning and real-world experience.</p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border">
            {["AI & Machine Learning","Data Engineering","Software Development","Research & Innovation","Problem Solving"].map((t, i) => (
              <div key={t} className="bg-card p-6">
                <p className="font-serif text-3xl italic text-muted-foreground">0{i + 1}</p>
                <p className="mt-4 font-semibold">{t}</p>
              </div>
            ))}
            <div className="flex items-center justify-center bg-secondary p-6"><span className="heading-xl text-5xl">9.05</span><span className="ml-2 text-xs text-muted-foreground">CGPA</span></div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="bg-secondary py-24">
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle>Education</SectionTitle>
          {[
            ["Aug 2024 – May 2028","B.Tech – Computer Science & Engineering","Aditya College of Engineering and Technology","CGPA 9.05/10"],
            ["2022 – 2024","Intermediate – MPC","Sri Sai Aditya Junior College","95.20%"],
            ["2021 – 2022","SSC","Aditya School","95.50%"],
          ].map(([d,t,s,g], i) => (
            <div key={t} className="grid items-center gap-2 border-b py-8 md:grid-cols-[160px_1fr_auto]">
              <p className="text-sm text-muted-foreground">{d}</p>
              <div><p className="text-xl font-semibold">{t}</p><p className="text-muted-foreground">{s}</p></div>
              <p className={i === 0 ? "heading-xl text-3xl text-accent" : "font-semibold"}>{g}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
        <SectionTitle>Experience &amp; Skills</SectionTitle>
        {skills.map(([cat, items]) => (
          <div key={cat} className="grid gap-4 border-b py-6 md:grid-cols-[260px_1fr]">
            <p className="text-lg font-semibold">{cat}</p>
            <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="rounded-full border bg-card px-3 py-1 text-sm">{s}</span>)}</div>
          </div>
        ))}
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle>Recent Projects</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.title} className="group flex flex-col overflow-hidden rounded-[2rem] border bg-card shadow-soft">
              <div className="relative flex aspect-[16/9] items-end overflow-hidden bg-hero bg-secondary p-8">
                <span className="heading-xl absolute right-6 top-4 text-8xl text-foreground/10">0{i + 1}</span>
                <h3 className="heading-xl text-4xl">{p.title}</h3>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">{p.tag}</p>
                <p className="text-muted-foreground">{p.desc}</p>
                <div className="flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs">{t}</span>)}</div>
                <a href={p.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground">
                  <Github className="h-4 w-4" /> View repository <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionTitle kicker="beyond code">Research</SectionTitle>
          <div className="rounded-[2rem] border bg-card p-10 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3"><FlaskConical className="h-6 w-6 text-accent" /><h3 className="text-2xl font-semibold">Upcoming Chemistry Research Project</h3></div>
              <span className="rounded-full border border-accent px-3 py-1 text-xs font-semibold text-accent">Upcoming / In Progress</span>
            </div>
            <p className="mt-4 text-sm"><span className="font-semibold">Focus:</span> Improving yield and environmental aspects.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Exploring an interdisciplinary research direction involving chemistry, yield improvement, and environmental considerations, with an interest in understanding how scientific research and technology can contribute to practical and sustainable solutions.</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle>Certifications</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => {
            const body = (
              <>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.org}</p>
                <p className="mt-3 text-lg font-semibold leading-snug">{c.name}</p>
                {c.badge && <span className="mt-4 inline-block rounded-full bg-peach px-3 py-1 text-xs font-semibold">{c.badge}</span>}
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  View Certificate <ArrowUpRight className="h-4 w-4" />
                </span>
              </>
            );
            return (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-52 flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-soft"
              >
                {body}
              </a>
            );
          })}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle>Achievements</SectionTitle>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-[2rem] bg-primary p-10 text-primary-foreground lg:row-span-2">
              <Trophy className="h-10 w-10 text-peach" />
              <p className="heading-xl mt-8 text-5xl">EAMCET<br />College Top Rank</p>
              <p className="mt-6 opacity-80">Secured a top rank in Andhra Pradesh EAMCET and achieved a top position among students in my college.</p>
            </div>
            {[
              [Award, "First Prize", "Visual Representation Competition — Futuristic Library Design."],
              [Medal, "Second Prize", "Poster Presentation on Blockchain Technology."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Award;
              return (
                <div key={t as string} className="rounded-[2rem] border bg-card p-8 lg:col-span-2">
                  <I className="h-7 w-7 text-accent" />
                  <p className="heading-xl mt-4 text-3xl">{t as string}</p>
                  <p className="mt-2 text-muted-foreground">{d as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROFILES */}
      <section id="profiles" className="mx-auto max-w-6xl px-6 py-24">
        <SectionTitle>Coding Profiles</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-56 flex-col gap-3 rounded-2xl border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-peach" aria-hidden="true">
                <p.icon className={`h-7 w-7 ${p.iconClassName}`} />
              </span>
              <p className="text-xl font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent">
                Visit Profile <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden py-28">
        <div className="absolute inset-0 bg-hero" />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-5xl italic leading-tight md:text-7xl">Let's Start a Conversation</h2>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">Have an opportunity, an idea, or just want to connect? I'd love to hear from you.</p>
          </div>
          <form
            className="rounded-[2rem] border bg-card/90 p-6 shadow-soft backdrop-blur-sm md:p-10"
            onSubmit={handleContactSubmit}
          >
            <input type="hidden" name="to_email" value={EMAIL} />
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required className="h-12 rounded-xl border-border bg-background/70 px-4 transition-colors focus-visible:border-accent" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email Address</Label>
                <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required className="h-12 rounded-xl border-border bg-background/70 px-4 transition-colors focus-visible:border-accent" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required className="h-12 rounded-xl border-border bg-background/70 px-4 transition-colors focus-visible:border-accent" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" name="message" placeholder="Write your message here..." required className="min-h-36 resize-y rounded-xl border-border bg-background/70 px-4 py-3 transition-colors focus-visible:border-accent" />
              </div>
            </div>
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
              <div aria-live="polite" className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                {submissionStatus === "success" && <p role="status">Your message was sent successfully. Thank you for reaching out!</p>}
                {submissionStatus === "error" && <p role="alert">Your message could not be sent. Please try again.</p>}
                {submissionStatus === "idle" && <p>Your message will be sent directly to my inbox.</p>}
              </div>
              <button type="submit" disabled={isSending} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
                {isSending ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="tel:+918501942006" aria-label="Call +91 85019 42006" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-card/60 px-4 py-2 text-sm transition-colors hover:border-foreground"><Phone className="h-4 w-4" /> +91 85019 42006</a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-card/60 px-4 py-2 text-sm transition-colors hover:border-foreground"><Mail className="h-4 w-4" /> Email</a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-card/60 px-4 py-2 text-sm transition-colors hover:border-foreground"><Github className="h-4 w-4" /> GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-card/60 px-4 py-2 text-sm transition-colors hover:border-foreground"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <p>Designed and built with curiosity by Lakshmi Praneetha Donepudi. © {new Date().getFullYear()}</p>
          <div className="flex items-center gap-4">
            <a href={GITHUB} aria-label="GitHub"><Github className="h-4 w-4" /></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail className="h-4 w-4" /></a>
            <a href="#home" className="inline-flex items-center gap-1">Top <ArrowUp className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
