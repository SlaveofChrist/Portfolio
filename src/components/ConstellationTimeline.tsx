import { useState } from 'react'
import {
  GraduationCap,
  Calendar,
  MapPin,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Award
} from 'lucide-react'
import type { EducationMilestone } from '../App'

interface ConstellationTimelineProps {
  milestones: EducationMilestone[]
}

// Coordonnées du tracé en "W" dans un viewBox 1000 x 300
const NODE_COORDINATES = [
  { x: 100, y: 215 }, // Point 1 : bas-gauche
  { x: 300, y: 75 },  // Point 2 : haut
  { x: 500, y: 235 }, // Point 3 : creux central (forme le W)
  { x: 700, y: 75 },  // Point 4 : haut
  { x: 900, y: 215 }  // Point 5 : bas-droite
]

export default function ConstellationTimeline({ milestones }: ConstellationTimelineProps) {
  const [activeId, setActiveId] = useState<number>(3) // Sélectionne par défaut l'étape 3 (ou active)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const activeMilestone = milestones.find((m) => m.id === activeId) || milestones[0]
  const activeIndex = milestones.findIndex((m) => m.id === activeId)

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveId(milestones[activeIndex - 1].id)
    }
  }

  const handleNext = () => {
    if (activeIndex < milestones.length - 1) {
      setActiveId(milestones[activeIndex + 1].id)
    }
  }

  // Construit le chemin SVG en connectant les nœuds
  const pathD = NODE_COORDINATES.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`
  }, '')

  return (
    <div className="w-full space-y-12">
      {/* ========================================================= */}
      {/* Visualisation Constellation en Zigzag "W" (Desktop/Tablet)*/}
      {/* ========================================================= */}
      <div className="hidden md:block relative w-full bg-slate-950/60 border border-purple-500/20 rounded-3xl p-6 lg:p-8 backdrop-blur-xl shadow-2xl shadow-purple-950/20 overflow-hidden">
        {/* Fond d'ambiance cosmique interne */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[180px] bg-blue-600/10 rounded-full blur-[90px] pointer-events-none" />

        {/* Titre & Guide d'interaction */}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-purple-300 font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>Constellation d'apprentissage • Cliquez sur une étoile</span>
          </div>
          <div className="text-xs text-slate-400 font-mono">
            Étape {activeIndex + 1} sur {milestones.length}
          </div>
        </div>

        {/* Tracé SVG interactif */}
        <div className="relative w-full aspect-[1000/320] max-h-[340px]">
          <svg
            viewBox="0 0 1000 320"
            className="w-full h-full overflow-visible select-none"
            aria-label="Constellation du cursus scolaire"
          >
            <defs>
              {/* Dégradé du tracé stellaire : bleu spatial vers violet spatial */}
              <linearGradient id="constellationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="35%" stopColor="#818cf8" />
                <stop offset="70%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#e879f9" />
              </linearGradient>

              {/* Lueur diffuse */}
              <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ligne d'aura lumineuse externe */}
            <path
              d={pathD}
              fill="none"
              stroke="url(#constellationGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.25"
              filter="url(#glowEffect)"
            />

            {/* Ligne principale de la constellation */}
            <path
              d={pathD}
              fill="none"
              stroke="url(#constellationGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500"
            />

            {/* Tracé en pointillés scintillants */}
            <path
              d={pathD}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeDasharray="4 8"
              opacity="0.6"
            />

            {/* Nœuds circulaires (Étoiles du parcours) */}
            {milestones.map((milestone, idx) => {
              const coord = NODE_COORDINATES[idx] || { x: 100 * (idx + 1), y: 150 }
              const isSelected = milestone.id === activeId
              const isHovered = milestone.id === hoveredId
              const isPeak = idx === 1 || idx === 3 // Nœuds du haut

              return (
                <g
                  key={milestone.id}
                  className="cursor-pointer group"
                  onClick={() => setActiveId(milestone.id)}
                  onMouseEnter={() => setHoveredId(milestone.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Halo d'expansion pulsant si sélectionné */}
                  {isSelected && (
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="32"
                      fill="none"
                      stroke="#c084fc"
                      strokeWidth="1.5"
                      opacity="0.4"
                      className="animate-ping"
                    />
                  )}

                  {/* Halo externe interactif */}
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isSelected ? 26 : isHovered ? 24 : 20}
                    fill="none"
                    stroke={isSelected ? '#c084fc' : isHovered ? '#818cf8' : 'rgba(168, 85, 247, 0.4)'}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all duration-300"
                    filter="url(#glowEffect)"
                  />

                  {/* Cœur du cercle (Étoile) */}
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isSelected ? 16 : 13}
                    fill={isSelected ? '#9333ea' : '#0f172a'}
                    stroke={isSelected ? '#ffffff' : '#a855f7'}
                    strokeWidth="2.5"
                    className="transition-all duration-300"
                  />

                  {/* Chiffre de l'étape au centre */}
                  <text
                    x={coord.x}
                    y={coord.y + 4}
                    textAnchor="middle"
                    fill={isSelected ? '#ffffff' : '#cbd5e1'}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                    className="pointer-events-none select-none"
                  >
                    0{milestone.id}
                  </text>

                  {/* Étiquette d'année au-dessus ou en-dessous du nœud */}
                  <g transform={`translate(${coord.x}, ${isPeak ? coord.y - 36 : coord.y + 44})`}>
                    <rect
                      x="-48"
                      y="-12"
                      width="96"
                      height="24"
                      rx="12"
                      fill={isSelected ? 'rgba(147, 51, 234, 0.85)' : 'rgba(15, 23, 42, 0.85)'}
                      stroke={isSelected ? '#c084fc' : 'rgba(148, 163, 184, 0.25)'}
                      strokeWidth="1"
                      className="backdrop-blur-sm transition-all duration-300"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill={isSelected ? '#ffffff' : '#94a3b8'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="600"
                      className="pointer-events-none select-none"
                    >
                      {milestone.period}
                    </text>
                  </g>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {/* ========================================================= */}
      {/* Carte Détail du Jalon Sélectionné                         */}
      {/* ========================================================= */}
      {activeMilestone && (
        <div className="relative bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-[#12072b]/90 border border-purple-500/30 rounded-3xl p-6 sm:p-9 backdrop-blur-xl shadow-2xl shadow-purple-950/30 transition-all duration-300 overflow-hidden">
          {/* Lueur stellaire d'arrière-plan */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Barre d'en-tête de la carte */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-purple-500/20 pb-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 font-bold font-mono">
                  0{activeMilestone.id}
                </span>
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
                    <Award className="w-3.5 h-3.5 text-purple-400" />
                    <span>{activeMilestone.level}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 pt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{activeMilestone.period}</span>
                  </div>
                </div>
              </div>

              {/* Contrôles de navigation dans la constellation */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={activeIndex === 0}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-purple-900/40 border border-slate-700/80 hover:border-purple-500/40 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  aria-label="Étape précédente"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={activeIndex === milestones.length - 1}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-purple-900/40 border border-slate-700/80 hover:border-purple-500/40 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  aria-label="Étape suivante"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Corps du jalon */}
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-start gap-3">
                <GraduationCap className="w-7 h-7 text-purple-400 shrink-0 mt-1" />
                <span>{activeMilestone.title}</span>
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-indigo-300 font-medium">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  {activeMilestone.institution}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  {activeMilestone.location}
                </span>
              </div>

              <p className="text-slate-300 text-base leading-relaxed max-w-4xl pt-2">
                {activeMilestone.description}
              </p>
            </div>

            {/* Compétences & Savoirs clés */}
            <div className="pt-4 border-t border-purple-500/20 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Compétences & Fondamentaux acquis :
              </span>
              <div className="flex flex-wrap gap-2">
                {activeMilestone.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="px-3.5 py-1.5 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-200 text-xs font-medium backdrop-blur-sm"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* Version Mobile : Timeline Constellation Verticale         */}
      {/* ========================================================= */}
      <div className="md:hidden relative border-l-2 border-purple-500/30 ml-4 space-y-8 pl-6">
        {milestones.map((milestone) => {
          const isSelected = milestone.id === activeId

          return (
            <div
              key={milestone.id}
              onClick={() => setActiveId(milestone.id)}
              className="relative cursor-pointer group"
            >
              {/* Nœud circulaire sur la ligne verticale */}
              <div
                className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 transition-all ${
                  isSelected
                    ? 'bg-purple-500 border-white ring-4 ring-purple-500/30'
                    : 'bg-slate-900 border-purple-400 group-hover:border-purple-300'
                }`}
              />

              <div
                className={`p-5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-slate-900/90 border-purple-500/60 shadow-lg shadow-purple-950/40'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-purple-300 font-mono mb-2">
                  <span>{milestone.period}</span>
                  <span className="text-slate-500">{milestone.level}</span>
                </div>
                <h4 className="font-bold text-white text-base leading-snug">
                  {milestone.title}
                </h4>
                <p className="text-xs text-indigo-300 mt-1">{milestone.institution}</p>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                  {milestone.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
