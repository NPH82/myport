import { Github, Linkedin, Mail } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { FadeIn } from '@/components/motion';

export const metadata = {
  title: 'Contact | Nicolas Hoey',
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <FadeIn>
      <div className="text-center">
        {/* Carpenter's square heading */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div
            className="w-5 h-7 border-l-2 border-t-2 border-amber-500/40 dark:border-amber-400/30"
            aria-hidden="true"
          />
          <h1 className="text-4xl font-bold">
            Get in Touch
          </h1>
        </div>
        <p className="mt-4 text-lg text-[#6b5a47] dark:text-[#b8a48d]">
          Have a question or want to connect? Send me a message and I&apos;ll
          get back to you.
        </p>
      </div>
      </FadeIn>

      <div className="mt-12 grid gap-12 md:grid-cols-5">
        {/* Form — takes 3 of 5 columns */}
        <FadeIn className="md:col-span-3" delay={0.15}>
          <ContactForm />
        </FadeIn>

        {/* Sidebar */}
        <FadeIn delay={0.3} className="md:col-span-2">
        <aside>
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-[#241c14] p-6">
            <h2 className="text-lg font-semibold">
              Connect
            </h2>
            <p className="mt-2 text-sm text-[#6b5a47] dark:text-[#b8a48d]">
              You can also find me on these platforms.
            </p>

            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href="mailto:nicolasphoey@gmail.com"
                  className="flex items-center gap-3 text-[#5c4a38] dark:text-[#c4b39e] transition-colors hover:text-amber-700 dark:hover:text-amber-400"
                >
                  <Mail className="h-5 w-5" />
                  nicolasphoey@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/NPH82"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#5c4a38] dark:text-[#c4b39e] transition-colors hover:text-amber-700 dark:hover:text-amber-400"
                >
                  <Github className="h-5 w-5" />
                  github.com/NPH82
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/nicolas-hoey-a103a0154/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#5c4a38] dark:text-[#c4b39e] transition-colors hover:text-amber-700 dark:hover:text-amber-400"
                >
                  <Linkedin className="h-5 w-5" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </aside>
        </FadeIn>
      </div>
    </section>
  );
}
