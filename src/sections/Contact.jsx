import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import ContactLink from '../components/ContactLink';
import { RooftopSketch } from '../components/Illustrations';

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: 'karthikreddyjeeru7@gmail.com',
    href: 'mailto:karthikreddyjeeru7@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'Phone',
    value: '+91 7093391699',
    href: 'tel:+917093391699',
    icon: Phone,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/jeeru-karthik-reddy',
    href: 'https://www.linkedin.com/in/jeeru-karthik-reddy',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/sparoo0607-cyber',
    href: 'https://github.com/sparoo0607-cyber',
    icon: Github,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="ink-card relative overflow-hidden bg-[var(--accent-coral-soft)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Prompt */}
            <div className="lg:col-span-5">
              <div className="editorial-tag">
                <span>CONTACT</span>
              </div>

              <h2 className="font-display mt-5 text-3xl leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem]">
                Have an idea?{' '}
                <span className="italic text-[var(--accent-coral)]">
                  Let&apos;s build something.
                </span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem]">
                Open to interesting ideas, collaborations, opportunities and conversations about
                technology.
              </p>

              <p className="mt-4 border-l-[3px] border-[var(--accent-coral)] pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Whether it&apos;s a product idea, a hackathon collaboration, or a deep dive into web
                development and cybersecurity — feel free to reach out directly.
              </p>
            </div>

            {/* Right Four Direct Contact Options (No Form) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {CONTACT_ITEMS.map((item) => (
                <ContactLink
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                  href={item.href}
                  external={item.external}
                />
              ))}
            </div>
          </div>

          {/* Architectural Rooftop Accent */}
          <div className="pointer-events-none mt-6 hidden justify-end opacity-90 sm:flex lg:mt-3">
            <RooftopSketch />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
