import {
  Mail,
  ExternalLink,
  Code2,
  Briefcase,
  User,
  Send,
  Terminal,
  Cpu,
  Layers,
  ArrowRight,
  Sparkles,
  GraduationCap,
  BrainCircuit,
  MapPin,
  Phone,
  CheckCircle2
} from 'lucide-react'
import StarryBackground from './components/StarryBackground'
import ConstellationTimeline from './components/ConstellationTimeline'

export interface EducationMilestone {
  id: number
  period: string
  title: string
  institution: string
  location: string
  description: string
  highlights: string[]
  level: string
}

interface Project {
  title: string
  description: string
  tags: string[]
  link?: string
  github?: string
}

interface SkillCategory {
  title: string
  skills: string[]
}

const currentYear = new Date().getFullYear()

// Exemples types modifiables pour le cursus scolaire
const educationMilestones: EducationMilestone[] = [
  {
    id: 1,
    period: '2019 - 2020',
    title: 'Baccalauréat Scientifique',
    institution: 'Lycée d\'Enseignement Général',
    location: 'France',
    description: 'Spécialité Mathématiques & Sciences. Première immersion dans la programmation, l\'algorithmique et la logique booléenne.',
    highlights: ['Logique mathématique', 'Initiation Python', 'Sciences expérimentales'],
    level: 'Étape 01'
  },
  {
    id: 2,
    period: '2020 - 2022',
    title: 'BTS / DUT / Licence 1-2 Informatique',
    institution: 'Université / Institut Technologique',
    location: 'France',
    description: 'Bases solides en génie logiciel, structures de données, programmation orientée objet et gestion de bases de données.',
    highlights: ['POO (Java / C++)', 'SQL & Modélisation', 'Architecture Web', 'Algorithmes'],
    level: 'Étape 02'
  },
  {
    id: 3,
    period: '2022 - 2023',
    title: 'Bachelor / Licence Pro Concepteur Développeur Web',
    institution: 'École du Numérique / Université',
    location: 'France',
    description: 'Approfondissement des technologies frontend modernes, intégration d\'APIs REST, réactivité UI et méthodes agiles.',
    highlights: ['React & écosystème', 'TypeScript', 'Intégration Tailwind', 'Méthodes Agiles / Scrum'],
    level: 'Étape 03'
  },
  {
    id: 4,
    period: '2023 - 2025',
    title: 'Master / Mastère Expert en Ingénierie Logicielle',
    institution: 'Grande École d\'Ingénierie Informatique',
    location: 'France',
    description: 'Architecture applicative scalable, microservices, sécurité web, CI/CD et déploiements cloud.',
    highlights: ['Architecture Fullstack', 'Next.js & Node.js', 'DevOps & Conteneurs', 'Clean Code & Patterns'],
    level: 'Étape 04'
  },
  {
    id: 5,
    period: '2025 - Présent',
    title: 'Expertise & Veille Technologique Continue',
    institution: 'Projets R&D & Certifications',
    location: 'En continu',
    description: 'Résolution de défis d\'ingénierie complexes, performance web avancée et architectures modernes réactives.',
    highlights: ['Haute performance', 'Design Systems avancés', 'Innovation & Prototypage'],
    level: 'Étape 05'
  }
]

function GithubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function LinkedinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  )
}

