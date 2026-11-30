import React from 'react';
import { User, Layers, Cpu, GraduationCap, Mail } from 'lucide-react';

export default function MobileBottomNav({ activeSection }) {
  const items = [
    { id: 'about', label: 'About', icon: User, href: '#about' },
    { id: 'projects', label: 'Work', icon: Layers, href: '#projects' },
    { id: 'skills', label: 'Skills', icon: Cpu, href: '#skills' },
    { id: 'education', label: 'Education', icon: GraduationCap, href: '#education' },
    { id: 'contact', label: 'Contact', icon: Mail, href: '#contact' }
  ];

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 pointer-events-none flex justify-center">
      <nav className="pointer-events-auto w-full max-w-sm px-2 py-1.5 rounded-2xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200/90 dark:border-zinc-800/90 shadow-2xl flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all active:scale-95 ${
                isActive
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
