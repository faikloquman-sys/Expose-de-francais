import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Flame,
  HardHat,
  HelpCircle,
  Landmark,
  Plane,
  Share2,
  ShieldAlert,
  TrainFront,
  TrendingDown,
  Trophy,
  Tv,
  Users,
  Wrench,
} from 'lucide-react';
import {
  PRESENTATION_META,
  SLIDES_DATA,
  STUDENTS_PLAN,
} from '../data/slidesData';
import {
  AnimatedCounter,
  CountryFlagBackdrop,
  CountryFlagKey,
  MediaFrame,
  MoroccoStarBall,
  SlideHeader,
} from './AnimatedPrimitives';

const IMAGES = {
  hero: '/src/assets/images/stade_benslimane_2030_1796057537035.jpg',
  origins: '/src/assets/images/uruguay_1930_archival_photo_1796057861396.jpg',
  infra: '/src/assets/images/morocco_infra_clean_stadium_1796057758954.jpg',
  brazil: '/src/assets/images/brazil_2014_warnings_1796056218884.jpg',
};

interface SlideDeckContentProps {
  slideIndex: number; // 0 to 11
  onGoToSlide: (index: number) => void;
  onOpenExport: () => void;
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const SlideDeckContent: React.FC<SlideDeckContentProps> = ({
  slideIndex,
  onGoToSlide,
}) => {
  const slideMeta = SLIDES_DATA[slideIndex];

  switch (slideIndex) {
    case 0:
      return <Slide01Hero onStart={() => onGoToSlide(1)} />;
    case 1:
      return <Slide02Plan slideMeta={slideMeta} onGoToSlide={onGoToSlide} />;
    case 2:
      return <Slide03OriginsAndGrowth slideMeta={slideMeta} />;
    case 3:
      return <Slide04Tripartite2030 slideMeta={slideMeta} />;
    case 4:
      return <Slide05Infrastructure slideMeta={slideMeta} />;
    case 5:
      return <Slide06MechanicalEngineering slideMeta={slideMeta} />;
    case 6:
      return <Slide07TourismBenefit slideMeta={slideMeta} />;
    case 7:
      return <Slide08EmploymentBenefit slideMeta={slideMeta} />;
    case 8:
      return <Slide09ImageAndSportBenefits slideMeta={slideMeta} />;
    case 9:
      return <Slide10BrazilFinancialStadiums slideMeta={slideMeta} />;
    case 10:
      return <Slide11BrazilSocialInequality slideMeta={slideMeta} />;
    case 11:
      return <Slide12OpenQuestion slideMeta={slideMeta} />;
    case 12:
      return <Slide13Conclusion slideMeta={slideMeta} />;
    default:
      return null;
  }
};

/* ============================================================================
   SLIDE 01 — HERO TITLE (ÉTUDIANT 1)
   ============================================================================ */
const Slide01Hero: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="grid h-full min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col justify-center lg:col-span-6"
      >
        <motion.div
          variants={fadeUpItem}
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FDE04F]"
        >
          <span>{PRESENTATION_META.institution}</span>
          <span aria-hidden="true" className="text-white/35">
            ·
          </span>
          <span className="text-sky-200">{PRESENTATION_META.department}</span>
        </motion.div>

        <motion.h1
          variants={fadeUpItem}
          className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.25rem]"
          style={{ textWrap: 'balance' }}
        >
          Le <span className="text-[#EF4444]">Mondial 2030</span> au Maroc
        </motion.h1>

        <motion.p
          variants={fadeUpItem}
          className="mt-3.5 max-w-xl text-base leading-relaxed text-sky-100/90"
        >
          Histoire de la Coupe du monde, projets prévus au Maroc, avantages
          attendus et risques vus au Brésil en 2014.
        </motion.p>

        <motion.div
          variants={fadeUpItem}
          className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-white/15 pt-4 text-sm text-sky-100/90"
        >
          <span>{PRESENTATION_META.supervisor}</span>
          <span aria-hidden="true" className="text-white/35">
            ·
          </span>
          <span className="font-mono tabular-nums text-[#FDE04F]">
            {PRESENTATION_META.academicYear}
          </span>
        </motion.div>

        <motion.div variants={fadeUpItem} className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#C12B2A] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#D73029] hover:translate-x-0.5 whitespace-nowrap shrink-0"
          >
            Commencer
            <ArrowRight className="h-4 w-4" />
          </button>
          <MoroccoStarBall className="h-11 w-11 shrink-0" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97, x: 14 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex min-h-[200px] items-center justify-center lg:col-span-6 lg:h-full"
      >
        <MediaFrame
          src={IMAGES.hero}
          alt="Grand Stade de Benslimane pour le Mondial 2030 au Maroc"
          caption="Stade de Benslimane · Projet phare du Mondial 2030"
          imgWidth={1080}
          imgHeight={720}
          className="aspect-[3/2] w-full max-w-[1080px] max-h-[720px] shadow-2xl"
        />
      </motion.div>
    </div>
  );
};

