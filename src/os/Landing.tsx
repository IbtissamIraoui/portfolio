import { ArrowRight, MousePointer2, Sparkles } from 'lucide-react';
import config from '../config';
import { useLanguage } from '../contexts';
import { pick, type AppId } from './AppContents';
import HeroAvatar from './HeroAvatar';

const mono = "font-['DM_Mono',monospace]";
const serif = "font-['Instrument_Serif',serif]";
const script = "font-['Pacifico',cursive]";

/** Page d'accueil du bureau : texte à gauche, personnage au centre, « en ce moment » à droite. */
export default function Landing({ onLaunch }: { onLaunch: (id: AppId) => void }) {
  const { language, t } = useLanguage();
  const first = config.name.split(' ')[0];

  const now = [
    { title: t('hero.available'), sub: pick(language, 'STAGE PFE', 'FINAL-YEAR INTERNSHIP', 'تدريب نهاية الدراسة') },
    { title: pick(language, 'Hayat — santé en 3D', 'Hayat — 3D health', 'Hayat — صحة ثلاثية الأبعاد'), sub: pick(language, 'THREE.JS · DÉMO EN LIGNE', 'THREE.JS · LIVE DEMO', 'THREE.JS · عرض مباشر') },
    { title: 'AWS Academy', sub: pick(language, '6 CERTIFICATIONS · 2026', '6 CERTIFICATIONS · 2026', '6 شهادات · 2026') },
  ];

  return (
    <section aria-label="Accueil" className="pointer-events-none absolute inset-0 top-7 z-[1] hidden text-[#2f2a28] dark:text-[#f3ece8] md:block">
      {/* Personnage au centre, coupé en bas comme sur la référence */}
      <HeroAvatar className="absolute bottom-0 left-[54%] h-[82%] w-[min(520px,40vw)] -translate-x-1/2" />

      {/* Colonne gauche */}
      <div className="absolute left-[7%] top-1/2 max-w-[26vw] -translate-y-[58%]">
        <span className={`${mono} inline-flex items-center gap-2 rounded-full border border-[#f0d4cc] bg-[#fbe9e4]/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#c9786f] dark:border-white/10 dark:bg-white/5`}>
          <Sparkles size={11} />
          {pick(language, 'Full Stack × IA', 'Full Stack × AI', 'Full Stack × ذكاء اصطناعي')}
        </span>

        <h1 className={`${script} mt-5 text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.05]`}>
          {pick(language, 'Salut, je suis ', "Hi, I'm ", 'مرحبا، أنا ')}
          <span className="text-[#e9a49d]">{first}</span>.
        </h1>

        <p className={`${serif} mt-5 text-[clamp(1.5rem,2.6vw,2.3rem)] italic leading-tight text-[#4a4340] dark:text-[#d9cfca]`}>
          {pick(language, "Je conçois des applications", 'I build applications', 'أبني التطبيقات')}
          <br />
          <span className="not-italic">
            {pick(language, 'et je les rends ', 'and make them ', 'وأجعلها ')}
            <strong className="font-bold">{pick(language, 'fiables', 'reliable', 'موثوقة')}</strong>.
          </span>
        </p>

        <p className={`${serif} mt-4 max-w-sm text-lg text-[#6c625e] dark:text-[#b9aea9]`}>{t('hero.subtitle')}</p>

        <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onLaunch('projects')}
            className="inline-flex items-center gap-3 rounded-full bg-[#34302e] py-2.5 pe-2.5 ps-6 text-sm font-medium tracking-wide text-white shadow-lg transition hover:bg-black"
          >
            {pick(language, 'VOIR MES PROJETS', 'SEE MY WORK', 'مشاريعي')}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
              <ArrowRight size={16} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => onLaunch('contact')}
            className={`${mono} inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#6c625e] hover:text-[#2f2a28] dark:text-[#b9aea9] dark:hover:text-white`}
          >
            {t('nav.contact')} <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Colonne droite : « en ce moment » */}
      <div className="absolute right-[6%] top-1/2 hidden lg:block w-56 -translate-y-[70%] text-right">
        <p className={`${mono} text-[10px] uppercase tracking-[0.2em] text-[#a89d98]`}>
          — {pick(language, 'En ce moment', 'Building right now', 'أعمل عليه الآن')} —
        </p>
        <ul className="mt-4 space-y-4">
          {now.map((n) => (
            <li key={n.title} className="flex items-start justify-end gap-2">
              <div>
                <p className="text-sm font-semibold">{n.title}</p>
                <p className={`${mono} text-[10px] uppercase tracking-[0.14em] text-[#a89d98]`}>{n.sub}</p>
              </div>
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            </li>
          ))}
        </ul>
        <p className={`${mono} mt-8 inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#c9786f]`}>
          <MousePointer2 size={11} /> {pick(language, 'Bouge ton curseur pour dire bonjour', 'Move your cursor to say hi', 'حرّك المؤشر لتقول مرحبا')}
        </p>
      </div>
    </section>
  );
}
