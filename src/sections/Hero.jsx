import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import heroDayBg from '../../images/Cozy Coder’s Workspace Haven.png';
import heroNightBg from '../../images/Cozy Nighttime Coder Workspace.png';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#F3EBDD] text-[#242522] transition-colors duration-300 dark:bg-[#171B20] dark:text-[#F3EBDD]"
    >
      {/* Desktop & Tablet Full-Bleed Background Illustration (Zero overlays, blur, or gradients) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <div
          className="block h-full w-full bg-cover bg-center bg-no-repeat dark:hidden"
          style={{ backgroundImage: `url("${heroDayBg}")` }}
        />
        <div
          className="hidden h-full w-full bg-cover bg-center bg-no-repeat dark:block"
          style={{ backgroundImage: `url("${heroNightBg}")` }}
        />
      </div>

      {/* Hero Foreground Layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center px-6 pt-12 pb-10 sm:px-10 md:min-h-[82svh] md:py-16 md:pl-[11%] lg:min-h-[100svh] lg:pl-[12.5%] xl:pl-[13.5%]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-xl md:max-w-[350px] lg:max-w-[445px] xl:max-w-[510px]"
        >
          {/* Introductory Label */}
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#557F7B] dark:text-[#8ABEB9] sm:text-[0.8rem]">
            HELLO, I&apos;M
          </p>

          {/* Main Heading — Bold DM Serif Display */}
          <h1 className="font-display mt-3 text-[2.85rem] leading-[0.98] tracking-tight text-[#242522] dark:text-[#F3EBDD] sm:text-6xl md:text-[3.3rem] lg:text-[4.15rem] xl:text-[4.65rem]">
            KARTHIK REDDY.
          </h1>

          {/* Supporting Headline */}
          <p className="mt-4 text-xl font-semibold leading-snug text-[#242522] dark:text-[#F3EBDD] sm:text-2xl lg:text-[1.55rem]">
            Building ideas into digital experiences.
          </p>

          {/* Description */}
          <p className="mt-3 text-[0.95rem] font-medium leading-relaxed text-[#557F7B] dark:text-[#8ABEB9] sm:text-base lg:text-[1.04rem]">
            Developer. Cybersecurity Enthusiast. Curious Builder.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.a
              href="#projects"
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#242522] bg-[#557F7B] px-5 py-3 text-sm font-semibold text-[#FFFDF8] shadow-[3px_3px_0px_#242522] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#496E6A] hover:shadow-[4.5px_4.5px_0px_#242522] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1.5px_1.5px_0px_#242522] dark:border-[#4B5550] dark:bg-[#557F7B] dark:text-[#FFFDF8] dark:shadow-[3px_3px_0px_#0B0E11] dark:hover:border-[#D98578] dark:hover:bg-[#5F8D88] dark:hover:shadow-[4.5px_4.5px_0px_#0B0E11]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </motion.a>

            <motion.a
              href="#contact"
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#242522] bg-[#FFFDF8] px-5 py-3 text-sm font-semibold text-[#242522] shadow-[3px_3px_0px_#242522] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#F7EFE1] hover:shadow-[4.5px_4.5px_0px_#242522] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1.5px_1.5px_0px_#242522] dark:border-[#4B5550] dark:bg-[#202522] dark:text-[#F3EBDD] dark:shadow-[3px_3px_0px_#0B0E11] dark:hover:border-[#D98578] dark:hover:bg-[#272D2A] dark:hover:shadow-[4.5px_4.5px_0px_#0B0E11]"
            >
              <span>Get In Touch</span>
              <Mail size={16} strokeWidth={2.1} />
            </motion.a>
          </div>

          {/* Subtle Social Links */}
          <div className="mt-7 flex items-center gap-5">
            <a
              href="https://github.com/sparoo0607-cyber"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#242522]/85 transition-colors hover:text-[#557F7B] dark:text-[#B9B4AA] dark:hover:text-[#D98578]"
            >
              <Github size={17} strokeWidth={2} />
              <span>GitHub</span>
            </a>

            <span
              aria-hidden="true"
              className="h-3.5 w-[1.5px] bg-[#242522]/25 dark:bg-[#B9B4AA]/30"
            />

            <a
              href="https://www.linkedin.com/in/jeeru-karthik-reddy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#242522]/85 transition-colors hover:text-[#557F7B] dark:text-[#B9B4AA] dark:hover:text-[#D98578]"
            >
              <Linkedin size={17} strokeWidth={2} />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Mobile Carefully Cropped Illustration */}
      <div className="block md:hidden">
        <div
          role="img"
          aria-label="Illustrated cozy developer workspace with desk lamp, books, laptop code editor, and city window"
          className="block h-[270px] w-full border-t border-[#242522]/15 bg-cover bg-[position:76%_center] bg-no-repeat dark:hidden sm:h-[340px]"
          style={{ backgroundImage: `url("${heroDayBg}")` }}
        />
        <div
          role="img"
          aria-label="Illustrated cozy nighttime developer workspace with warm desk lamp, books, glowing laptop code editor, and moonlit window"
          className="hidden h-[270px] w-full border-t border-[#F3EBDD]/12 bg-cover bg-[position:76%_center] bg-no-repeat dark:block sm:h-[340px]"
          style={{ backgroundImage: `url("${heroNightBg}")` }}
        />
      </div>
    </section>
  );
}