/* ============================================================================
   SLIDE 02 — PLAN & RÉPARTITION DES 4 ÉTUDIANTS (ÉTUDIANT 1)
   ============================================================================ */
const Slide02Plan: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
  onGoToSlide: (idx: number) => void;
}> = ({ slideMeta, onGoToSlide }) => {
  const accentColors = [
    'text-[#FDE04F]',
    'text-sky-300',
    'text-emerald-400',
    'text-[#EF4444]',
  ];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid min-h-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {STUDENTS_PLAN.map((st, idx) => (
          <motion.button
            key={st.id}
            variants={fadeUpItem}
            whileHover={{ y: -3 }}
            type="button"
            onClick={() => onGoToSlide(st.firstSlideIndex)}
            className="group flex flex-col justify-between rounded-xl border border-white/15 bg-[#082D4F]/90 p-5 text-left transition-colors hover:border-[#FDE04F]/60 hover:bg-[#0D3C68]"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className={`font-display text-base font-extrabold ${accentColors[idx]}`}>
                  {st.label}
                </span>
                <span className="font-mono tabular-nums text-sky-200/80">
                  {st.slideRange}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-lg font-bold text-white group-hover:text-[#FDE04F] transition-colors sm:text-xl">
                {st.partTitle}
              </h3>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#FDE04F]">
              <span>Aller à cette partie</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

/* ============================================================================
   SLIDE 03 — HISTOIRE DE LA COUPE DU MONDE 1904–2026 (ÉTUDIANT 1)
   ============================================================================ */
const Slide03OriginsAndGrowth: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  const milestones = [
    {
      year: 1930,
      country: 'Uruguay',
      teams: 13,
      note: '1re Coupe du monde de la FIFA avec 13 équipes',
    },
    {
      year: 1954,
      country: 'Suisse',
      teams: 16,
      note: '1re fois que les matchs passent à la télévision',
    },
    {
      year: 1970,
      country: 'Mexique',
      teams: 16,
      note: 'Télévision en couleur et diffusion par satellite',
    },
    {
      year: 2010,
      country: 'Afrique du Sud',
      teams: 32,
      note: '1re Coupe du monde jouée en Afrique',
    },
    {
      year: 2022,
      country: 'Qatar',
      teams: 32,
      note: '1re Coupe du monde dans un pays arabe',
    },
    {
      year: 2026,
      country: 'Amérique du Nord',
      teams: 48,
      note: 'Le tournoi passe à 48 équipes',
    },
  ];

  const [selectedIdx, setSelectedIdx] = useState(2);
  const current = milestones[selectedIdx];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-[#082D4F]/95 p-3.5">
              <span className="font-mono text-[11px] font-bold text-sky-300">
                AVANT 1930
              </span>
              <p className="mt-1 text-xs font-semibold text-white">
                Football aux Jeux olympiques (joueurs amateurs seulement)
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-[#082D4F]/95 p-3.5">
              <span className="font-mono text-[11px] font-bold text-[#FDE04F]">
                1904 · FIFA
              </span>
              <p className="mt-1 text-xs font-semibold text-white">
                Création de la FIFA pour faire son propre tournoi
              </p>
            </div>
            <div className="rounded-xl border border-[#C12B2A]/60 bg-[#C12B2A]/15 p-3.5">
              <span className="font-mono text-[11px] font-bold text-[#FDE04F]">
                1930 · URUGUAY
              </span>
              <p className="mt-1 text-xs font-semibold text-white">
                1er Mondial de l’histoire : 13 équipes
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/15 bg-[#082D4F]/95 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FDE04F]">
                <Tv className="h-4 w-4" />
                <span>Dates clés (cliquez sur une année)</span>
              </div>
              <span className="font-mono text-xs tabular-nums text-sky-200">
                {current.year} · {current.country} · {current.teams} éq.
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {milestones.map((m, i) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`rounded-lg border px-2.5 py-2 text-left transition-all ${
                    i === selectedIdx
                      ? 'border-[#FDE04F] bg-[#124D82]'
                      : 'border-white/10 bg-[#072644] hover:border-white/30'
                  }`}
                >
                  <div className="font-mono text-sm font-bold tabular-nums text-[#FDE04F]">
                    {m.year}
                  </div>
                  <div className="truncate text-[11px] text-sky-100/85">
                    {m.country}
                  </div>
                </button>
              ))}
            </div>

            <motion.p
              key={current.year}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-lg bg-[#072644] px-3.5 py-2 text-xs font-medium text-sky-100"
            >
              {current.year} ({current.country}) : {current.note}
            </motion.p>

            <div className="mt-3 space-y-2">
              {milestones.map((m, i) => {
                const pct = Math.round((m.teams / 48) * 100);
                return (
                  <div
                    key={m.year}
                    className="grid grid-cols-12 items-center gap-2"
                  >
                    <span className="col-span-2 font-mono text-[11px] font-bold tabular-nums text-sky-100">
                      {m.year}
                    </span>
                    <div className="col-span-8 h-2.5 overflow-hidden rounded bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.65, delay: i * 0.06 }}
                        className={`h-full rounded ${
                          i === selectedIdx
                            ? 'bg-[#FDE04F]'
                            : m.year === 2026
                            ? 'bg-[#C12B2A]'
                            : 'bg-sky-400/80'
                        }`}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono text-[11px] tabular-nums text-white">
                      {m.teams} éq.
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="min-h-[180px] lg:col-span-5 lg:h-full"
        >
          <MediaFrame
            src={IMAGES.origins}
            alt="Photo ancienne de la Coupe du monde 1930 en Uruguay"
            caption="Photo d’archive 1930 · 1re Coupe du monde en Uruguay (13 équipes)"
            className="h-full w-full"
          />
        </motion.div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 04 — 3 PAYS ORGANISENT LE MONDIAL 2030 (ÉTUDIANT 2)
   ============================================================================ */
const Slide04Tripartite2030: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  const hosts: {
    country: string;
    flag: CountryFlagKey;
    continent: string;
    color: string;
    role: string;
  }[] = [
    {
      country: 'Maroc',
      flag: 'morocco',
      continent: 'Afrique',
      color: 'border-[#C12B2A] bg-[#C12B2A]/15',
      role: 'Hôte africain : nouveaux stades, trains à grande vitesse (LGV) et gares.',
    },
    {
      country: 'Espagne',
      flag: 'spain',
      continent: 'Europe',
      color: 'border-[#FDE04F]/60 bg-[#082D4F]',
      role: 'Coorganisateur : grands stades, hôtels et réseau de trains rapides.',
    },
    {
      country: 'Portugal',
      flag: 'portugal',
      continent: 'Europe',
      color: 'border-emerald-400/60 bg-emerald-950/30',
      role: 'Coorganisateur : stades modernes et expérience d’accueil des supporters.',
    },
  ];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {hosts.map((h) => (
            <motion.div
              key={h.country}
              variants={fadeUpItem}
              className={`relative overflow-hidden rounded-xl border p-5 ${h.color}`}
            >
              <CountryFlagBackdrop country={h.flag} />
              <div className="relative z-10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#FDE04F]">
                    {h.continent}
                  </span>
                  <Compass className="h-4 w-4 text-sky-200" />
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-extrabold text-white">
                  {h.country}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sky-100/95">
                  {h.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex items-center justify-between rounded-xl border border-white/15 bg-[#082D4F] p-5 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold text-sky-200">
                Taille du tournoi
              </span>
              <h4 className="mt-1 font-display text-lg font-bold text-white">
                Entre l’Afrique et l’Europe
              </h4>
              <p className="mt-1 text-xs text-sky-100/80">
                3 pays voisins travaillent ensemble.
              </p>
            </div>
            <div className="text-right">
              <AnimatedCounter
                value={48}
                className="text-4xl font-extrabold text-[#FDE04F]"
              />
              <p className="text-xs text-sky-200">équipes</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-amber-400/40 bg-amber-950/30 p-5 lg:col-span-7">
            <Landmark className="h-8 w-8 shrink-0 text-[#FDE04F]" />
            <div>
              <h4 className="font-display text-base font-bold text-[#FDE04F]">
                Où aura lieu la finale ?
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-sky-100/90">
                Le lieu de la finale n’est pas encore décidé officiellement par
                la FIFA et les trois pays.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 05 — PROJETS DE TRANSPORT 2024–2030 (ÉTUDIANT 2)
   ============================================================================ */
const Slide05Infrastructure: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  const kpis = [
    {
      value: 190,
      suffix: ' Md DH',
      label: 'Budget annoncé',
      sub: 'Travaux 2024–2030',
    },
    {
      value: 430,
      suffix: ' km',
      label: 'Lignes grande vitesse',
      sub: 'Nouvelles voies LGV',
    },
    {
      value: 18,
      suffix: ' trains',
      label: 'TGV en plus',
      sub: 'Pour transporter les fans',
    },
    {
      value: 12,
      suffix: ' gares',
      label: 'Nouvelles gares',
      sub: 'Dans les grandes villes',
    },
  ];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-3.5 lg:grid-cols-4"
        >
          {kpis.map((item) => (
            <motion.div
              key={item.label}
              variants={fadeUpItem}
              className="rounded-xl border border-white/15 bg-[#082D4F]/95 p-4"
            >
              <div className="text-2xl font-extrabold text-[#FDE04F] sm:text-3xl">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </div>
              <div className="mt-1 text-sm font-bold text-white">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-sky-200/75">{item.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#082D4F]/90 p-5 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FDE04F]">
                <TrainFront className="h-4 w-4" />
                <span>Transports 2024–2030</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                Relier les villes et les stades
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/90">
                Les nouvelles lignes LGV et les 12 nouvelles gares doivent aider les
                supporters à voyager vite et facilement entre les villes hôtes.
              </p>
            </div>
            <div className="mt-3 rounded-lg border border-amber-400/35 bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-100">
              À noter : ces chiffres sont des prévisions annoncées pour
              2024–2030, à vérifier selon l’avancement réel des travaux.
            </div>
          </div>

          <div className="min-h-[180px] lg:col-span-7 lg:h-full">
            <MediaFrame
              src={IMAGES.infra}
              alt="Train TGV moderne près d'un stade au Maroc"
              caption="Projet 2030 : 430 km de LGV, 18 TGV en plus et 12 gares"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 06 — RÔLE DU GÉNIE MÉCANIQUE / EST (ÉTUDIANT 2)
   ============================================================================ */
const Slide06MechanicalEngineering: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  const pillars = [
    {
      icon: TrainFront,
      title: 'Entretien des trains TGV',
      tag: 'PARTIE 01 · TRAINS',
      points: [
        'Réparer et contrôler les 18 nouveaux TGV et les trains urbains.',
        'Vérifier les freins, les roues et les moteurs.',
      ],
    },
    {
      icon: Wrench,
      title: 'Construction métallique des stades',
      tag: 'PARTIE 02 · STADES',
      points: [
        'Fabriquer les grandes poutres et les toits en métal des stades.',
        'Faire les calculs de solidité et le soudage de précision.',
      ],
    },
    {
      icon: Flame,
      title: 'Climatisation, eau et énergie',
      tag: 'PARTIE 03 · ÉNERGIE',
      points: [
        'Installer la ventilation et la climatisation dans les stades.',
        'Gérer les pompes d’eau et les panneaux solaires.',
      ],
    },
    {
      icon: Cpu,
      title: 'Machines de chantier et maintenance',
      tag: 'PARTIE 04 · CHANTIERS',
      points: [
        'Entretenir les grues et les machines sur les grands chantiers.',
        'De vrais débouchés pour nous, étudiants en Génie mécanique à l’EST.',
      ],
    },
  ];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid min-h-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.title}
              variants={fadeUpItem}
              className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#082D4F]/95 p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#FDE04F]">
                    {p.tag}
                  </span>
                  <Icon className="h-5 w-5 text-sky-300" />
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {p.title}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF4444]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

/* ============================================================================
   SLIDE 07 — AVANTAGE 1 : TOURISME (ÉTUDIANT 3)
   ============================================================================ */
const Slide07TourismBenefit: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#082D4F]/95 p-6 lg:col-span-5"
        >
          <CountryFlagBackdrop country="germany" opacityClass="opacity-50" />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FDE04F]">
                EXEMPLE · ALLEMAGNE 2006
              </span>
              <Plane className="h-5 w-5 text-[#FDE04F]" />
            </div>
            <div className="mt-4">
              <AnimatedCounter
                value={2}
                prefix="~"
                suffix=" Millions"
                className="text-4xl font-extrabold text-[#FDE04F]"
              />
              <p className="mt-1 text-sm font-semibold text-white">
                de visiteurs étrangers venus pour le Mondial
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-sky-100/95">
              Un grand tournoi attire des millions de supporters et donne envie
              à d’autres touristes de visiter le pays par la suite.
            </p>
          </div>
          <div className="relative z-10 mt-4 border-t border-white/15 pt-3 text-xs text-sky-100/90">
            Cela rapporte des revenus aux hôtels, aux restaurants et au
            commerce local.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#082D4F]/95 p-6 lg:col-span-7"
        >
          <CountryFlagBackdrop country="morocco" opacityClass="opacity-35" />
          <div className="relative z-10">
            <span className="font-mono text-xs font-bold text-emerald-400">
              OBJECTIF DU MAROC · 2024 → 2030
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Atteindre 26 millions de touristes en 2030
            </h3>
          </div>

          <div className="relative z-10 my-4 space-y-5">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="text-sm font-medium text-sky-100">
                  Touristes en 2024
                </span>
                <span className="font-mono text-xl font-bold tabular-nums text-white">
                  17,4 M
                </span>
              </div>
              <div className="h-5 overflow-hidden rounded-lg bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '67%' }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-lg bg-sky-400"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="text-sm font-bold text-[#FDE04F]">
                  Objectif pour 2030
                </span>
                <AnimatedCounter
                  value={26}
                  suffix=" M"
                  className="text-3xl font-extrabold text-[#FDE04F]"
                />
              </div>
              <div className="h-5 overflow-hidden rounded-lg bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.95, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-lg bg-[#FDE04F]"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 rounded-lg border border-emerald-400/35 bg-emerald-950/50 px-4 py-3 text-xs text-emerald-100">
            Objectif : <span className="font-mono font-bold">+8,6 millions</span> de visiteurs en plus par an d’ici 2030.
          </div>
        </motion.div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 08 — AVANTAGE 2 : EMPLOI (ÉTUDIANT 3)
   ============================================================================ */
const Slide08EmploymentBenefit: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  const sectors = [
    {
      title: 'Bâtiment',
      desc: 'Construire et rénover les stades, les routes et les hôtels.',
      tag: 'TRAVAUX',
      bgImage: '/src/assets/images/sector_batiment_chantier_1796061212011.jpg',
    },
    {
      title: 'Transport',
      desc: 'Construire les voies LGV, gérer les gares et conduire les trains.',
      tag: 'MOBILITÉ',
      bgImage: '/src/assets/images/sector_transport_tgv_1796061212643.jpg',
    },
    {
      title: 'Accueil',
      desc: 'Travailler dans les hôtels, les restaurants, la sécurité et le tourisme.',
      tag: 'SERVICES',
      bgImage: '/src/assets/images/sector_accueil_hotel_1796061213304.jpg',
    },
  ];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-double border-emerald-400/40 bg-emerald-950/30 p-6 sm:flex-row sm:items-center"
        >
          <CountryFlagBackdrop country="south-africa" opacityClass="opacity-50" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
              <HardHat className="h-4 w-4" />
              <span>EXEMPLE · AFRIQUE DU SUD 2010</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-bold text-white">
              Beaucoup de nouveaux emplois pendant les préparatifs
            </h3>
            <p className="mt-1 text-sm text-sky-100/95">
              En Afrique du Sud, la préparation du Mondial 2010 a donné du
              travail à des dizaines de milliers de personnes.
            </p>
          </div>
          <div className="relative z-10 shrink-0 text-left sm:text-right">
            <AnimatedCounter
              value={130000}
              prefix="~"
              className="text-4xl font-extrabold text-[#FDE04F]"
            />
            <p className="text-xs font-semibold text-sky-100">emplois créés</p>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-3"
        >
          {sectors.map((s) => (
            <motion.div
              key={s.title}
              variants={fadeUpItem}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#082D4F]/95 p-5"
            >
              <img
                src={s.bgImage}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061F36]/92 via-[#072644]/72 to-[#061F36]/82"
              />
              <div className="relative z-10">
                <span className="font-mono text-[11px] font-bold text-[#FDE04F]">
                  {s.tag}
                </span>
                <h4 className="mt-2 font-display text-xl font-bold text-white drop-shadow-sm">
                  {s.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-sky-50/95">
                  {s.desc}
                </p>
              </div>
              <div className="relative z-10 mt-4 border-t border-white/15 pt-3 text-xs font-medium text-emerald-300">
                Secteur qui recrute au Maroc
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 09 — AVANTAGES 3 & 4 : IMAGE DU PAYS & SPORT (ÉTUDIANT 3)
   ============================================================================ */
const Slide09ImageAndSportBenefits: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-2"
      >
        <motion.div
          variants={fadeUpItem}
          className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#082D4F]/95 p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FDE04F]">
                AVANTAGE 03 · IMAGE DU PAYS
              </span>
              <Share2 className="h-5 w-5 text-[#FDE04F]" />
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Faire connaître le Maroc partout
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#072644] p-4">
              <CountryFlagBackdrop country="qatar" opacityClass="opacity-50" />
              <div className="relative z-10">
                <p className="text-base sm:text-lg font-bold text-sky-300">
                  Exemple · Qatar 2022
                </p>
                <p className="mt-1 text-sm text-sky-100">
                  Le pays est devenu très connu dans le monde entier grâce à la
                  télévision et aux réseaux sociaux.
                </p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-[#C12B2A]/60 bg-[#C12B2A]/15 p-4">
              <CountryFlagBackdrop country="morocco" opacityClass="opacity-45" />
              <div className="relative z-10">
                <p className="text-xs font-semibold text-[#FDE04F]">
                  Objectif du Maroc
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  Montrer « le vrai visage du Maroc »
                </p>
                <p className="mt-1 text-xs text-sky-100/95">
                  Montrer notre accueil, notre culture et nos projets modernes.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpItem}
          className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#082D4F]/95 p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-emerald-400">
                AVANTAGE 04 · SPORT
              </span>
              <Trophy className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Des terrains utiles pour longtemps
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#072644] p-4">
              <CountryFlagBackdrop country="korea-japan" opacityClass="opacity-45" />
              <div className="relative z-10">
                <p className="text-base sm:text-lg font-bold text-emerald-300">
                  Exemple · Corée du Sud et Japon 2002
                </p>
                <p className="mt-1 text-sm text-sky-100">
                  Les stades construits en 2002 sont toujours utilisés aujourd’hui
                  par les clubs de foot locaux.
                </p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-emerald-400/40 bg-emerald-950/30 p-4">
              <CountryFlagBackdrop country="morocco" opacityClass="opacity-40" />
              <div className="relative z-10">
                <p className="text-xs font-semibold text-[#FDE04F]">
                  Objectif du Maroc
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  Plus de terrains et d’aide aux clubs
                </p>
                <p className="mt-1 text-xs text-sky-100/95">
                  Aider les jeunes à faire du sport et renforcer les clubs
                  marocains.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ============================================================================
   SLIDE 10 — RISQUES BRÉSIL 2014 (1/2) : COÛTS & STADES VIDES (ÉTUDIANT 4)
   ============================================================================ */
const Slide10BrazilFinancialStadiums: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="min-h-[180px] lg:col-span-5 lg:h-full"
        >
          <MediaFrame
            src={IMAGES.brazil}
            alt="Grand stade peu utilisé au Brésil après le Mondial 2014"
            caption="Brésil 2014 · Attention aux dépenses et aux stades trop grands"
            className="h-full w-full"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-between gap-4 lg:col-span-7"
        >
          <motion.div
            variants={fadeUpItem}
            className="relative overflow-hidden rounded-xl border border-[#D73029]/50 bg-[#082D4F]/95 p-5"
          >
            <CountryFlagBackdrop country="brazil" opacityClass="opacity-35" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#FDE04F]">
                  RISQUE 01 · ARGENT PUBLIC (BRÉSIL 2014)
                </span>
                <TrendingDown className="h-5 w-5 text-[#EF4444]" />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Un coût très élevé et plus de dettes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/95">
                Quand les travaux coûtent plus cher que prévu, l’État risque
                d’augmenter la dette du pays pendant plusieurs années.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="relative overflow-hidden rounded-xl border border-[#D73029]/50 bg-[#082D4F]/95 p-5"
          >
            <CountryFlagBackdrop country="brazil" opacityClass="opacity-35" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#FDE04F]">
                  RISQUE 02 · STADES INUTILISÉS (BRÉSIL 2014)
                </span>
                <Building2 className="h-5 w-5 text-[#EF4444]" />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Un stade vide après 2014 : Arena da Amazônia
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/95">
                Au Brésil, des grands stades comme l’Arena da Amazônia sont
                restés presque vides après la compétition, alors que leur
                entretien coûte très cher.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 11 — RISQUES BRÉSIL 2014 (2/2) : SOCIAL & INÉGALITÉS (ÉTUDIANT 4)
   ============================================================================ */
const Slide11BrazilSocialInequality: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-2"
      >
        <motion.div
          variants={fadeUpItem}
          className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#D73029]/50 bg-[#082D4F]/95 p-6"
        >
          <img
            src="/src/assets/images/brazil_2014_housing_evictions_1796062044394.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061F36]/92 via-[#072644]/76 to-[#061F36]/84"
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FDE04F]">
                RISQUE 03 · PROBLÈMES SOCIAUX (BRÉSIL 2014)
              </span>
              <Users className="h-5 w-5 text-[#EF4444]" />
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white drop-shadow-sm">
              Logements et vie des habitants
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-sky-50/95">
              Au Brésil en 2014, les travaux autour des stades ont causé des
              problèmes aux familles des quartiers voisins :
            </p>
          </div>
          <ul className="relative z-10 mt-4 space-y-2.5 border-t border-white/15 pt-4 text-sm text-sky-100">
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#EF4444]" />
              <span>Des familles déplacées loin de leur quartier</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#EF4444]" />
              <span>Des loyers qui ont beaucoup augmenté</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#EF4444]" />
              <span>Des expulsions de logements</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          variants={fadeUpItem}
          className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#D73029]/50 bg-[#082D4F]/95 p-6"
        >
          <img
            src="/src/assets/images/brazil_2013_social_protests_1796062044812.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061F36]/92 via-[#072644]/76 to-[#061F36]/84"
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FDE04F]">
                RISQUE 04 · INÉGALITÉS (BRÉSIL 2014)
              </span>
              <ShieldAlert className="h-5 w-5 text-[#EF4444]" />
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white drop-shadow-sm">
              Moins de moyens pour les besoins de base
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-sky-50/95">
              Beaucoup de citoyens ont trouvé que l’État mettait trop d’argent
              dans les stades au lieu d’aider :
            </p>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-3 gap-2.5">
            {['Éducation', 'Santé', 'Logement'].map((service) => (
              <div
                key={service}
                className="rounded-lg border border-white/15 bg-[#072644]/90 p-3 text-center"
              >
                <p className="font-display text-sm font-bold text-white">
                  {service}
                </p>
                <p className="mt-0.5 text-[11px] text-red-300">Moins d’aide</p>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-4 rounded-lg border border-amber-400/35 bg-amber-950/70 px-4 py-3 text-xs leading-relaxed text-amber-100">
            C’est pour cela qu’il y a eu de grandes manifestations au Brésil en{' '}
            <span className="font-mono font-bold">2013</span>.
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ============================================================================
   SLIDE 12 — QUESTION OUVERTE (MOHAMMED YASSIN)
   ============================================================================ */
const Slide12OpenQuestion: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col justify-between">
      <SlideHeader
        student={slideMeta.student}
        section={slideMeta.section}
        slideIndex={slideMeta.id}
        totalSlides={SLIDES_DATA.length}
        prefix={slideMeta.titlePrefix}
        highlight={slideMeta.titleHighlight}
        suffix={slideMeta.titleSuffix}
        subtitle={slideMeta.subtitle}
      />

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-2xl border border-[#FDE04F]/45 bg-gradient-to-br from-[#0E4375] via-[#0A365E] to-[#072644] p-6 shadow-xl"
        >
          <CountryFlagBackdrop country="morocco" opacityClass="opacity-25" />
          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#FDE04F]/40 bg-[#FDE04F]/15 text-[#FDE04F]">
              <HelpCircle className="h-8 w-8" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FDE04F]">
                Débat avec la classe
              </span>
              <h3
                className="mt-1 font-display text-xl font-extrabold leading-snug text-white sm:text-2xl"
                style={{ textWrap: 'balance' }}
              >
                « Est-ce que le Maroc a fait un bon choix en coorganisant le Mondial 2030 ? »
              </h3>
              <p className="mt-1.5 text-sm text-sky-100/90">
                À votre avis, les avantages pour le pays seront-ils plus grands que les dépenses et les risques ?
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2"
        >
          <motion.div
            variants={fadeUpItem}
            className="flex flex-col justify-between rounded-xl border border-emerald-400/40 bg-emerald-950/30 p-5"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>ARGUMENTS POUR (LES ATOUTS)</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-sky-100/95">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  <span>
                    Des trains LGV, des gares et des routes qui restent utiles pour les Marocains après 2030.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  <span>
                    Beaucoup d’emplois pour les jeunes (génie mécanique, bâtiment, tourisme).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  <span>
                    Faire connaître le Maroc dans le monde et partager les coûts avec l’Espagne et le Portugal.
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="flex flex-col justify-between rounded-xl border border-[#D73029]/45 bg-[#C12B2A]/15 p-5"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#FDE04F]">
                <AlertTriangle className="h-4 w-4 text-[#EF4444]" />
                <span>POINTS À SURVEILLER (LES RISQUES)</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-sky-100/95">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EF4444]" />
                  <span>
                    Un coût très élevé qui peut augmenter les dettes du pays si les travaux dépassent le budget.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EF4444]" />
                  <span>
                    Bien utiliser les stades après 2030 pour ne pas répéter l’erreur du Brésil 2014.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EF4444]" />
                  <span>
                    Continuer à financer l’école, la santé et le logement des citoyens.
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 13 — MERCI POUR VOTRE ATTENTION (MOHAMMED YASSIN)
   ============================================================================ */
const Slide13Conclusion: React.FC<{
  slideMeta: (typeof SLIDES_DATA)[number];
}> = ({ slideMeta }) => {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-w-2xl flex-col items-center"
      >
        <div className="mb-5 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#FDE04F]">
          <span className="font-mono tabular-nums text-sky-200/85">
            Diapositive {String(slideMeta.id).padStart(2, '0')} / {SLIDES_DATA.length}
          </span>
        </div>

        <MoroccoStarBall className="h-24 w-24" />

        <h2
          className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          Merci pour votre <span className="text-[#EF4444]">attention</span>
        </h2>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-white/15 pt-5 text-xs text-sky-100/85 sm:text-sm">
          <span className="font-semibold text-[#FDE04F]">
            {PRESENTATION_META.institution}
          </span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span>{PRESENTATION_META.department}</span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span>{PRESENTATION_META.supervisor}</span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span className="font-mono tabular-nums text-sky-200">
            {PRESENTATION_META.academicYear}
          </span>
        </div>
      </motion.div>
    </div>
  );
};
