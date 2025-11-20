import { siteConfig } from "@/data/config"
import { Github, Linkedin, Twitter, ArrowUpRight, ExternalLink } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <main className="min-h-screen max-w-[600px] mx-auto px-6 py-12 md:py-20 space-y-20">
      {/* Header / Hero */}
      <section className="space-y-8 animate-fade-in">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1 font-bold text-xl tracking-tighter">
            <span className="text-accent">//</span>
            <span>SP</span>
          </div>

          <ThemeToggle />
        </div>

        <div className="flex flex-col-reverse md:flex-row gap-8 md:items-start justify-between">
          <div className="space-y-6 max-w-md">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Hey, I'm <span className="text-accent">{siteConfig.name}</span>!
            </h1>

            <div className="space-y-4 text-muted leading-relaxed">
              <p>{siteConfig.bio}</p>
              <div className="flex items-center gap-2 text-sm">
                <span>Based in {siteConfig.location}</span>
                <span className="text-lg">{siteConfig.locationFlag}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`mailto:${siteConfig.github}`}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-border font-medium text-sm hover:bg-accent/5 hover:border-accent/50 transition-colors"
              >
                Github
              </Link>
              <Link
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-border font-medium text-sm hover:bg-accent/5 hover:border-accent/50 transition-colors"
              >
                Send an email
              </Link>
            </div>

            <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium pt-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              {siteConfig.status}
            </div>
          </div>

          <div className="relative shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-accent/10 border-2 border-accent/20 overflow-hidden flex items-center justify-center">
              <img
                src="/images/design-mode/zbDKqXGy_400x400.jpg"
                alt="Developer Mascot"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Projects</h2>
        <div className="grid gap-4">
          {siteConfig.projects.map((project) => (
            <div
              key={project.title}
              className="group block p-5 rounded-xl border border-border bg-card hover:border-accent/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold group-hover:text-accent transition-colors">{project.title}</h3>
                <div className="flex gap-2">
                  {project.isSold && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wide">
                      Sold
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-3">{project.description}</p>
              <div className="flex gap-3 text-sm">
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Code</span>
                </Link>
                {project.liveLink && (
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Skills</h2>

        <div className="space-y-5">
          {/* Backend */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {siteConfig.skills.backend.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex px-3 py-1.5 rounded-md bg-accent/10 text-foreground text-sm font-medium border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Database */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Database</h3>
            <div className="flex flex-wrap gap-2">
              {siteConfig.skills.database.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex px-3 py-1.5 rounded-md bg-accent/10 text-foreground text-sm font-medium border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {siteConfig.skills.languages.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex px-3 py-1.5 rounded-md bg-accent/10 text-foreground text-sm font-medium border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Tools & Platforms</h3>
            <div className="flex flex-wrap gap-2">
              {siteConfig.skills.tools.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex px-3 py-1.5 rounded-md bg-accent/10 text-foreground text-sm font-medium border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Computer Science */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Computer Science</h3>
            <div className="flex flex-wrap gap-2">
              {siteConfig.skills.computerScience.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex px-3 py-1.5 rounded-md bg-accent/10 text-foreground text-sm font-medium border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.25s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Education</h2>
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-foreground">{siteConfig.education.university}</h3>
            <span className="text-sm text-muted-foreground">{siteConfig.education.cgpa}</span>
          </div>
          <p className="text-sm text-muted leading-relaxed">{siteConfig.education.degree}</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{siteConfig.education.duration}</span>
            <span>•</span>
            <span>{siteConfig.education.location}</span>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {siteConfig.stack.map((tech) => (
            <div
              key={tech.name}
              className="inline-flex items-center px-3 py-1.5 rounded-md bg-accent/10 text-foreground text-sm font-medium border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors cursor-default"
            >
              {tech.name}
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Achievements</h2>
        <ul className="space-y-3">
          {siteConfig.achievements.map((achievement, index) => (
            <li key={index} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
              <span className="text-accent mt-1">•</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Find Me On */}
      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.5s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Find me on</h2>
        <div className="flex flex-col gap-2">
          <Link
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 -mx-3 rounded-lg hover:bg-accent/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="font-medium">Github</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
          </Link>
          <Link
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 -mx-3 rounded-lg hover:bg-accent/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="font-medium">LinkedIn</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
          </Link>
          <Link
            href={siteConfig.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 -mx-3 rounded-lg hover:bg-accent/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="font-medium">Twitter</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
          </Link>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="space-y-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Get in touch</h2>
        <p className="text-muted leading-relaxed">
          If you want to chat about a project or just say hi, feel free to{" "}
          <Link
            href={`mailto:${siteConfig.email}`}
            className="text-foreground font-medium underline decoration-accent/50 hover:decoration-accent transition-all"
          >
            send me an email
          </Link>
          .
        </p>
      </section>

      {/* Footer */}
      <footer
        className="pt-12 pb-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border animate-fade-in"
        style={{ animationDelay: "0.7s" }}
      >
        <p>
          Built with <span className="text-red-500">♥</span> by {siteConfig.name}
        </p>
        <Link
          href={siteConfig.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          This website is open source
        </Link>
      </footer>
    </main>
  )
}
