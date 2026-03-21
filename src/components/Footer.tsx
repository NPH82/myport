import { Github, Linkedin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#f3ece2] dark:bg-[#1a130d]"
      role="contentinfo"
    >
      {/* Grain inlay border */}
      <div
        className="h-[3px]"
        style={{
          background:
            'repeating-linear-gradient(90deg, #c4a882 0px, #b4896c 3px, #d4c5a9 6px, #a0774f 9px, #c4a882 12px)',
          opacity: 0.35,
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-[#8a7660]">
            &copy; {currentYear} Nicolas Hoey. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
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
        </div>
      </div>
    </footer>
  );
}
