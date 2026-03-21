import { Github, Linkedin, ArrowDown, FileText } from 'lucide-react';
import Image from 'next/image';
import { FadeIn } from './motion';

export function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center px-4 py-24 sm:py-32 text-center"
      aria-label="Introduction"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-100/60 to-transparent dark:from-amber-950/30 dark:to-transparent" />

      {/* Profile photo */}
      <FadeIn delay={0}>
      <div className="mb-6 h-32 w-32 rounded-full overflow-hidden ring-4 ring-amber-200 dark:ring-amber-800 shadow-lg">
        <Image
          src="/images/Profile_picture.jpg"
          alt="Nicolas Hoey"
          width={128}
          height={128}
          className="h-full w-full object-cover"
          priority
        />
      </div>
      </FadeIn>

      <FadeIn delay={0.15}>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#2c1a0e] dark:text-[#f0e6d9]">
        Nic Hoey
      </h1>
      {/* Inlay strip */}
      <div className="mt-4 mx-auto w-52 h-[3px] rounded-full bg-gradient-to-r from-amber-600 via-amber-800 to-amber-600 dark:from-amber-500 dark:via-amber-700 dark:to-amber-500" />
      </FadeIn>

      <FadeIn delay={0.3}>
      <p className="mt-4 text-lg sm:text-xl text-[#7a5c3e] dark:text-amber-400 max-w-2xl font-medium">
        Program Scrum Master &middot; Agile Transformation Leader &middot; Full Stack Developer
      </p>

      <p className="mt-4 text-base text-[#6b5a47] dark:text-[#b8a48d] max-w-2xl leading-relaxed">
        Results-driven Program Scrum Master and Full Stack Developer with expertise in
        driving engineering quality, Agile maturity, and delivery effectiveness. Leading
        program teams of 8 Scrum Masters and guiding 50+ developers with 99%+ automation coverage
        across enterprise-scale Scrum@Scale implementations.
      </p>

      {/* Location */}
      <p className="mt-3 text-sm text-[#9a8570] dark:text-[#8a7660]">
        Natick, MA
      </p>
      </FadeIn>

      {/* CTA Buttons */}
      <FadeIn delay={0.45}>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#experience"
          className="inline-flex items-center gap-2 rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          View Experience
          <ArrowDown className="w-4 h-4" />
        </a>
        <a
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-700 px-5 py-2.5 text-sm font-semibold hover:bg-amber-50 dark:hover:bg-amber-950 transition-colors"
        >
          Get in Touch
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-700 px-5 py-2.5 text-sm font-semibold hover:bg-amber-50 dark:hover:bg-amber-950 transition-colors"
        >
          <FileText className="w-4 h-4" />
          Download Resume
        </a>
      </div>
      </FadeIn>

      {/* Social Icons */}
      <FadeIn delay={0.55}>
      <div className="mt-6 flex items-center gap-4">
        <a
          href="https://github.com/NPH82"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9a8570] hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
          aria-label="GitHub profile"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/nicolas-hoey-a103a0154/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9a8570] hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
          aria-label="LinkedIn profile"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
      </FadeIn>
    </section>
  );
}
