import { Github, Linkedin, Mail } from 'lucide-react';

export default function SocialLinks({ showEmail = false, size = 'md' }) {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const iconSize = size === 'sm' ? 16 : 18;

  const links = [
    {
      label: 'GitHub',
      href: 'https://github.com/sparoo0607-cyber',
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jeeru-karthik-reddy',
      icon: Linkedin,
      external: true,
    },
    ...(showEmail
      ? [
          {
            label: 'Email',
            href: 'mailto:karthikreddyjeeru7@gmail.com',
            icon: Mail,
            external: false,
          },
        ]
      : []),
  ];

  return (
    <div className="flex items-center gap-2.5">
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.label}
            className={`inline-flex ${dim} items-center justify-center rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[2px_2px_0px_#242522] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--accent-coral)] hover:text-[#242522] hover:shadow-[3px_3px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11] dark:hover:shadow-[3px_3px_0px_#0B0E11]`}
          >
            <Icon size={iconSize} strokeWidth={2} />
          </a>
        );
      })}
    </div>
  );
}