export default function App() {
  const skills: SkillCategory[] = [
    {
      title: 'Frontend & UI',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'HTML5 / CSS3', 'JavaScript (ES6+)']
    },
    {
      title: 'Backend & Outils',
      skills: ['Node.js', 'Express', 'Git / GitHub', 'REST APIs', 'PostgreSQL / MongoDB', 'Vite']
    },
    {
      title: 'Méthodes & Résolution',
      skills: ['Architecture Logicielle', 'Clean Code', 'Responsive Design', 'Agile / Scrum', 'CI/CD']
    }
  ]

  const projects: Project[] = [
    {
      title: 'Application Web Interactive',
      description: 'Plateforme moderne développée avec React et TypeScript, dotée d\'une interface utilisateur réactive et soignée.',
      tags: ['React', 'TypeScript', 'Tailwind CSS'],
      link: 'https://example.com',
      github: 'https://github.com'
    },
    {
      title: 'Dashboard Analytique',
      description: 'Tableau de bord interactif avec visualisations de données, filtres en temps réel et thème sombre personnalisé.',
      tags: ['React', 'Chart.js', 'Tailwind CSS'],
      link: 'https://example.com',
      github: 'https://github.com'
    },
    {
      title: 'API & Service Backend',
      description: 'Architecture backend optimisée pour la gestion de données sécurisée avec authentification et documentation API.',
      tags: ['Node.js', 'TypeScript', 'PostgreSQL'],
      github: 'https://github.com'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500/30">
      {/* Navigation avec branding Wemk's folio et arche néon centrale */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/85 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between gap-4">
          {/* Logo Wemk's folio */}
          <a href="#about" className="flex items-center gap-2.5 font-bold text-lg text-white hover:text-purple-400 transition-colors group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center group-hover:border-purple-400/60 transition-all shadow-[0_0_15px_-3px_rgba(168,85,247,0.3)]">
              <Terminal className="w-4 h-4 text-purple-400" />
            </div>
            <span className="tracking-tight font-extrabold bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
              Wemk's folio
            </span>
          </a>

          {/* Arche centrale : Phrase en néon "Solutionneur de problèmes" */}
          <div className="hidden md:flex items-center justify-center">
            <div className="px-4 lg:px-5 py-1.5 lg:py-2 rounded-full bg-slate-950/95 border-2 border-purple-400/80 neon-dome shadow-[0_0_20px_rgba(168,85,247,0.35)] flex items-center gap-2.5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
              <span className="text-xs uppercase tracking-wider font-extrabold text-white neon-text font-mono select-none whitespace-nowrap">
                Solutionneur de problèmes
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#38bdf8]" />
            </div>
          </div>

          {/* Navigation & Réseaux */}
          <div className="flex items-center gap-5 sm:gap-6 shrink-0">
            <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-300">
              <a href="#about" className="hover:text-white transition-colors">Qui suis-je</a>
              <a href="#cursus" className="hover:text-white transition-colors">Cursus</a>
              <a href="#skills" className="hover:text-white transition-colors">Compétences</a>
              <a href="#projects" className="hover:text-white transition-colors">Projets</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bannière néon visible sur mobile */}
        <div className="md:hidden flex items-center justify-center py-2 px-4 bg-slate-950/95 border-t border-purple-500/20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-purple-500/40 neon-dome">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-[11px] uppercase tracking-wider font-bold text-white neon-text font-mono">
              Solutionneur de problèmes
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full space-y-0">
        
        {/* ======================================================== */}
        {/* Section QUI SUIS-JE sur Fond BLANC CASSÉ                  */}
        {/* ======================================================== */}
        <section id="about" className="relative w-full bg-[#f8f7f4] text-slate-900 py-20 sm:py-28 overflow-hidden border-b border-stone-200">
          {/* Textures subtiles et nuances blanc cassé */}
          <div
            className="absolute top-0 right-0 w-[550px] h-[450px] rounded-full opacity-40 blur-[100px] pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(233, 213, 255, 0.4) 0%, rgba(224, 231, 255, 0.2) 50%, transparent 70%)'
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-[450px] h-[350px] rounded-full opacity-30 blur-[90px] pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(199, 210, 254, 0.35) 0%, transparent 70%)'
            }}
          />

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-start">
              
              {/* Ligne directrice latérale stylisée (reprise exacte du croquis) */}
              <div className="hidden md:flex flex-col items-center self-stretch pt-2">
                <div className="w-4 h-4 rounded-full bg-purple-600 ring-4 ring-purple-100 shadow-sm" />
                <div className="w-0.5 flex-1 bg-gradient-to-b from-purple-500 via-indigo-400 to-stone-300 my-2" />
                <div className="w-3 h-3 rounded-full bg-indigo-500 ring-2 ring-indigo-100" />
              </div>

              {/* Contenu principal */}
              <div className="flex-1 space-y-10">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-900 border border-purple-200/80">
                    <User className="w-3.5 h-3.5 text-purple-700" />
                    <span>Profil & Vision</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Bonjour, je suis <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-700 bg-clip-text text-transparent">Wemk</span>.
                    <br />
                    <span className="text-2xl sm:text-4xl text-slate-800 font-bold mt-1 block">
                      Développeur & Solutionneur de problèmes.
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-700 max-w-3xl leading-relaxed font-normal pt-2">
                    Curieux de nature et guidé par la rigueur scientifique, je n'envisage pas le développement informatique comme un simple assemblage de lignes de code, mais comme <strong>l'art d'analyser un problème complexe pour en extraire la solution la plus simple, robuste et élégante</strong>.
                  </p>
                </div>

                {/* 3 Cartes piliers de l'approche */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-700 font-bold">
                      <BrainCircuit className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">Compréhension & Analyse</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Diagnostiquer la cause racine plutôt que de masquer les symptômes. Décomposer le besoin avant d'écrire la moindre ligne.
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700 font-bold">
                      <Code2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">Architecture & Clarté</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Bâtir des structures modulaires et évolutives avec TypeScript, React et Tailwind. Garantir du code propre et testable.
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">Finition & Réactivité</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Allier performance technique et raffinement visuel. Soigner l'accessibilité, les micro-animations et la fluidité.
                    </p>
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#cursus"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-all shadow-md shadow-slate-900/15"
                  >
                    <GraduationCap className="w-4 h-4 text-purple-400" />
                    <span>Découvrir mon cursus</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-stone-50 text-slate-800 border border-stone-300 font-semibold transition-all shadow-sm"
                  >
                    <Briefcase className="w-4 h-4 text-indigo-600" />
                    <span>Voir mes projets récents</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-slate-700 hover:text-purple-700 hover:bg-purple-50 font-semibold transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Me contacter</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* Section CURSUS SCOLAIRE : Constellation en W (Croquis)   */}
        {/* ======================================================== */}
        <section id="cursus" className="relative w-full py-24 bg-gradient-to-b from-[#f8f7f4] via-[#0b0c26] to-slate-950 scroll-mt-20 overflow-hidden text-slate-100">
          {/* Lueur nébuleuse de transition cosmique */}
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[850px] h-[350px] rounded-full opacity-35 blur-[120px] pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, rgba(56, 189, 248, 0.2) 50%, transparent 75%)'
            }}
          />

          <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30 backdrop-blur-md shadow-[0_0_15px_-3px_rgba(168,85,247,0.3)]">
                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                <span>Parcours Académique • Ligne Constellation en « W »</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Cursus scolaire
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Visualisez mon parcours académique sous forme de constellation stellaire. Cliquez sur chaque étoile pour explorer en détail les compétences et étapes de chaque cycle.
              </p>
            </div>

            {/* Constellation interactive en forme de W */}
            <ConstellationTimeline milestones={educationMilestones} />
          </div>
        </section>

        {/* ======================================================== */}
        {/* Section COMPÉTENCES                                      */}
        {/* ======================================================== */}
        <div className="py-20 bg-slate-950">
          <div className="max-w-6xl mx-auto px-6 w-full">
            <section id="skills" className="space-y-6 scroll-mt-24">
              <div className="flex items-center gap-3">
                <Cpu className="w-6 h-6 text-purple-400" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Compétences</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {skills.map((category) => (
                  <div
                    key={category.title}
                    className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 flex flex-col gap-4"
                  >
                    <h3 className="font-semibold text-lg text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-purple-400" />
                      {category.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-slate-800/90 text-slate-300 text-xs font-medium border border-slate-700/50 hover:border-purple-500/50 hover:text-white transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* ======================================================== */}
        {/* Section PROJETS avec Fond Spatial Violet & Ciel Étoilé   */}
        {/* ======================================================== */}
        <section id="projects" className="relative w-full py-24 scroll-mt-20 overflow-hidden">
          {/* Composant céleste étoiles scintillantes + nébuleuses */}
          <StarryBackground />

          <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-10">
            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30 backdrop-blur-md w-fit shadow-[0_0_15px_-3px_rgba(168,85,247,0.3)]">
                <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                <span>Exploration Cosmique & Réalisations</span>
              </div>
              <div className="flex items-center gap-3">
                <Code2 className="w-7 h-7 text-purple-400" />
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Projets récents
                </h2>
              </div>
              <p className="text-slate-300/80 text-sm sm:text-base max-w-2xl leading-relaxed">
                Une constellation de mes créations techniques, alliant performance, design soigné et architecture moderne sous un ciel parsemé d'étoiles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="group relative bg-slate-950/70 backdrop-blur-xl border border-purple-500/25 hover:border-purple-400/60 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl shadow-purple-950/25 hover:shadow-[0_0_35px_-5px_rgba(168,85,247,0.35)] hover:-translate-y-1.5 overflow-hidden"
                >
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/25 transition-all duration-500 pointer-events-none" />

                  <div className="space-y-3 relative z-10">
                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300/80 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 space-y-4 relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-semibold text-purple-200 bg-purple-500/15 px-2.5 py-1 rounded-md border border-purple-500/30 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-sm font-medium text-slate-300 pt-3 border-t border-purple-500/20">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-purple-300 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* Section INFOS / CONTACT en 3 Colonnes (selon le croquis) */}
        {/* Coordonnées | Adresse | Contact                          */}
        {/* ======================================================== */}
        <section id="contact" className="py-24 bg-slate-950 scroll-mt-24 border-t border-slate-900">
          <div className="max-w-6xl mx-auto px-6 space-y-12">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Send className="w-6 h-6 text-purple-400" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Travaillons ensemble</h2>
              </div>
              <p className="text-slate-400 text-sm max-w-xl">
                Un projet d'envergure, une question technique ou une opportunité ? Échangeons dès aujourd'hui.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Colonne 1 : Coordonnées */}
              <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-purple-500/30 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-lg">Coordonnées</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Disponible par email ou sur mes réseaux professionnels.
                  </p>
                </div>
                <div className="space-y-2.5 text-sm text-slate-300 pt-2 border-t border-slate-800">
                  <a href="mailto:contact@wemk.dev" className="flex items-center gap-2 hover:text-purple-300 transition-colors">
                    <Mail className="w-4 h-4 text-purple-400" />
                    <span>contact@wemk.dev</span>
                  </a>
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      GitHub
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              {/* Colonne 2 : Adresse & Mobilité */}
              <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-blue-500/30 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-lg">Adresse & Localisation</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Mobilité et environnement de travail.
                  </p>
                </div>
                <div className="space-y-2 text-sm text-slate-300 pt-2 border-t border-slate-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>France • Ouvert au télétravail</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Disponible pour missions & CDI</span>
                  </div>
                </div>
              </div>

              {/* Colonne 3 : Contact Direct */}
              <div className="bg-gradient-to-br from-purple-950/40 via-slate-900/80 to-slate-900/90 border border-purple-500/30 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-lg shadow-purple-950/20">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300">
                    <Send className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-lg">Contact Direct</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Une idée de projet ? Discutons de la solution optimale à concevoir.
                  </p>
                </div>
                <a
                  href="mailto:contact@wemk.dev"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all shadow-md shadow-purple-600/30 text-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>Envoyer un message</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500 bg-slate-950">
        <p>© {currentYear} Wemk's folio. Conçu avec rigueur & passion.</p>
      </footer>
    </div>
  )
}

