/* eslint-disable react-refresh/only-export-components */
import { useMemo, useState } from 'react';
import {
  Award,
  BriefcaseBusiness,
  Car,
  CodeXml,
  Download,
  ExternalLink,
  FolderKanban,
  Github,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  Moon,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import config from '../config';
import { useLanguage, useTheme, type Language } from '../contexts';
import { useLabels } from './labels';
import Tilt from './Tilt';
import { IconTile } from './shared';
import { experienceData, experienceDataAr, experienceDataEn } from '../data/experience';
import { projectsData, projectFilterCategories, type Project } from '../data/projects';
import { skillCategories } from '../data/skills';
import { educationData, languagesData } from '../data/education';
import { certificationsData, certificationGroups } from '../data/certifications';

export type AppId = 'about' | 'experience' | 'projects' | 'skills' | 'education' | 'contact' | 'settings';

export interface AppDef {
  id: AppId;
  icon: LucideIcon;
  /** Couleurs du dégradé de l'icône : [clair, foncé]. */
  colors: [string, string];
  navKey: string;
  size: { w: number; h: number };
}

export const apps: AppDef[] = [
  { id: 'about', icon: UserRound, colors: ['#ffb8a8', '#ee6f73'], navKey: 'nav.about', size: { w: 760, h: 520 } },
  { id: 'experience', icon: BriefcaseBusiness, colors: ['#93dccf', '#2f948a'], navKey: 'nav.experience', size: { w: 720, h: 540 } },
  { id: 'projects', icon: FolderKanban, colors: ['#a9bcff', '#5a64ee'], navKey: 'nav.projects', size: { w: 860, h: 580 } },
  { id: 'skills', icon: CodeXml, colors: ['#ffd98f', '#f0962e'], navKey: 'nav.skills', size: { w: 700, h: 520 } },
  { id: 'education', icon: GraduationCap, colors: ['#d8bfff', '#8d5ff0'], navKey: 'nav.education', size: { w: 720, h: 560 } },
  { id: 'contact', icon: Send, colors: ['#a6ebc0', '#25a865'], navKey: 'nav.contact', size: { w: 640, h: 560 } },
  { id: 'settings', icon: SlidersHorizontal, colors: ['#dfe2e8', '#7e8796'], navKey: 'settings', size: { w: 480, h: 360 } },
];

/** Icône moderne pour chaque emoji des données d'expérience (les données restent inchangées). */
const experienceIcons: Record<string, { icon: LucideIcon; colors: [string, string] }> = {
  '🔍': { icon: Search, colors: ['#ffb8a8', '#ee6f73'] },
  '💼': { icon: BriefcaseBusiness, colors: ['#93dccf', '#2f948a'] },
  '💻': { icon: Laptop, colors: ['#a9bcff', '#5a64ee'] },
  '🚗': { icon: Car, colors: ['#ffd98f', '#f0962e'] },
  '🛡️': { icon: ShieldCheck, colors: ['#a6ebc0', '#25a865'] },
};
const defaultExperienceIcon = { icon: BriefcaseBusiness, colors: ['#d8bfff', '#8d5ff0'] as [string, string] };

export const pick = <T,>(lang: Language, fr: T, en: T, ar: T): T => (lang === 'en' ? en : lang === 'ar' ? ar : fr);

/* ------------------------------------------------------------------ */
/* Petits composants partagés                                          */
/* ------------------------------------------------------------------ */

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full bg-black/5 dark:bg-white/10 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:text-gray-200">
    {children}
  </span>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{children}</h3>
);

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-black/5 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 ${className}`}>
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* À propos                                                            */
/* ------------------------------------------------------------------ */

export function AboutContent() {
  const { t, language } = useLanguage();
  const L = useLabels(language);
  const keys = ['fullstack', 'ai', 'automation', 'mobile', 'devops', 'teamwork'] as const;

  return (
    <div className="space-y-5">
      <Card className="flex items-center gap-4">
        <img src="/profile.jpg" alt={config.name} className="h-16 w-16 shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{config.name}</h2>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {t('hero.available')}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">{t('hero.title')}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <MapPin size={12} /> {config.location}
          </p>
        </div>
      </Card>

      <Card>
        <p
          className="text-sm leading-relaxed text-gray-700 dark:text-gray-200 [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: t('about.intro1') }}
        />
        <p
          className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-200 [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: t('about.intro2') }}
        />
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {keys.map((k) => (
          <Tilt key={k} max={10}>
            <Card className="h-full">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{t(`about.highlights.${k}.title`)}</h4>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">{t(`about.highlights.${k}.description`)}</p>
            </Card>
          </Tilt>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href={config.cvLink}
          download
          className="inline-flex items-center gap-2 rounded-full bg-[#007aff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
        >
          <Download size={16} /> {t('hero.cta')}
        </a>
        <a
          href={config.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-black/10 dark:hover:bg-white/20"
        >
          <Github size={16} /> {L.github}
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Expériences                                                         */
/* ------------------------------------------------------------------ */

export function ExperienceContent() {
  const { language, t } = useLanguage();
  const data = pick(language, experienceData, experienceDataEn, experienceDataAr);

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">{t('experience.subtitle')}</p>
      <ol className="relative space-y-4 border-s border-black/10 dark:border-white/15 ps-7">
        {data.map((item, i) => (
          <li key={`${item.company}-${i}`} className="relative">
            {(() => {
              const ic = experienceIcons[item.icon] ?? defaultExperienceIcon;
              return (
                <IconTile
                  icon={ic.icon}
                  colors={ic.colors}
                  className="absolute -start-[44px] top-3 h-8 w-8 ring-4 ring-[#f5f5f7] dark:ring-[#1e1e22]"
                  iconSize={16}
                />
              );
            })()}
            <Card>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                <span className="text-xs text-gray-500 dark:text-gray-400">{item.period}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.company} · {item.location}
              </p>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{item.description}</p>
              {item.tasks.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 ps-5 text-xs text-gray-600 dark:text-gray-300">
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              )}
              {item.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>
              )}
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Projets                                                             */
/* ------------------------------------------------------------------ */

function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage();
  const L = useLabels(language);
  const [open, setOpen] = useState(false);

  const description = pick(language, project.description, project.descriptionEn, project.descriptionAr);
  const details = pick(language, project.detailedDescription, project.detailedDescriptionEn, project.detailedDescriptionAr);
  const badge = pick(language, project.badge, project.badgeEn, project.badgeAr);

  return (
    <Tilt max={6}><Card className="flex h-full flex-col overflow-hidden !p-0">
      {project.screenshot && (
        <img
          src={project.screenshot}
          alt={project.title}
          loading="lazy"
          className="h-36 w-full object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium text-coral-strong dark:text-coral">{badge}</p>
        <h4 className="mt-0.5 font-semibold text-gray-900 dark:text-white">{project.title}</h4>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{project.year}</p>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{description}</p>

        {open && details.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 ps-5 text-xs text-gray-600 dark:text-gray-300">
            {details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Pill key={tech}>{tech}</Pill>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 text-sm">
          {details.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="font-medium text-[#007aff] hover:underline"
            >
              {L.details} {open ? '−' : '+'}
            </button>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:underline">
              <Github size={14} /> {L.code}
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:underline">
              <ExternalLink size={14} /> {L.demo}
            </a>
          )}
        </div>
      </div>
    </Card></Tilt>
  );
}

export function ProjectsContent() {
  const { language } = useLanguage();
  const L = useLabels(language);
  const [filter, setFilter] = useState('Tous');

  const visible = useMemo(
    () => (filter === 'Tous' ? projectsData : projectsData.filter((p) => p.category.includes(filter))),
    [filter],
  );

  return (
    <div>
      <div role="tablist" aria-label="Filtres" className="mb-4 flex flex-wrap gap-2">
        {projectFilterCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filter === cat
                ? 'bg-[#007aff] text-white'
                : 'bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/20'
            }`}
          >
            {cat === 'Tous' ? L.all : cat}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
      <a
        href={config.socials.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block text-sm font-medium text-[#007aff] hover:underline"
      >
        {pick(language, 'Voir tous mes projets sur GitHub →', 'View all my projects on GitHub →', 'عرض جميع مشاريعي على GitHub ←')}
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

export function SkillsContent() {
  const { t } = useLanguage();
  return (
    <div className="space-y-5">
      {skillCategories.map((cat) => (
        <section key={cat.id}>
          <SectionTitle>{t(`skills.${cat.translationKey}`)}</SectionTitle>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {cat.skills.map((s) => (
              <Tilt key={s.name} max={16}>
                <div className="flex flex-col items-center gap-1.5 rounded-xl border border-black/5 dark:border-white/10 bg-white/60 dark:bg-white/5 px-2 py-3 text-center">
                  <i className={`${s.icon} colored text-2xl`} aria-hidden />
                  <span className="text-[11px] font-medium text-gray-700 dark:text-gray-200">{s.name}</span>
                </div>
              </Tilt>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Formation, certifications, langues                                  */
/* ------------------------------------------------------------------ */

export function EducationContent() {
  const { t, language } = useLanguage();
  const L = useLabels(language);

  return (
    <div className="space-y-6">
      <section>
        <SectionTitle>{t('education.title')}</SectionTitle>
        <div className="space-y-2">
          {educationData.map((e) => (
            <Card key={e.degree + e.year}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {e.degree} — {e.field}
                </h4>
                <span className="text-xs text-gray-500 dark:text-gray-400">{e.year}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">{e.school}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{t('education.certifications')}</SectionTitle>
        <div className="space-y-4">
          {certificationGroups.map((g) => {
            const items = certificationsData.filter((c) => c.group === g.key);
            if (items.length === 0) return null;
            const title = pick(language, g.title, g.titleEn, g.titleAr);
            const subtitle = pick(language, g.subtitle, g.subtitleEn, g.subtitleAr);
            return (
              <div key={g.key}>
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {g.key === 'aws' && <i className="devicon-amazonwebservices-plain-wordmark colored text-2xl" aria-hidden />}
                  {title}
                  {subtitle && <span className="ms-2 text-xs font-normal text-gray-500 dark:text-gray-400">{subtitle}</span>}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {items.map((c) => (
                    <Card key={c.id} className="flex items-start gap-3 !p-3">
                      {c.group === 'aws' ? (
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-black/5">
                          <i className="devicon-amazonwebservices-plain-wordmark colored text-[28px] leading-none" aria-hidden />
                        </span>
                      ) : (
                        <IconTile icon={Award} colors={['#d8bfff', '#8d5ff0']} className="h-11 w-11" iconSize={20} />
                      )}
                      <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{c.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {c.date}
                        {c.duration ? ` · ${c.duration}` : ''}
                      </p>
                      {c.link && (
                        <a
                          href={c.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#007aff] hover:underline"
                        >
                          <ExternalLink size={12} /> {L.credential}
                        </a>
                      )}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <SectionTitle>{t('education.languages')}</SectionTitle>
        <div className="space-y-3">
          {languagesData.map((l) => (
            <div key={l.name}>
              <div className="mb-1 flex justify-between text-sm text-gray-700 dark:text-gray-200">
                <span>{L.langNames[l.name] ?? l.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{l.native ? t('education.native') : `${l.level}%`}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-coral to-mint" style={{ width: `${l.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export function ContactContent() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: config.web3formsKey, ...form }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const field =
    'w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#007aff]/50';

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-300">{t('contact.subtitle')}</p>

      <div className="flex flex-wrap gap-2">
        <a href={config.socials.email} className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-gray-100">
          <Mail size={14} /> {config.email}
        </a>
        <span className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-gray-100">
          <MapPin size={14} /> {config.location}
        </span>
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input className={field} name="name" value={form.name} onChange={onChange} required placeholder={t('contact.namePlaceholder')} aria-label={t('contact.name')} />
          <input className={field} type="email" name="email" value={form.email} onChange={onChange} required placeholder={t('contact.emailPlaceholder')} aria-label={t('contact.email')} />
        </div>
        <input className={field} name="subject" value={form.subject} onChange={onChange} required placeholder={t('contact.subjectPlaceholder')} aria-label={t('contact.subject')} />
        <textarea className={`${field} min-h-[120px]`} name="message" value={form.message} onChange={onChange} required placeholder={t('contact.messagePlaceholder')} aria-label={t('contact.message')} />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-2 rounded-full bg-[#007aff] px-4 py-2 text-sm font-medium text-white hover:brightness-110 disabled:opacity-60"
        >
          <Send size={16} /> {t('contact.send')}
        </button>
        <p role="status" className="text-sm">
          {status === 'success' && <span className="text-emerald-600 dark:text-emerald-400">{t('contact.success')}</span>}
          {status === 'error' && <span className="text-red-600 dark:text-red-400">{t('contact.error')}</span>}
        </p>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Réglages                                                            */
/* ------------------------------------------------------------------ */

export function SettingsContent() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const L = useLabels(language);
  const langs: { id: Language; label: string }[] = [
    { id: 'fr', label: 'Français' },
    { id: 'en', label: 'English' },
    { id: 'ar', label: 'العربية' },
  ];

  const seg = (active: boolean) =>
    `flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
      active ? 'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'
    }`;

  return (
    <div className="space-y-6">
      <section>
        <SectionTitle>{L.language}</SectionTitle>
        <div className="flex gap-1 rounded-xl bg-black/5 dark:bg-white/10 p-1">
          {langs.map((l) => (
            <button key={l.id} type="button" onClick={() => setLanguage(l.id)} aria-pressed={language === l.id} className={seg(language === l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </section>
      <section>
        <SectionTitle>{L.appearance}</SectionTitle>
        <div className="flex gap-1 rounded-xl bg-black/5 dark:bg-white/10 p-1">
          <button type="button" onClick={() => theme !== 'light' && toggleTheme()} aria-pressed={theme === 'light'} className={`${seg(theme === 'light')} inline-flex items-center justify-center gap-2`}>
            <Sun size={16} /> {L.light}
          </button>
          <button type="button" onClick={() => theme !== 'dark' && toggleTheme()} aria-pressed={theme === 'dark'} className={`${seg(theme === 'dark')} inline-flex items-center justify-center gap-2`}>
            <Moon size={16} /> {L.dark}
          </button>
        </div>
      </section>
    </div>
  );
}

export const contents: Record<AppId, () => React.JSX.Element> = {
  about: AboutContent,
  experience: ExperienceContent,
  projects: ProjectsContent,
  skills: SkillsContent,
  education: EducationContent,
  contact: ContactContent,
  settings: SettingsContent,
};
