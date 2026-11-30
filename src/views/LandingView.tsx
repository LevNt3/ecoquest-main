import {
  ArrowRight,
  Award,
  Bike,
  Camera,
  CheckCircle2,
  Droplets,
  Flame,
  Laptop,
  Layers,
  Leaf,
  ShieldCheck,
  Trophy,
  Zap,
} from 'lucide-react';
import type {AppRoute} from '../components/AppShell';

interface LandingViewProps {
  isAuthenticated: boolean;
  onNavigate: (route: AppRoute, slug?: string) => void;
}

const SYSTEM_METRICS = [
  {
    value: '13',
    label: 'kezdő küldetés',
    icon: Leaf,
  },
  {
    value: '7',
    label: 'fenntarthatósági kategória',
    icon: Layers,
  },
  {
    value: '100%',
    label: 'vásárlásmentes szokások',
    icon: ShieldCheck,
  },
  {
    value: 'AI + XP',
    label: 'AI fotóellenőrzés + élő XP ranglista',
    icon: Trophy,
  },
];

const SAMPLE_QUESTS = [
  {
    slug: 'digital-learner',
    title: 'Digitális tanuló',
    category: 'Digitális fenntarthatóság',
    questType: 'Napi',
    difficulty: 'Könnyű',
    minutes: '20 perc',
    rewards: '+30 XP · +15 EcoPoints',
    description: 'Írj legalább két oldalnyi tanulási jegyzetet digitálisan eldobható papír helyett.',
    icon: Laptop,
  },
  {
    slug: 'sustainable-commute',
    title: 'Fenntartható ingázás',
    category: 'Fenntartható közlekedés',
    questType: 'Napi',
    difficulty: 'Közepes',
    minutes: '30 perc',
    rewards: '+50 XP · +25 EcoPoints',
    description: 'Gyalogolj, biciklizz vagy válassz tömegközlekedést egy egyetemi vagy napi úthoz.',
    icon: Bike,
  },
  {
    slug: 'refill-hero',
    title: 'Kulacshős',
    category: 'Vízmegőrzés',
    questType: 'Napi',
    difficulty: 'Könnyű',
    minutes: '5 perc',
    rewards: '+25 XP · +10 EcoPoints',
    description: 'Használj újratölthető kulacsot csapnál vagy töltőállomáson az egyszer használatos műanyag palack helyett.',
    icon: Droplets,
  },
];

const LEVEL_TIERS = [
  {level: 1, title: 'Csíra', xp: 0},
  {level: 2, title: 'Hajtás', xp: 100},
  {level: 3, title: 'Csemete', xp: 250},
  {level: 4, title: 'Lombkorona-őr', xp: 450},
  {level: 5, title: 'Erdőőrző', xp: 700},
];

export function LandingView({isAuthenticated, onNavigate}: LandingViewProps) {
  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative border-b border-[var(--border-hairline)]">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="flex min-w-0 flex-col justify-center space-y-6 lg:col-span-6">
            <div>
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Játékosított fenntarthatósági szokások</span>
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl break-words">
              Alakítsd a napi öko-lépéseidet mérhető fejlődéssé.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Teljesíts valódi energia-, víz-, újrahasznosítási és alacsony karbonlábnyomú küldetéseket.
              Tölts fel fotóbizonyítékot átlátható AI-ellenőrzésre, építs napi sorozatot és lépj szintet.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="group eq-interactive-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] hover:opacity-90"
                >
                  <span>Ugrás az irányítópultra</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('signup')}
                    className="group eq-interactive-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-fg)] hover:opacity-90"
                  >
                    <span>Első küldetés indítása</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="glass-button eq-interactive-btn inline-flex min-h-[44px] items-center rounded-xl px-5 py-3 text-sm font-semibold hover:bg-[var(--bg-surface-elevated)]"
                  >
                    Bejelentkezés
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="glass-card eq-animate-card flex min-w-0 flex-col justify-between gap-5 rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--accent-primary)]">
                  Aktív küldetésrendszer
                </p>
                <h2 className="font-display text-lg font-semibold sm:text-xl">
                  Átlátható fejlődés, fotóellenőrzéssel
                </h2>
              </div>
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Élő rendszer</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SYSTEM_METRICS.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xl font-bold text-[var(--accent-primary)]">
                        {metric.value}
                      </span>
                      <Icon className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-medium leading-snug text-[var(--text-secondary)] break-words">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3.5 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[var(--text-primary)]">
                  <Camera className="h-4 w-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span className="truncate">Fotóbizonyíték → Cloudflare Workers AI</span>
                </span>
                <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                  +50 XP
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5">
                <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[var(--text-primary)]">
                  <Flame className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">UTC napi sorozat + élő XP ranglista</span>
                </span>
                <span className="font-mono-tabular font-semibold text-[var(--accent-primary)] shrink-0">
                  Valós idejű
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the Quest System Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-balance">
            Hogyan igazolja az EcoQuest a valódi tetteket
          </h2>
          <p className="text-sm text-[var(--text-secondary)] sm:text-base">
            Minden küldetés világos útmutatót és őszinte, konzervatív fotóellenőrzést párosít.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01. Válassz küldetést',
              icon: Leaf,
              copy: 'Válassz a napodhoz illő Napi, Heti, Egyszeri vagy Különleges küldetések közül — vásárlási kényszer nélkül.',
            },
            {
              step: '02. Készíts bizonyítékot',
              icon: Camera,
              copy: 'Készíts fotót vagy tölts fel képet csak akkor, amikor te döntesz róla. A fotók privát tárhelyen maradnak és bármikor törölhetők.',
            },
            {
              step: '03. Gyűjts XP-t és sorozatot',
              icon: ShieldCheck,
              copy: 'A Cloudflare Workers AI kizárólag a látható bizonyítékot értékeli. A bizonytalan beküldések biztonságosan manuális felülvizsgálatra kerülnek.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                style={{'--eq-delay': `${idx * 80}ms`} as React.CSSProperties}
                className="glass-card eq-animate-card min-w-0 rounded-2xl p-5 sm:p-6 space-y-3"
              >
                <span className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">{item.step}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.copy}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sample Quests Showcase */}
      <section id="sample-quests" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-balance">
              Kezdő fenntarthatósági küldetések
            </h2>
            <p className="text-sm text-[var(--text-secondary)] sm:text-base">
              Praktikus, mindennapi lépések diákoknak, egyetemeknek és háztartásoknak.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(isAuthenticated ? 'quests' : 'signup')}
            className="text-sm font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap"
          >
            Mind a 13 küldetés felfedezése →
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {SAMPLE_QUESTS.map((quest, idx) => {
            const Icon = quest.icon;
            return (
              <article
                key={quest.slug}
                style={{'--eq-delay': `${idx * 90}ms`} as React.CSSProperties}
                className="glass-card eq-animate-card flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-6 space-y-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-lime-500/60"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="glass-pill inline-flex min-w-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[var(--accent-primary)]">
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{quest.category}</span>
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--text-secondary)] shrink-0">
                      {quest.difficulty} · {quest.minutes}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold break-words">{quest.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] break-words">
                      {quest.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3.5 text-xs">
                  <span className="text-[var(--text-secondary)]">{quest.questType}</span>
                  <span className="font-mono-tabular font-semibold text-[var(--accent-primary)]">
                    {quest.rewards}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* XP & Level Preview */}
      <section id="progression" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-card rounded-2xl p-5 sm:p-10">
          <div className="grid gap-8 lg:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)]">
                <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kettős jutalmazási rendszer</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-balance">
                Gyűjts XP-t a szintlépéshez. Tartalékolj EcoPoints pontokat a jövőbeli jutalmakra.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Az XP a hosszú távú környezettudatos fejlődésedet méri, míg az EcoPoints pontok
                megváltoztathatatlan főkönyvben gyűlnek a jövőbeli digitális jelvényekhez és diákjutalmakhoz.
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-amber-700 dark:text-amber-500 shrink-0" aria-hidden="true" />
                  <span>UTC napi sorozat + 1 nap türelmi idő</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" aria-hidden="true" />
                  <span>8 feloldható eredmény</span>
                </span>
              </div>
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-7">
              {LEVEL_TIERS.map((tier, idx) => (
                <div
                  key={tier.level}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-primary)] shrink-0">
                      {tier.level}. SZINT
                    </span>
                    <span className="truncate text-sm font-medium">{tier.title}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block h-1.5 w-28 overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                      <div
                        className="h-full bg-[var(--accent-primary)]"
                        style={{width: `${Math.min(100, (idx + 1) * 20)}%`}}
                      />
                    </div>
                    <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                      {tier.xp} XP
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Mission */}
      <section id="mission" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-card grid gap-8 rounded-2xl p-5 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-8 space-y-3">
            <h2 className="font-display text-2xl font-bold tracking-tight">Környezetvédelmi küldetésünk</h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              A fenntartható változás apró, ismételhető napi döntésekkel kezdődik — a felesleges lámpák
              lekapcsolásával, saját kulacs használatával, a hulladék tiszta szelektálásával és
              fenntartható közlekedéssel. Az EcoQuest adatvédelmi szempontból biztonságos szokásokra
              épít, vásárlási kényszer, helykövetés és személyes azonosító fotók gyűjtése nélkül.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-4 flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" aria-hidden="true" />
              <span>Privát képtárolás azonnali törléssel</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" aria-hidden="true" />
              <span>Nincs vásárlási kötelezettség</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" aria-hidden="true" />
              <span>Szerveroldali jutalmak és átlátható AI-korlátok</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
