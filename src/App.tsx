import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  AlertCircle,
  BarChart3,
  Activity,
  Layers,
  FileText,
  Handshake,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Clock,
  ExternalLink,
  Search,
  Cpu,
  Globe,
  Database,
  Terminal,
  Settings,
  Box,
  Lock,
  Package
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { GoogleGenAI } from "@google/genai";

// --- Utils ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- AI Initialization ---
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

// --- Types ---
interface KPI {
  id: string;
  title: string;
  value: string;
  change: string;
  color: 'blue' | 'pink' | 'wine' | 'cyan';
}

interface Highlight {
  title: string;
  desc: string;
}

interface BankingNode {
  text: string;
  color: 'blue' | 'pink' | 'wine';
}

interface ChartData {
  name: string;
  pipeline: number;
  revenue: number;
  aiAdoption?: number;
}

interface NegotiationProposal {
  id: number;
  type: 'B2B' | 'B2AI' | 'B2C';
  title: string;
  amount: number;
  language: string;
  status: 'negotiating' | 'won' | 'lost' | 'stop_loss';
  description: string;
  prob?: number;
  revenue?: number;
  closeDate?: string;
}

interface StrategicTool {
  name: string;
  desc: string;
  type: string;
}

interface AIModel2026 {
  name: string;
  vendor: string;
  cat: 'Frontier' | 'Coding' | 'Multimodal' | 'OpenSource' | 'Regional' | 'Agents' | 'Others';
  desc: string;
}

interface PropTechTip {
  tip: string;
  origin: string;
}

interface StrategicProfile {
  name: string;
  experience: number;
  specialties: string[];
  personality: string;
  currentAcademy: string;
  currentFocus: string;
}

interface BrokerageLead {
  id: string;
  source: string;
  value: number;
  risk: number;
  type: string;
  assessed?: boolean;
}

interface BrokerageAutomation {
  sourcedLeads: BrokerageLead[];
  executionSteps: string[];
}

interface VentureModel {
  id: string;
  title: string;
  focus: string;
  desc: string;
  roi: string;
  tag: string;
}

interface DashboardData {
  kpis: KPI[];
  highlights: Highlight[];
  chartData: ChartData[];
  bankingNodes: BankingNode[];
  negotiationSteps: NegotiationStep[];
  negotiationPerformance: NegotiationPerformance[];
  closeWonNodes: BankingNode[];
  initialDeals: TransactionalDeal[];
  pipelineDeals: NegotiationProposal[];
  aiModelingTools: StrategicTool[];
  b2bSuiteTools: StrategicTool[];
  brokerageAutomation: BrokerageAutomation;
  aiModels100: AIModel2026[];
  propTechTips: PropTechTip[];
  strategicProfile: StrategicProfile;
  golemVentureModels: VentureModel[];
  riskFactors: RiskFactor[];
  unblockIndigenousNodes: BankingNode[];
  recommendedTech: TechItem[];
  translationExamples: TranslationExample[];
  indigenousImpactData: IndigenousImpact[];
  randomPools: {
    banks: string[];
    goods: string[];
    incoterms: string[];
    languages: string[];
  };
}

interface RandomScenario {
  id: string;
  masterBank: string;
  backBank: string;
  baseAmount: number;
  backAmount: number;
  margin: number;
  good: string;
  lang: string;
  incoterm: string;
  days: number;
  closed?: boolean;
}

interface TechItem {
  tech: string;
  langs: string;
  pro: string;
}

interface TranslationExample {
  term: string;
  aimara: string;
  quechua: string;
  guarani: string;
}

interface IndigenousImpact {
  name: string;
  time: number;
  inclusion: number;
  satisfaction: number;
}

interface TransactionalDeal {
  id: number;
  title: string;
  type: 'B2B' | 'B2AI';
  value: number;
  status?: 'pending' | 'won' | 'blocked';
}

interface RiskFactor {
  id: string;
  title: string;
  impact: string;
  group: string;
}

interface NegotiationStep {
  title: string;
  desc: string;
  time: string;
}

interface NegotiationPerformance {
  name: string;
  time: number;
  success: number;
}

// --- Components ---

interface StatCardProps {
  kpi: KPI;
  index: number;
  key?: React.Key;
}

const StatCard = ({ kpi, index }: StatCardProps) => {
  const iconMap: Record<string, any> = {
    revenue: TrendingUp,
    leads: Users,
    conversion: Target,
    deals: Zap
  };
  const Icon = iconMap[kpi.id] || Activity;

  const colorStyles = {
    blue: 'neon-border border-neon-blue text-neon-blue hover:shadow-[0_0_30px_rgba(0,245,255,0.6)]',
    pink: 'neon-border border-neon-pink text-neon-pink hover:shadow-[0_0_30px_rgba(255,0,170,0.6)]',
    wine: 'neon-border-wine border-neon-wine text-neon-wine hover:shadow-[0_0_30px_rgba(139,30,98,0.6)]',
    cyan: 'neon-border border-cyan-400 text-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "glass p-5 rounded-sm transition-all duration-300 group cursor-pointer relative overflow-hidden",
        kpi.color === 'wine' ? 'neon-border-wine' : 'neon-border'
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-sans font-bold text-[11px] tracking-[2px] text-neon-blue uppercase opacity-80">{kpi.title}</h3>
      </div>
      <div className="flex flex-col">
        <span 
          className="text-6xl font-black tracking-[-3px] mb-2 text-white"
          style={{ textShadow: kpi.color === 'wine' ? '2px 2px 0px var(--color-neon-blue)' : '2px 2px 0px var(--color-neon-wine)' }}
        >
          {kpi.value}
        </span>
        <div className="flex items-center gap-1 text-[12px] text-neon-pink font-bold">
          <Icon className="w-3 h-3" />
          <span>{kpi.change} PERFORMANCE BUMP</span>
        </div>
      </div>
    </motion.div>
  );
};

interface HighlightItemProps {
  highlight: Highlight;
  index: number;
  key?: React.Key;
}

const HighlightItem = ({ highlight, index }: HighlightItemProps) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.5 + index * 0.1 }}
    className="border-b border-neon-pink/20 p-3"
  >
    <span className="block text-[10px] text-neon-blue uppercase mb-1 font-bold">System Node</span>
    <h4 className="text-white text-sm font-bold mb-1">{highlight.title}</h4>
    <p className="text-xs text-gray-400 font-sans leading-relaxed">{highlight.desc}</p>
  </motion.div>
);

interface PipelineStageProps {
  name: string;
  active?: boolean;
  index: number;
}

const PipelineStage = ({ name, active, index }: PipelineStageProps) => {
  const isProposal = name === 'Proposal';
  const isNegotiation = name === 'Negotiation';
  const isWon = name === 'Won Business';
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isWon ? { 
        opacity: 1, 
        scale: 1,
        boxShadow: ["0 0 20px rgba(16, 185, 129, 0.4)", "0 0 45px rgba(16, 185, 129, 0.8)", "0 0 20px rgba(16, 185, 129, 0.4)"]
      } : { opacity: 1, scale: 1 }}
      transition={isWon ? {
        boxShadow: { repeat: Infinity, duration: 2 },
        delay: 0.8 + index * 0.1
      } : { delay: 0.8 + index * 0.1 }}
      className={cn(
        "text-center py-4 px-8 rounded-[50px] text-[13px] font-black uppercase tracking-widest transition-all duration-500 border-2",
        isProposal && "border-neon-blue shadow-[0_0_25px_rgba(0,245,255,0.6)] text-white bg-neon-blue/10",
        isNegotiation && "border-neon-pink shadow-[0_0_30px_rgba(255,0,170,0.6)] text-white bg-neon-pink/10",
        isWon && "border-emerald-400 text-white bg-emerald-950/40",
        !isProposal && !isNegotiation && !isWon && (
          active 
            ? "bg-neon-blue border-neon-blue text-cyber-black shadow-[0_0_20px_rgba(0,245,255,0.8)]"
            : "bg-gradient-to-r from-purple-950/40 to-black/40 text-white opacity-40 border-white/5"
        )
      )}
    >
      {name}
      {isWon && <span className="block text-[8px] mt-1 text-emerald-400">¡CERRADO!</span>}
    </motion.div>
  );
};

const BankingNodeItem = ({ node, index }: { node: BankingNode, index: number, key?: React.Key }) => {
  const colorMap = {
    blue: 'border-neon-blue text-neon-blue shadow-[0_0_15px_rgba(0,245,255,0.3)]',
    pink: 'border-neon-pink text-neon-pink shadow-[0_0_15px_rgba(255,0,170,0.3)]',
    wine: 'border-neon-wine text-neon-wine shadow-[0_0_15px_rgba(139,30,98,0.3)]',
    green: 'border-emerald-400 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.3)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "relative bg-gradient-to-br from-indigo-950 to-purple-950 px-5 py-3 rounded-full border-2 font-orbitron text-xs font-bold min-w-[200px] text-center shrink-0",
        colorMap[node.color as keyof typeof colorMap]
      )}
    >
      {node.text}
      {index < 7 && (
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute -right-6 top-1/2 -translate-y-1/2 text-neon-pink text-xl font-black pointer-events-none"
        >
          →
        </motion.span>
      )}
    </motion.div>
  );
};

const NegotiationStepCard = ({ step, index }: { step: NegotiationStep, index: number, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.2 + index * 0.1 }}
    className="glass p-5 rounded-xl border border-neon-blue/20 hover:border-neon-blue transition-colors group h-full flex flex-col"
  >
    <div className="flex items-center gap-3 mb-3">
      <div className="w-8 h-8 rounded-full bg-neon-blue/10 flex items-center justify-center text-neon-blue text-xs font-black">
        {index + 1}
      </div>
      <h4 className="text-white text-sm font-black uppercase tracking-tight group-hover:text-neon-blue transition-colors">{step.title}</h4>
    </div>
    <p className="text-xs text-gray-400 mb-4 h-10">{step.desc}</p>
    <div className="flex items-center gap-2 text-neon-blue font-mono text-[10px] font-black mt-auto">
      <Clock className="w-3 h-3" />
      <span>{step.time}</span>
    </div>
  </motion.div>
);

const DealCard = ({ deal, onWin, blockedReason }: { deal: TransactionalDeal, onWin: (id: number) => void, blockedReason?: string, key?: React.Key }) => {
  const isWon = deal.status === 'won';
  const isBlocked = !!blockedReason;
  
  const isIndigenousDeal = deal.title.includes('Aimara') || deal.title.includes('Quechua') || deal.title.includes('Guaraní');

  return (
    <motion.div
      whileHover={(!isWon && !isBlocked) ? { scale: 1.05, y: -5 } : {}}
      className={cn(
        "relative p-6 rounded-2xl border-2 transition-all duration-500 overflow-hidden group",
        isWon 
          ? "bg-green-500/20 border-green-400 shadow-[0_0_30px_rgba(34,197,94,0.4)]" 
          : isBlocked
            ? "bg-red-500/20 border-red-500 shadow-[0_0_30px_rgba(239,44,44,0.3)] grayscale cursor-not-allowed"
            : isIndigenousDeal 
              ? "glass border-emerald-400 hover:border-neon-pink hover:shadow-[0_0_40px_rgba(255,0,170,0.3)] cursor-pointer"
              : "glass border-neon-blue hover:border-neon-pink hover:shadow-[0_0_40px_rgba(255,0,170,0.3)] cursor-pointer"
      )}
      onClick={() => (!isWon && !isBlocked) && onWin(deal.id)}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={cn(
          "text-[10px] font-black px-2 py-0.5 rounded border",
          deal.type === 'B2AI' ? "border-neon-pink text-neon-pink" : "border-neon-blue text-neon-blue"
        )}>
          {deal.type}
        </span>
        {isWon && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-green-400 text-black text-[10px] font-black px-2 py-1 rounded-sm"
          >
            ✓ CLOSE_WON
          </motion.div>
        )}
        {isBlocked && (
          <div className="bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-sm animate-pulse">
            ⚠️ BLOCKED
          </div>
        )}
      </div>
      <h4 className="text-white text-sm font-bold mb-2 group-hover:text-neon-pink transition-colors">{deal.title}</h4>
      <p className={cn(
        "font-mono text-lg font-black tracking-tighter",
        isBlocked ? "text-red-400" : "text-green-400"
      )}>
        ${deal.value.toLocaleString()}
      </p>
      
      {isBlocked && (
        <div className="mt-4 p-2 bg-black/60 border border-red-500/30 rounded text-red-500 text-[9px] font-bold uppercase leading-tight">
          System Lock: {blockedReason}
        </div>
      )}

      {isWon && (
        <motion.div 
          className="absolute inset-0 bg-green-400/10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      )}
    </motion.div>
  );
};

interface VentureModelCardProps {
  model: VentureModel;
  index: number;
  key?: React.Key;
}

const VentureModelCard = ({ model, index }: VentureModelCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="glass border-4 border-neon-blue/20 rounded-[2rem] overflow-hidden group hover:border-neon-blue transition-all"
  >
    <div className="h-48 relative overflow-hidden bg-black/40">
       <img 
         src={`https://picsum.photos/seed/${model.id}-golem/600/400?blur=2`} 
         alt={model.title}
         referrerPolicy="no-referrer"
         className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity grayscale group-hover:grayscale-0 duration-500"
       />
       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
       <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-neon-blue text-black text-[9px] font-black uppercase tracking-widest rounded shadow-[0_0_15px_rgba(0,245,255,0.5)]">
            {model.focus}
          </span>
       </div>
       <div className="absolute bottom-4 right-4 text-right">
          <p className="text-[8px] font-mono text-white/40 uppercase">Projected_ROI</p>
          <p className="text-xl font-black text-neon-blue italic">{model.roi}</p>
       </div>
    </div>
    <div className="p-6 relative">
       <div className="text-[8px] font-mono text-neon-pink mb-2 font-black tracking-widest italic">{model.tag}</div>
       <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2 group-hover:text-neon-blue transition-colors">
         {model.title}
       </h4>
       <p className="text-[11px] text-gray-400 font-bold leading-relaxed mb-6">
         {model.desc}
       </p>
       <button className="w-full py-3 bg-neon-wine/20 border border-neon-wine/40 text-neon-wine text-[10px] font-black uppercase tracking-widest rounded-lg group-hover:bg-neon-wine group-hover:text-white transition-all">
         INITIALIZE_MARKET_ENTRY
       </button>
    </div>
  </motion.div>
);

const DynamicAIBackground = ({ mindset }: { mindset: string }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
       {/* Behavioral Overlay */}
       <motion.div 
         animate={{ 
           opacity: mindset === 'euphoric' ? 0.4 : mindset === 'sad' ? 0.2 : 0,
           backgroundColor: mindset === 'euphoric' ? '#f59e0b' : mindset === 'sad' ? '#8b1e62' : 'transparent'
         }}
         className="absolute inset-0 transition-colors duration-[3s]"
       />
       
       {/* Neural Grid */}
       <div className="absolute inset-0 opacity-[0.05]" 
         style={{ 
           backgroundImage: 'radial-gradient(circle at 2px 2px, #00f5ff 1px, transparent 0)',
           backgroundSize: '40px 40px'
         }} 
       />

       {/* Floating Data Nodes */}
       {[...Array(20)].map((_, i) => (
         <motion.div
           key={i}
           animate={{ 
             y: [0, -1000],
             opacity: [0, 0.5, 0],
             x: Math.sin(i) * 100
           }}
           transition={{ 
             duration: Math.random() * 20 + 20, 
             repeat: Infinity,
             delay: Math.random() * -20,
             ease: "linear"
           }}
           className="absolute bottom-[-100px] w-[1px] h-[50px] bg-gradient-to-t from-transparent via-neon-blue to-transparent"
           style={{ left: `${(i / 20) * 100}%` }}
         />
       ))}
    </div>
  );
};

const NeuralTerminal = () => {
   const codeSnippet = `
from el_ai_sdk import GlobalTrustUtility, AgenticCommerce

# ==================== CATEGORY_KING_v32 ====================
# Strategic Extrapolation: 2026 Agentic Economy
trust = GlobalTrustUtility(security='BLACK_BOX_PRIVATE')
market = AgenticCommerce(revenue_model='FLOW_TAX_05')

# B2B: Supply Chain Governor (Industrial Pipeline)
pipe_governor = trust.init_governor(node='GASBOL_SCZ_07')
pipe_governor.execute_automated_integrity(
    target='ARAMID_LINER',
    max_tax=0.005 # 0.5% Flow Tax
)

# B2C: Empathy Economy (Happiness-as-a-Service)
consumer_layer = market.deploy_haas(
    user_tier='CARELESS_HAPPY',
    logic='RETENTION_BY_SILENCE'
)
consumer_layer.allocate_art_equity(source='EXHIBICION_2026')

# Status: AGENTIC_MARKET_MONOPOLY
  `;

  return (
    <div className="bg-black/80 rounded-3xl border-2 border-white/5 p-6 font-mono overflow-hidden relative group">
       <div className="absolute top-0 right-0 p-4">
          <div className="flex gap-2">
             <div className="w-2 h-2 rounded-full bg-red-500" />
             <div className="w-2 h-2 rounded-full bg-amber-500" />
             <div className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
       </div>
       <div className="text-[10px] text-neon-blue mb-4 flex items-center gap-2">
          <Terminal className="w-4 h-4" />
          <span>UNICEN_IA_RESEARCH_TERMINAL v2026.4</span>
       </div>
       <pre className="text-[10px] text-gray-500 leading-relaxed overflow-x-auto custom-scrollbar">
          <code>{codeSnippet}</code>
       </pre>
       <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
          <span className="text-[9px] text-white/30 tracking-widest uppercase">Kernel: Alejandro_v15_Neural</span>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
             <span className="text-[9px] text-emerald-400 font-black uppercase">Active_Engine</span>
          </div>
       </div>
    </div>
  );
};

const BehavioralSentimentMatrix = ({ mindset }: { mindset: string }) => {
   const insights = [
      { mood: 'euphoric', label: 'Euforia / Overconfidence', impact: 'Bias Detected: Riesgo de compra excesiva en burbujas.' },
      { mood: 'sad', label: 'Tristeza / Depresión', impact: 'Bias Detected: Parálisis por análisis o aversión extrema.' },
      { mood: 'neutral', label: 'Estado Óptimo / Calvinista', impact: 'Execution Ready: Neutralidad luterana/asiática activa.' }
   ];

   return (
      <div className="glass p-8 rounded-[2.5rem] border-2 border-white/5 relative overflow-hidden">
         <div className="relative z-10">
            <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-6 flex items-center gap-2">
               <ShieldCheck className="text-neon-pink w-5 h-5" />
               BEHAVIORAL_SENTIMENT_MATRIX
            </h3>
            
            <div className="space-y-4">
               {insights.map((ins, i) => (
                 <div key={i} className={cn(
                   "p-4 rounded-2xl border transition-all duration-500",
                   mindset === ins.mood ? "bg-white/10 border-white/20 scale-[1.02]" : "bg-black/20 border-white/5 opacity-40 blur-[1px]"
                 )}>
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-[10px] font-black uppercase tracking-widest text-white">{ins.label}</span>
                       {mindset === ins.mood && <div className="w-2 h-2 rounded-full bg-neon-pink animate-ping" />}
                    </div>
                    <p className="text-[11px] text-gray-400 font-bold leading-tight uppercase font-mono">{ins.impact}</p>
                 </div>
               ))}
            </div>
         </div>
         <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-neon-wine/10 blur-[60px] rounded-full" />
      </div>
   );
};

const LithographyFab = () => {
  const [activeTab, setActiveTab] = useState<'molecular' | 'lux'>('molecular');

  const blueprints = {
    molecular: {
      title: "MOLECULAR LITHOGRAPHER",
      subtitle: "Chemical Self-Assembly & EUV",
      medium: "Electrons / Matter",
      resolution: "1-3nm (Atomic Scale)",
      energy: "High (Thermal/Resistance)",
      gate: "CMOS Transistors",
      components: [
        { name: "Molecular Ink", desc: "Block Copolymers (BCP) that naturally organize into 2nm lattices." },
        { name: "EUV Source", desc: "13.5nm Plasma-generated light to guide molecular settlement." },
        { name: "Graphene Substrate", desc: "Hexagonal lattice providing atomic-scale orientation templates." }
      ],
      process: [
        "Guided Patterning: Base map printed via EUV.",
        "Molecular Deposition: BCP spun onto the high-conductivity graphene.",
        "Annealing: Heat-induced molecular snapping into guided lattices."
      ],
      requirements: "High-Vacuum Chamber (10^-7 mbar) to prevent EUV interference."
    },
    lux: {
      title: "LUX LITHOGRAPHER",
      subtitle: "Photonic & Laser Writing (2PP)",
      medium: "Photons / Light",
      resolution: "Sub-wavelength (3D voxels)",
      energy: "Ultra-Low (Optical Path)",
      gate: "Mach-Zehnder Interferometers",
      components: [
        { name: "Femtosecond Laser", desc: "10^-15s pulses for non-thermal precise 3D polymer structures." },
        { name: "Liquid Light Resin", desc: "Photosensitive monomer hardening at laser focal intersections." },
        { name: "Refractive Modulators", desc: "Index precision tools to prevent photonic signal leakage." }
      ],
      process: [
        "Voxel Printing: Laser draws 3D pipes (waveguides) within the resin.",
        "Interferometer Integration: Building MZIs for phase-based logic (0/1).",
        "Optical Etching: Clearing non-hardened resin to leave the crystal core."
      ],
      requirements: "Vibration-Dampened Optical Table (Active Pneumatic Isolation)."
    }
  };

  const current = blueprints[activeTab];

  return (
    <div className="glass p-10 rounded-[3rem] border-4 border-white/5 relative overflow-hidden group mb-24">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
         <Layers className="w-64 h-64 text-neon-blue" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
           <div>
              <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-tight">
                 LITHOGRAPHY_FAB <span className="text-neon-blue">GOLEM_v28</span>
              </h2>
              <p className="text-gray-500 font-mono text-[10px] uppercase font-black tracking-[0.2em] mt-2">
                 Physical Matter vs. Directed Light Protocols
              </p>
           </div>
           <div className="flex p-1 bg-black/40 rounded-xl border border-white/10">
              {(['molecular', 'lux'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === tab 
                      ? "bg-white text-black shadow-lg" 
                      : "text-gray-500 hover:text-white"
                  )}
                >
                  {tab}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           <div className="space-y-8">
              <div className="space-y-2">
                 <h3 className="text-2xl font-black text-white italic tracking-tight">{current.title}</h3>
                 <p className="text-neon-blue font-mono text-[11px] font-black uppercase">{current.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-[9px] font-black text-white/30 uppercase block mb-1">Logic Gate</span>
                    <p className="text-sm font-black text-white uppercase">{current.gate}</p>
                 </div>
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-[9px] font-black text-white/40 uppercase block mb-1">Resolution</span>
                    <p className="text-sm font-black text-white uppercase">{current.resolution}</p>
                 </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest">Core Components</h4>
                 <div className="space-y-3">
                    {current.components.map((comp, i) => (
                      <div key={i} className="flex gap-4 p-4 bg-black/40 rounded-2xl border border-white/5 hover:border-neon-wine/30 transition-colors">
                         <div className="w-8 h-8 rounded-full bg-neon-wine/10 flex items-center justify-center flex-shrink-0">
                            <Zap className="w-4 h-4 text-neon-wine" />
                         </div>
                         <div>
                            <p className="text-[11px] font-black text-white uppercase">{comp.name}</p>
                            <p className="text-[10px] text-gray-500 font-medium leading-relaxed">{comp.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           <div className="space-y-8">
              <div className="p-8 bg-black/60 rounded-3xl border-2 border-white/5 relative h-full flex flex-col justify-between min-h-[400px]">
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-neon-blue uppercase tracking-widest">Protocol Execution</h4>
                    <div className="space-y-4">
                       {current.process.map((step, i) => (
                         <div key={i} className="flex gap-4">
                            <span className="text-[10px] font-mono text-neon-blue font-black">{i+1}.</span>
                            <p className="text-[11px] text-gray-400 font-bold italic leading-relaxed">{step}</p>
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="mt-8 p-6 bg-neon-blue/5 rounded-2xl border border-neon-blue/20">
                    <div className="flex items-center gap-2 mb-2">
                       <AlertCircle className="w-4 h-4 text-neon-blue" />
                       <span className="text-[9px] font-black text-neon-blue uppercase tracking-widest">Requirement</span>
                    </div>
                    <p className="text-[11px] font-black text-white italic uppercase tracking-tight leading-relaxed">
                       {current.requirements}
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const FintechMatrix = () => {
  const [activeMode, setActiveMode] = useState<'B2B' | 'B2C' | 'B2AI'>('B2B');
  const verticals = [
    { name: 'Logistics', core: 'Gas piping, Rail cargo, Maritime', icon: <TrendingUp className="w-4 h-4" /> },
    { name: 'Manufacturing', core: 'Molecular lithography, Fab-less', icon: <Cpu className="w-4 h-4" /> },
    { name: 'Energy', core: 'Lithium extraction, Natural gas', icon: <Zap className="w-4 h-4" /> },
    { name: 'Art', core: 'Brutalist sculpture, Digital twins', icon: <Layers className="w-4 h-4" /> },
    { name: 'Education', core: 'B2AI Academy, English Biz Dev', icon: <Users className="w-4 h-4" /> },
    { name: 'Risk', core: 'CARO systems, Bayesian auditing', icon: <ShieldAlert className="w-4 h-4" /> },
    { name: 'Computing', core: 'Voxel-printing, GPU-lending', icon: <Database className="w-4 h-4" /> },
    { name: 'Real Estate', core: 'Industrial parks, Smart-warehousing', icon: <Target className="w-4 h-4" /> },
    { name: 'Retail', core: 'High-end art galleries, Edu-portals', icon: <Globe className="w-4 h-4" /> },
    { name: 'Infrastructure', core: 'Urban planning, Fiber corridors', icon: <Activity className="w-4 h-4" /> }
  ];

  const categories = {
    B2B: [
      { name: 'Supply Chain', desc: 'Piping Logistics Financing. Smart contracts for flow-rate payments & Abapó transit fees.' },
      { name: 'Risk (CARO)', desc: 'Bayesian Risk Modeling. Monte Carlo simulations for pipe fatigue & geopolitical alpha.' },
      { name: 'Operations', desc: 'Asset-as-a-Service. Subscription models for welding robots & EUV lithographers.' },
      { name: 'Treasury', desc: 'Cross-Border Settlement. Real-time BRL/BOB/USD swaps & gas stablecoin settlement.' }
    ],
    B2C: [
      { name: 'Wealth', desc: 'Artist Equity Fractionalization. Tokenizing brutalist sculptures & EXHIBICIÓN 2026 royalties.' },
      { name: 'Education', desc: 'Income Share Agreements (ISA). EBDS methodology financing & AI Engineering micro-loans.' },
      { name: 'Banking', desc: 'Neobanking for Creators. Multi-currency accounts for Miami/NY art sales (0x100).' },
      { name: 'Lifestyle', desc: 'Embedded Insurance. Gig-protection for drum sessions & high-precision equipment (DD-65).' }
    ],
    B2AI: [
      { name: 'Agentic Customer', desc: 'Machine-to-Machine commerce. Golem agents acting as autonomous decision-makers.' },
      { name: 'API-First Commerce', desc: 'Business models designed for LLM agents (Kernel 128). Zero sales calls.' },
      { name: 'M-Readable Pricing', desc: 'Dynamic JSON-based pricing systems negotiated in 10^-3 seconds by bots.' },
      { name: 'Proof of Comp (PoC)', desc: 'Charging agents for the specific compute-cycles used to solve risk problems.' }
    ]
  };

  const revenueVectors = [
    'Subscription', 'Transaction Fee', 'Interest Spread', 'Data Monetization', 
    'Licensing', 'Performance Bonus', 'Arbitrage', 'Freemium', 'White-labeling', 'Asset-light'
  ];

  return (
    <div className="glass p-10 rounded-[3rem] border-4 border-white/5 relative overflow-hidden mb-24">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
         <Database className="w-64 h-64 text-neon-blue" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
           <div>
              <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-tight">
                 THE_300_POINT <span className="text-neon-pink">DATA_MATRIX</span>
              </h2>
              <p className="text-gray-500 font-mono text-[10px] uppercase font-black tracking-[0.2em] mt-2">
                 10x10x3 Logic: Fintech B2B | B2C | B2AI (The Golem Economy)
              </p>
           </div>
           <div className="flex p-1 bg-black/40 rounded-xl border border-white/10">
              {(['B2B', 'B2C', 'B2AI'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setActiveMode(mode)}
                  className={cn(
                    "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    activeMode === mode 
                      ? "bg-neon-pink text-black shadow-lg" 
                      : "text-gray-500 hover:text-white"
                  )}
                >
                  {mode}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
           <div className="xl:col-span-3 space-y-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                 {categories[activeMode].map((cat, i) => (
                   <div key={i} className="p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-neon-pink/30 hover:bg-neon-pink/5 transition-all">
                      <span className="text-[8px] font-mono text-neon-pink mb-2 block">CAT_0{i+1}</span>
                      <h4 className="text-xs font-black text-white uppercase mb-2 tracking-tight">{cat.name}</h4>
                      <p className="text-[9px] text-gray-500 font-bold italic leading-relaxed">{cat.desc}</p>
                   </div>
                 ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                 {verticals.map((v, i) => (
                   <div key={i} className="group p-4 bg-black/40 rounded-2xl border border-white/5 hover:border-neon-pink/30 transition-all cursor-crosshair">
                      <div className="flex justify-between items-start mb-3">
                         <div className="p-2 rounded-lg bg-black/40 text-neon-pink group-hover:scale-110 transition-transform">
                            {v.icon}
                         </div>
                         <span className="text-[8px] font-mono text-white/30">V_{i+1}</span>
                      </div>
                      <h4 className="text-[10px] font-black text-white uppercase mb-1">{v.name}</h4>
                      <p className="text-[8px] text-gray-500 font-bold italic leading-tight">{v.core}</p>
                   </div>
                 ))}
              </div>
           </div>

           <div className="xl:col-span-2 space-y-6">
              <div className="p-8 bg-black/60 rounded-[2.5rem] border-2 border-white/5 h-full relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Zap className="w-32 h-32 text-neon-pink" />
                 </div>
                 <h4 className="text-[11px] font-black text-neon-pink uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                   <Zap className="w-4 h-4" />
                   10_REVENUE_VECTORS
                 </h4>
                 <div className="grid grid-cols-1 gap-2">
                    {revenueVectors.map((vector, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-white/2 rounded-xl border border-white/5 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4">
                           <span className="text-[10px] font-mono text-neon-pink/40 font-black">{String(i+1).padStart(2, '0')}</span>
                           <span className="text-[11px] font-black text-white/90 uppercase tracking-tighter">{vector}</span>
                        </div>
                        <div className="flex gap-1">
                           {[1,2,3].map(dot => <div key={dot} className="w-1 h-1 rounded-full bg-neon-pink/20" />)}
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        <div className="mt-12 p-8 bg-neon-pink/5 rounded-3xl border border-neon-pink/20 relative">
           <div className="absolute top-0 right-0 p-6 opacity-10">
              <Database className="w-16 h-16 text-neon-pink" />
           </div>
           <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="text-center md:text-left">
                 <p className="text-[10px] font-black text-neon-pink uppercase tracking-[0.4em] mb-2">Matrix Synthesis</p>
                 <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                   10 <span className="text-white/20">X</span> 10 <span className="text-white/20">X</span> 3 <span className="text-neon-pink">= 300_DATA_POINTS</span>
                 </h4>
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="space-y-1">
                    <span className="text-[8px] font-black text-white/40 uppercase">Industrial Verticals</span>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-neon-pink w-full" />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[8px] font-black text-white/40 uppercase">Revenue Models</span>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-neon-pink w-full opacity-80" />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[8px] font-black text-white/40 uppercase">Interface Layers</span>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-neon-pink w-full opacity-60" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const HopeDAO = () => {
  const [activeHouse, setActiveHouse] = useState<'Action' | 'Capital'>('Action');
  
  const protocol = {
    Action: {
      name: "House of Action (The 60%)",
      focus: "Local survival and flow. Verification of Piping, B2AI training, and Art creation.",
      power: "Veto projects harming local environments. Control 70% of UBI distribution.",
      revenue: "70% of CDP transaction fees (0.05% network tax).",
      status: "ACTIVE_MINING"
    },
    Capital: {
      name: "House of Capital (The 40%)",
      focus: "Global scaling and sustainability. Providing liquidity and stability.",
      power: "Veto projects threatening long-term $HOPE value. Buy back & burn control.",
      revenue: "30% of fees used for scarcity management.",
      status: "STABILITY_HEDGE"
    }
  };

  const current = protocol[activeHouse];

  return (
    <div className="glass p-10 rounded-[3rem] border-4 border-emerald-400/20 relative overflow-hidden mb-24 bg-emerald-500/5">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
         <ShieldCheck className="w-64 h-64 text-emerald-400" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
           <div>
              <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-tight">
                 $HOPE_DAO <span className="text-emerald-400">BLACK_BOX_v31</span>
              </h2>
              <p className="text-gray-500 font-mono text-[10px] uppercase font-black tracking-[0.2em] mt-2">
                 Invisible Infrastructure: The Social Integrity Protocol
              </p>
           </div>
           <div className="flex p-1 bg-black/40 rounded-xl border border-white/10">
              {(['Action', 'Capital'] as const).map(house => (
                <button
                  key={house}
                  onClick={() => setActiveHouse(house)}
                  className={cn(
                    "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    activeHouse === house 
                      ? "bg-emerald-400 text-black shadow-lg" 
                      : "text-gray-500 hover:text-white"
                  )}
                >
                  {house === 'Action' ? '60% Action' : '40% Capital'}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           <div className="space-y-8">
              <div className="p-8 bg-black/60 rounded-[2.5rem] border-2 border-emerald-400/20">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-emerald-400/10 flex items-center justify-center">
                       {activeHouse === 'Action' ? <Users className="w-6 h-6 text-emerald-400" /> : <Database className="w-6 h-6 text-emerald-400" />}
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-white uppercase italic">{current.name}</h3>
                       <span className="text-[10px] font-mono text-emerald-400 uppercase font-black tracking-widest">{current.status}</span>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-[9px] font-black text-white/30 uppercase block mb-1">Strategic Focus</span>
                       <p className="text-[11px] font-medium text-white/80 leading-relaxed italic">{current.focus}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-[9px] font-black text-emerald-400/40 uppercase block mb-1">Governance Power</span>
                       <p className="text-[11px] font-medium text-white/80 leading-relaxed italic">{current.power}</p>
                    </div>
                    <div className="p-4 bg-emerald-400/5 rounded-2xl border border-emerald-400/10">
                       <span className="text-[9px] font-black text-emerald-400 uppercase block mb-1">Fee Distribution Layer</span>
                       <p className="text-[11px] font-black text-white uppercase">{current.revenue}</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="relative">
              <div className="p-8 bg-black/40 rounded-[3rem] border-2 border-white/5 h-full flex flex-col items-center justify-center text-center">
                 <div className="mb-8 relative group">
                    <div className="absolute inset-0 bg-emerald-400/20 blur-3xl rounded-full scale-150 animate-pulse" />
                    <Layers className="w-24 h-24 text-emerald-400 relative z-10 group-hover:rotate-45 transition-transform duration-1000" />
                 </div>
                 <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">THE GOLEM OF HOPE</h4>
                 <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em] mb-8 leading-relaxed max-w-xs">
                    "Richness buys the pipe. Hope is the gas."
                 </p>
                 <div className="flex gap-4">
                    <div className="px-6 py-2 bg-emerald-400/10 border border-emerald-400/30 rounded-xl">
                       <p className="text-[9px] font-black text-emerald-400 uppercase mb-1">Social Pressure</p>
                       <p className="text-lg font-black text-white">42.8% <span className="text-emerald-400 text-[10px]">▼ 3.1%</span></p>
                    </div>
                    <div className="px-6 py-2 bg-emerald-400/10 border border-emerald-400/30 rounded-xl">
                       <p className="text-[9px] font-black text-emerald-400 uppercase mb-1">$HOPE Treasury</p>
                       <p className="text-lg font-black text-white">12.4M</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const BloombergMarketAnalysis = () => {
  const metrics = [
    { label: "Global B2B AI Spend", val: "$15.4T", change: "+124%", trend: "up" },
    { label: "Agentic ROI (Mid-Tier)", val: "30.4%", change: "Industry Peak", trend: "up" },
    { label: "Retention-by-Silence", val: "99.8%", change: "Zero Interaction", trend: "up" },
    { label: "HaaS Subscription Yield", val: "Bs. 1.2B", change: "+42%", trend: "up" }
  ];

  const matrix = [
    { sector: "B2B (Industrial)", target: "CFOs & Ops", value: "Precision & Uptime", mantra: "Automated Integrity" },
    { sector: "B2C (Social)", target: "End Users/Artists", value: "Hope & Time", mantra: "Careless Happiness" }
  ];

  return (
    <div className="glass p-10 rounded-[3rem] border-4 border-neon-blue/20 relative overflow-hidden mb-24 bg-neon-blue/5">
       <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <TrendingUp className="w-64 h-64 text-neon-blue" />
       </div>

       <div className="relative z-10">
         <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
            <div>
               <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-tight">
                  MARKET_ANALYSIS <span className="text-neon-blue">v32.0_BLOOMBERG</span>
               </h2>
               <p className="text-gray-500 font-mono text-[10px] uppercase font-black tracking-[0.2em] mt-2">
                  Category King Status: The Trust Utility for the Agentic Economy
               </p>
            </div>
            <div className="px-6 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-xl flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
               <span className="text-[10px] font-black text-white uppercase tracking-widest">LIVE_FLOW_TAX: 0.5%</span>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {metrics.map((m, i) => (
              <div key={i} className="p-6 bg-black/40 rounded-3xl border border-white/5 relative group">
                 <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-2">{m.label}</p>
                 <div className="flex justify-between items-end">
                    <span className="text-2xl font-black text-white italic">{m.val}</span>
                    <span className="text-[10px] font-black text-emerald-400 font-mono">{m.change}</span>
                 </div>
              </div>
            ))}
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-neon-blue uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                 <BarChart3 className="w-4 h-4" />
                 EL_AI BUSINESS MATRIX
               </h4>
               <div className="space-y-4">
                  {matrix.map((row, i) => (
                    <div key={i} className="p-6 bg-black/60 rounded-[2rem] border-2 border-white/5 hover:border-neon-blue/30 transition-all">
                       <div className="flex justify-between items-start mb-4">
                          <span className="text-lg font-black text-white italic uppercase">{row.sector}</span>
                          <span className="text-[9px] font-mono text-neon-blue bg-neon-blue/10 px-3 py-1 rounded-full border border-neon-blue/20">{row.mantra}</span>
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <span className="text-[8px] font-black text-white/30 uppercase">Primary Customer</span>
                             <p className="text-[10px] font-bold text-white/80">{row.target}</p>
                          </div>
                          <div>
                             <span className="text-[8px] font-black text-white/30 uppercase">Core Value</span>
                             <p className="text-[10px] font-bold text-white/80">{row.value}</p>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="relative">
               <div className="p-8 bg-black/40 rounded-[3rem] border-2 border-white/5 h-full flex flex-col items-center justify-center text-center">
                  <div className="mb-8 relative group">
                     <div className="absolute inset-0 bg-neon-blue/20 blur-3xl rounded-full scale-150" />
                     <Package className="w-24 h-24 text-neon-blue relative z-10" />
                  </div>
                  <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">LOGIC_IS_PHYSICAL</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-8 leading-relaxed max-w-xs">
                     The Server-Sculpture Unit: 450kg of Concrete-Encased Brutalist Logic.
                  </p>
                  <div className="flex gap-4">
                     <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl">
                        <p className="text-[9px] font-black text-white/40 uppercase mb-1">Stationary Node</p>
                        <p className="text-[10px] font-black text-emerald-400 uppercase italic">Pipeline Integrity</p>
                     </div>
                     <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-center">
                        <div className="w-4 h-4 bg-neon-pink rounded-full mx-auto mb-1 animate-pulse" />
                        <p className="text-[10px] font-black text-white italic">Mobile Logic Key</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
       </div>
    </div>
  );
};

const B2AI_AgentTerminal = () => {
  const [logs, setLogs] = useState<string[]>([]);
  
  useEffect(() => {
    const events = [
      "BLACK_BOX: GateKeeper.v1 authenticating sensor Node SCZ-07...",
      "SILENT_PROCESS: Golem-K128 executing PressureShield logic...",
      "EQUITY_ENGINE: Calculating 60/40 dividend split behind firewall...",
      "HOPE_DAO: Distributing UBI to local_community_abapo...",
      "BLACK_BOX: Initializing invisible infrastructure for Corumbá...",
      "M2M: Settling Aramid-Liner invoice via private settlement layer...",
      "SILENT_PROCESS: Scarcity-Hedge burn initiated (25k $HOPE)...",
      "SOCIAL_SENSE: Social Pressure at 42.1% (Controlled)...",
      "BLACK_BOX: Protocol integrity at 99.9% (Brutalist Lock active)..."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      setLogs(prev => [events[i % events.length], ...prev].slice(0, 10));
      i++;
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass p-8 rounded-[2rem] border-2 border-white/5 bg-black/40 overflow-hidden relative">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
          <Terminal className="w-3 h-3 text-neon-blue" />
          GOLEM_B2AI_ECONOMY_STREAM
        </h4>
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Live_Agent_Sync</span>
        </div>
      </div>
      <div className="space-y-3 font-mono">
        {logs.map((log, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -10 }} 
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-4 items-center"
          >
            <span className="text-[8px] text-white/20 whitespace-nowrap">[{new Date().toLocaleTimeString()}]</span>
            <p className={cn(
              "text-[10px] font-medium leading-none",
              log.includes('B2B') ? 'text-neon-wine' : log.includes('B2AI') ? 'text-neon-blue' : 'text-neon-pink'
            )}>
              {log}
            </p>
          </motion.div>
        ))}
        {logs.length === 0 && <p className="text-[10px] text-white/20 italic">Initializing Golem agent hive...</p>}
      </div>
    </div>
  );
};

const GolemSDKDashboard = () => {
  const modules = [
    { name: 'GateKeeper.v1', desc: 'Secure authentication for Golems in SCZ-COR. Category King Trust.', icon: <Lock className="w-5 h-5 text-neon-blue" /> },
    { name: 'Flow-Logic (B2B)', desc: '0.5% Flow Tax engine. Automated Integrity procurement.', icon: <Package className="w-5 h-5 text-neon-blue" /> },
    { name: 'Equity-Engine (B2C)', desc: 'Happiness_as_a_Service. Peace of Mind subscription layer.', icon: <Zap className="w-5 h-5 text-neon-pink" /> },
    { name: 'Monolith.v1', desc: 'Server-Sculpture node. Silent, concrete-encased trust utility.', icon: <Cpu className="w-5 h-5 text-emerald-400" /> }
  ];

  return (
    <div className="glass p-10 rounded-[3rem] border-4 border-white/5 relative overflow-hidden mb-24 bg-black/40">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
         <Box className="w-64 h-64 text-emerald-400" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
           <div>
              <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-tight">
                 CATEGORY_KING <span className="text-emerald-400">SDK_v32</span>
              </h2>
              <p className="text-gray-500 font-mono text-[10px] uppercase font-black tracking-[0.2em] mt-2">
                 The Universal Commerce Protocol for Emerging & Global Markets
              </p>
           </div>
           <div className="px-6 py-2 bg-emerald-400/10 border border-emerald-400/30 rounded-xl">
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">Market_Status</span>
              <p className="text-xl font-black text-white italic">TRUST_UTILITY</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {modules.map((m, i) => (
             <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/10 hover:border-emerald-400/50 transition-all group">
                <div className="mb-4 group-hover:scale-110 transition-transform">{m.icon}</div>
                <h4 className="text-xs font-black text-white uppercase mb-2 tracking-widest">{m.name}</h4>
                <p className="text-[10px] text-gray-400 font-bold italic leading-relaxed">{m.desc}</p>
             </div>
           ))}
        </div>

        <div className="mt-10 p-6 bg-black/60 rounded-2xl border border-white/5 relative overflow-hidden">
           <div className="absolute inset-0 bg-emerald-400/5 opacity-20 pointer-events-none" />
           <div className="flex items-center gap-4 mb-4">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">AGENTIC_ECONOMY_LOGS</span>
           </div>
           <div className="space-y-2 font-mono text-[10px]">
              <div className="flex gap-4"><span className="text-emerald-400 text-opacity-50">[12:54:01]</span> <span className="text-white/60">Flow-Tax: 0.5% levied on Aramid transaction (Node SCZ-07).</span></div>
              <div className="flex gap-4"><span className="text-emerald-400 text-opacity-50">[12:54:04]</span> <span className="text-white/60">HaaS: Minting "Peace of Mind" tokens for investor tier 0x66...</span></div>
              <div className="flex gap-4"><span className="text-emerald-400 text-opacity-50">[12:54:08]</span> <span className="text-neon-pink">Bloomberg_Feed: El AI identified as Category King in Industrial Arbitrage.</span></div>
           </div>
        </div>
      </div>
    </div>
  );
};

const HeavyIndustrialSuite = () => {
   const assets = [
      { id: 'GASBOL-07', type: 'Gas Pipeline (SCZ-COR)', status: 'HDPE Lining Active', metric: '1440 psi', alert: false },
      { id: 'HOPE-SENSE', type: 'Social Pressure Sensor', status: 'Dignified Hope', metric: '42.8%', alert: false },
      { id: 'VESSEL-09', type: 'Lining Vessel', status: 'Coating Check', metric: '0.8mm wear', alert: true },
      { id: 'MOTOR-M4', type: 'Sync Motor', status: 'Thermal Optimal', metric: '65°C', alert: false },
      { id: 'BRIDGE-DC', type: 'Double Cycle Bridge', status: 'Load Balanced', metric: '98% Cap', alert: false },
   ];

   return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
         {assets.map((asset) => (
            <div key={asset.id} className="p-6 glass-dark rounded-3xl border border-white/5 relative overflow-hidden group">
               <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                     <Settings className={cn("w-5 h-5", asset.alert ? "text-neon-wine animate-spin-slow" : "text-neon-blue")} />
                     <span className={cn(
                        "text-[8px] font-black px-2 py-0.5 rounded border",
                        asset.alert ? "bg-neon-wine/20 border-neon-wine text-neon-wine" : "bg-neon-blue/20 border-neon-blue text-neon-blue"
                     )}>
                        {asset.id}
                     </span>
                  </div>
                  <h3 className="text-xs font-black text-white/40 uppercase tracking-widest mb-1">{asset.type}</h3>
                  <p className="text-sm font-black text-white italic mb-4 uppercase">{asset.status}</p>
                  <div className="flex items-end justify-between">
                     <span className="text-2xl font-black text-white italic">{asset.metric}</span>
                     <TrendingUp className="w-4 h-4 text-white/20" />
                  </div>
               </div>
               <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>
         ))}
      </div>
   );
};

export default function App() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [neonMode, setNeonMode] = useState(false);
  const [showAllModels, setShowAllModels] = useState(false);
  const [models, setModels] = useState<AIModel2026[]>([]);
  const [deals, setDeals] = useState<TransactionalDeal[]>([]);
  const [score, setScore] = useState(1240);
  const [dealsWonCount, setDealsWonCount] = useState(8);
  const [activeRisk, setActiveRisk] = useState<RiskFactor | null>(null);
  const [randomScenario, setRandomScenario] = useState<RandomScenario | null>(null);
  const [proposals, setProposals] = useState<NegotiationProposal[]>([]);
  const [pipelineFilter, setPipelineFilter] = useState<'all' | 'B2B' | 'B2AI' | 'B2C'>('all');
  const [activeToolSuite, setActiveToolSuite] = useState<'modeling' | 'b2b'>('modeling');
  const [activeModelCat, setActiveModelCat] = useState<string>('All');
  const [investorMindset, setInvestorMindset] = useState<'neutral' | 'sad' | 'happy' | 'euphoric'>('neutral');
  const [brokerageLeads, setBrokerageLeads] = useState<BrokerageLead[]>([]);
  const [isSourcing, setIsSourcing] = useState(false);
  const [analyzingObra, setAnalyzingObra] = useState(false);
  const [focusedSector, setFocusedSector] = useState<'contech' | 'proptech' | 'fintech' | 'harmonic' | 'engi'>('harmonic');
  const [hasUploadedPhoto, setHasUploadedPhoto] = useState(false);
  const [obraResults, setObraResults] = useState<{ 
    defects: number, 
    risk: number,
    overrun: number,
    valuationImpact: number,
    defaultProb: number,
    detections: { cls: string, conf: number }[],
    correlatedElement: string,
    bimStatus: 'synced' | 'offset' | 'critical',
    solutions: string[]
  } | null>(null);
  const [chatMessages, setChatMessages] = useState<{role: 'assistant' | 'user', content: string}[]>([
    { role: 'assistant', content: 'Hola Alejandro 👋 Soy Golem IA, tu asistente estructural impulsado por YOLOv8 + LLM Multimodal. Sube una foto de obra para activar el análisis experto (Protocolo Golem v20.0).' }
  ]);
  const [stopLossData, setStopLossData] = useState({
    isBlocked: false,
    historicalBlocked: false,
    currentOffer: 8500000,
    checkResult: null as { type: 'alert' | 'warning' | 'success', msg: string, detail: string } | null
  });
  const [proposalForm, setProposalForm] = useState({
    type: 'B2B' as const,
    title: '',
    amount: '',
    language: 'Español',
    description: ''
  });

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setDeals(d.initialDeals.map((dl: any) => ({ ...dl, status: 'pending' })));
        setProposals(d.pipelineDeals || []);
        setBrokerageLeads(d.brokerageAutomation?.sourcedLeads || []);
        if (d.aiModels100) setModels(d.aiModels100);
        setLoading(false);
        
        // Behavioral Mindset Randomizer
        const mindsetInterval = setInterval(() => {
          const mindsets: ('neutral' | 'sad' | 'happy' | 'euphoric')[] = ['neutral', 'neutral', 'sad', 'happy', 'euphoric', 'neutral'];
          setInvestorMindset(mindsets[Math.floor(Math.random() * mindsets.length)]);
        }, 15000);
        
        // Setup crisis timer
        const interval = setInterval(() => {
          if (Math.random() > 0.7) {
            const randomRisk = d.riskFactors[Math.floor(Math.random() * d.riskFactors.length)];
            setActiveRisk(randomRisk);
            // Auto hide after 10s if not mitigated
            setTimeout(() => setActiveRisk(null), 10000);
          }
        }, 8000);
        
        return () => {
          clearInterval(interval);
          clearInterval(mindsetInterval);
        };
      })
      .catch(err => {
        console.error("Failed to load dashboard data", err);
        setLoading(false);
      });
  }, []);

  const randomizeBackToBack = () => {
    if (!data) return;
    const { banks, goods, incoterms, languages } = data.randomPools;
    const getRandom = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];
    
    const masterBank = getRandom(banks);
    const backBank = getRandom(banks);
    const baseAmount = [450000, 890000, 1250000, 2100000, 675000, 3450000, 980000][Math.floor(Math.random() * 7)];
    const margin = Math.floor(Math.random() * 18) + 7;
    const backAmount = Math.floor(baseAmount * (1 - margin/100));
    
    const scenario: RandomScenario = {
      id: Math.floor(Math.random() * 99999).toString().padStart(5, '0'),
      masterBank,
      backBank,
      baseAmount,
      backAmount,
      margin,
      good: getRandom(goods),
      lang: getRandom(languages),
      incoterm: getRandom(incoterms),
      days: Math.floor(Math.random() * 90) + 30
    };
    
    setRandomScenario(scenario);
    
    // Scroll to section
    setTimeout(() => {
      document.getElementById('random-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const closeRandomDeal = () => {
    if (randomScenario && !randomScenario.closed && !activeRisk) {
      setScore(s => s + (randomScenario.baseAmount / 200)); // Special bonus
      setDealsWonCount(c => c + 1);
      setRandomScenario({ ...randomScenario, closed: true });
      
      // Global neon flash
      const originalMode = neonMode;
      setNeonMode(true);
      setTimeout(() => setNeonMode(originalMode), 500);
    }
  };

  const sourceBrokerageDeals = () => {
    setIsSourcing(true);
    setTimeout(() => {
      const newLead: BrokerageLead = {
        id: `BR_${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
        source: `Signal_${Math.floor(Math.random() * 999)}`,
        value: Math.floor(Math.random() * 5000000) + 1000000,
        risk: Math.floor(Math.random() * 60) + 5,
        type: ['Engineering', 'Piping', 'Motors', 'Structural', 'Bridges'][Math.floor(Math.random() * 5)]
      };
      setBrokerageLeads(prev => [newLead, ...prev.slice(0, 4)]);
      setIsSourcing(false);
    }, 2000);
  };

  const assessBrokerageRisk = (id: string) => {
    setBrokerageLeads(prev => prev.map(l => l.id === id ? { ...l, assessed: true } : l));
  };

  const executeBrokerage = (id: string) => {
    const lead = brokerageLeads.find(l => l.id === id);
    if (lead) {
      setScore(s => s + (lead.value / 1000));
      setDealsWonCount(c => c + 1);
      setBrokerageLeads(prev => prev.filter(l => l.id !== id));
      
      const flashOrig = neonMode;
      setNeonMode(true);
      setTimeout(() => setNeonMode(flashOrig), 500);
    }
  };

  const runObraAnalysis = async (focus: 'contech' | 'proptech' | 'fintech' | 'harmonic' | 'engi' = 'harmonic') => {
    setAnalyzingObra(true);
    setObraResults(null);
    setFocusedSector(focus);
    
    // Simulate Fine-tuned YOLOv8 v11 (Concrete Crack Specialist)
    const budget = 450000;
    const actualCost = 520000;
    const delayDays = 12;
    const materialRisk = 0.65;
    const defectsCount = Math.floor(Math.random() * 5) + 1;
    const detections = Array.from({ length: defectsCount }).map(() => ({
       cls: ['Structural Crack (NB-1225001)', 'Diagonal Shear (Major)', 'Abapó-Specific Settlement', 'Piping-Liner Micro-fissure', 'Exposed Rebar (Critical)'][Math.floor(Math.random() * 5)],
       conf: Math.floor(Math.random() * 5) + 94 // v11-FineTuned: 94-99% accuracy
    }));

    const overrun = ((actualCost / budget) - 1) * 100;
    const riskVal = Math.min(98, Math.max(10, Math.floor(
      (defectsCount * 22) + // v11: Higher sensitivity to specific defects
      (overrun * 0.75) + 
      (delayDays * 1.1) + 
      (materialRisk * 35)
    )));

    const industrialElements = ['GasBol Segment 07 (Abapó-Kaa-Iya)', 'Corumbá Inflow Node', 'SOCIAL_PRESSURE_VALVE_01', 'HOPE_DAO_MINING_RIG', 'GOLEM_SDK_NODE_01', 'MZI Photonic Logic Chip v2'];
    const elements = focus === 'engi' ? industrialElements : ['Column C-12 (North)', 'Beam B-04 (Level 2)', 'Slab S-09 (South)', 'Retention Wall RW-01'];
    const correlatedElement = elements[Math.floor(Math.random() * elements.length)];

    let llmSolution = "";
    
    try {
      const yoloSummary = detections.map(d => `${d.cls} (${d.conf}%)`).join(", ");
      
      let focusPrompt = "Realiza un **ANÁLISIS ARMÓNICO** e integrado que una ConTech, PropTech y FinTech en un solo diagnóstico coherente";
      if (focus === 'contech') focusPrompt = "Realiza un **ANÁLISIS DE CONTECH V11** profundo priorizando la patología estructural y normativa NB-1225001 (Grietas de Concreto)";
      if (focus === 'proptech') focusPrompt = "Realiza un **ANÁLISIS DE PROPTECH** profundo priorizando el valor inmobiliario y la tasación de mercado";
      if (focus === 'fintech') focusPrompt = "Realiza un **ANÁLISIS DE FINTECH** profundo priorizando el scoring de riesgo bancario y flujos de capital";
      if (focus === 'engi') focusPrompt = "Realiza un **ANÁLISIS DE INGENIERÍA INDUSTRIAL** profundo priorizando piping, lining vessels, motores y puentes de doble ciclo mediante Golem SDK v1.0";

      const prompt = `Eres un ingeniero industrial y consultor integral senior con 25 años de experiencia en infraestructura pesada y mantenimiento predictivo para Arquitectura Golem (La Paz, Bolivia).
${focusPrompt} para este activo industrial/obra:
- Proyecto: "Golem Destroyer v32 (The Category King)"
- Detecciones YOLOv8 (v11-FineTuned for Concrete Cracks): ${yoloSummary}
- Activo Crítico: ${correlatedElement}
- Elementos Específicos: El AI SDK v32.0, Bloomberg Analytics, Flow Tax (0.5%), HaaS API, Server-Sculpture Units.
- Datos Económicos: Presupuesto Bs. ${budget}, Costo Real Bs. ${actualCost}, Retraso ${delayDays} días.

Genera un reporte técnico brutalistas, honesto y fluido en UN SOLO BLOQUE que integre los cuatro sectores pero centrando el 70% del detalle en el sector prioritario solicitado.
1. Agentic B2B Commerce: Auditoría de la cadena de suministro integrada vía El AI. Ejecución del Flow Tax del 0.5% para mantenimiento de Aramid Liners.
2. ConTech (Physical Logic): Inspección de grietas v11. Evaluación de estabilidad para los Server-Sculpture nodes (450kg concrete).
3. Empathy Economy & B2C: El modelo Happiness-as-a-Service (HaaS) operando bajo "Retention-by-Silence".
4. Golem Marketplace: Arbitraje global de commodities y fraccionalización de capital artístico (Exhibición 2026) mediante el Black Box.
5. FinTech (Bloomberg Metric): Análisis de Agentic ROI y reducción de fricción operativa en el corredor SCZ-COR.

Responde con recomendaciones concretas y costos aproximados en Bolivia. Evita separar por secciones rígidas; que el análisis fluya integralmente.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { temperature: 0.7 }
      });
      llmSolution = response.text || "Structural failure in analysis pipeline.";
    } catch (error) {
       console.error("Gemini Error:", error);
       llmSolution = `**Análisis Crítico (Normativa NB-1225001)**.\n\n**1. ConTech**: Grieta detectada en ${correlatedElement} que compromete la integridad según la Norma Boliviana. Riesgo sísmico elevado para La Paz. \n**2. PropTech**: Devaluación inmediata del 15% en tasación. \n**3. FinTech**: Suspensión inmediata de desembolsos hasta peritaje externo.`;
    }

    const solutions = [
      "1. Refuerzo estructural urgente con fibra de carbono o láminas de acero (Bolivia Standard).",
      "2. Inyección de resina epóxica o poliuretano para sellar grietas activas.",
      "3. Reparación con mortero polimérico de alta resistencia.",
      "4. Evaluación manual por ingeniero estructural (NBC sismo-resistencia)."
    ];

    const res = {
      defects: defectsCount,
      risk: riskVal,
      overrun: overrun,
      valuationImpact: (Math.random() * 10 + 12),
      defaultProb: Math.min(95, riskVal + 10),
      correlatedElement,
      bimStatus: (riskVal > 60 ? 'critical' : 'synced') as any,
      solutions: solutions.slice(0, defectsCount > 2 ? 4 : 2),
      detections
    };
    
    setObraResults(res);
    setAnalyzingObra(false);
    setHasUploadedPhoto(true);

    // Update Chat with LLM Response
    const focusLabel = focus === 'harmonic' ? 'unificado' : focus;
    setChatMessages(prev => [
      ...prev,
      { role: 'user', content: `Analiza la estructura en ${correlatedElement} con enfoque prioritario en ${focusLabel}.` },
      { role: 'assistant', content: llmSolution }
    ]);
    
    // Global neon flash
    const flashOrig = neonMode;
    setNeonMode(true);
    setTimeout(() => setNeonMode(flashOrig), 500);
  };

  const exportPDFReport = () => {
    if (!obraResults) return;
    
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();
    
    // Header
    doc.setFillColor(10, 10, 15);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(0, 245, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text("GOLEM IA - NEURAL ANALYZER REPORT", 10, 25);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(`VERSION: 21.0 | DATE: ${timestamp}`, 10, 35);
    
    // Summary
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text("EXECUTIVE SUMMARY - GOLEM BOT CORE", 10, 55);
    doc.setFontSize(10);
    doc.text([
      "Unified report combining structural engineering vision with project finance scoring.",
      "Tri-sector analysis: ConTech, PropTech, and FinTech integration for project risk mitigation."
    ], 10, 65);
    
    // ConTech Table
    doc.setFontSize(14);
    doc.setTextColor(139, 30, 98);
    doc.text("CONTECH ANALYSIS: STRUCTURAL DEFECTS", 10, 85);
    
    autoTable(doc, {
      startY: 90,
      head: [['ID', 'DEFECT TYPE', 'CONFIDENCE SCORE']],
      body: obraResults.detections.map((d, i) => [i + 1, d.cls.toUpperCase(), `${d.conf}%`]),
      headStyles: { fillColor: [0, 245, 255], textColor: [0, 0, 0] },
    });
    
    // FinTech Table
    const finalY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(14);
    doc.setTextColor(0, 245, 255);
    doc.text("FINTECH ANALYSIS: RISK & FINANCIALS", 10, finalY);
    
    autoTable(doc, {
      startY: finalY + 5,
      head: [['METRIC', 'VALUE', 'STATUS']],
      body: [
        ['Overall Risk Score', `${obraResults.risk}%`, obraResults.risk > 60 ? 'CRITICAL' : 'STABLE'],
        ['Projected Cost Overrun', `+${obraResults.overrun.toFixed(1)}%`, 'WARNING'],
        ['Valuation Impact', `-${obraResults.valuationImpact.toFixed(1)}%`, 'ADJUSTED'],
        ['Probability of Default', `${obraResults.defaultProb.toFixed(1)}%`, obraResults.risk > 60 ? 'HIGH' : 'LOW']
      ],
      headStyles: { fillColor: [139, 30, 98], textColor: [255, 255, 255] },
    });
    
    // Recommendations
    const finalY2 = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("STRATEGIC MITIGATION RECOMMENDATIONS", 10, finalY2);
    
    const recommendations = obraResults.risk > 60 
      ? [
          "- Halt Won Business status until structural remediation is verified.",
          "- Implement structural reinforcement on detected spalling/cracks.",
          "- Hedge financial exposure due to high cost overrun probability."
        ]
      : [
          "- Continue monitoring structural integrity during load testing.",
          "- Maintain current funding schedule as risk remains below 60%.",
          "- Minor adjustments needed for La Paz market valuation volatility."
        ];
        
    doc.setFontSize(10);
    doc.text(recommendations, 10, finalY2 + 10);
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("ALEJANDRO DESTROYER v17.0 | Architecture Golem + AI Engineering UNICEN Protocol", 10, 285);
    
    doc.save(`GOLEM_REPORT_${new Date().getTime()}.pdf`);
  };

  const submitProposal = () => {
    if (!proposalForm.title || !proposalForm.amount) return;
    
    const newProposal: NegotiationProposal = {
      id: Date.now(),
      type: proposalForm.type,
      title: proposalForm.title,
      amount: parseFloat(proposalForm.amount),
      language: proposalForm.language,
      status: 'negotiating',
      description: proposalForm.description,
      prob: Math.floor(Math.random() * 40) + 10,
      revenue: 0,
      closeDate: 'Pending'
    };
    
    setProposals([newProposal, ...proposals]);
    setProposalForm({
      type: 'B2B',
      title: '',
      amount: '',
      language: 'Español',
      description: ''
    });

    // Alert or feedback
    const flashOriginal = neonMode;
    setNeonMode(true);
    setTimeout(() => setNeonMode(flashOriginal), 300);
  };

  const closeProposal = (id: number) => {
    if (activeRisk) return;
    
    // Check if proposal amount exceeds $8M threshold - internal stoploss check
    const p = proposals.find(prop => prop.id === id);
    if (p && p.amount > 8000000) {
      setStopLossData(prev => ({
        ...prev,
        currentOffer: p.amount,
        checkResult: {
          type: 'warning',
          msg: "THRESHOLD_VIOLATION ($8M+)",
          detail: `Transaction for "${p.title}" requires Super-Admin override due to high capital exposure.`
        }
      }));
      document.getElementById('stoploss-anchor')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    
    setProposals(prev => prev.map(p => {
      if (p.id === id && p.status === 'negotiating') {
        const rev = p.amount;
        setScore(s => s + (rev / 100));
        setDealsWonCount(c => c + 1);
        return { ...p, status: 'won', revenue: rev, prob: 100 };
      }
      return p;
    }));
    
    const flashOriginal = neonMode;
    setNeonMode(true);
    setTimeout(() => setNeonMode(flashOriginal), 500);
  };

  const mitigateRisk = () => {
    if (activeRisk) {
      const isIndigenousBlock = activeRisk.id === 'aimara_block' || activeRisk.id === 'guarani_block' || activeRisk.group === 'ANDES' || activeRisk.group === 'ORIENTE';
      
      // Mitigation cost: 50 normally, but maybe 25 if we just call it "indigenous support"
      setScore(s => Math.max(0, s - 50)); 
      setActiveRisk(null);
    }
  };

  const runStopLossCheck = () => {
    let type: 'alert' | 'warning' | 'success' = 'success';
    let msg = "NEGOCIACIÓN LIBRE";
    let detail = "No se detectan bloqueos críticos ni umbrales excedidos.";

    if (stopLossData.isBlocked || stopLossData.historicalBlocked) {
      type = 'alert';
      msg = "🚨 STOP_LOSS_ACTIVATED";
      detail = `Protocolo de emergencia ejecutado. Motivo: ${stopLossData.isBlocked ? 'BLOQUEO_ACTUAL' : ''} ${stopLossData.historicalBlocked ? 'BLOQUEO_HISTÓRICO' : ''}. Acción: Cierre de pipeline inmediato.`;
    } else if (stopLossData.currentOffer > 8000000) {
      type = 'warning';
      msg = "⚠️ ALARMA_ALTA_UMBRAL_$8M";
      detail = `Monto detectado: $${stopLossData.currentOffer.toLocaleString()} USD. Acción: Requiere aprobación del Directorio + Auditoría de Riesgo Indígena.`;
    }

    setStopLossData(prev => ({ ...prev, checkResult: { type, msg, detail } }));
  };

  const handleWinDeal = (id: number) => {
    if (activeRisk) return; // Prevent winning when crisis active

    setDeals(prev => prev.map(d => {
      if (d.id === id) {
        setScore(s => s + (d.value / 100)); // Scaled score
        setDealsWonCount(c => c + 1);
        return { ...d, status: 'won' };
      }
      return d;
    }));
    
    // Global neon flash
    const originalMode = neonMode;
    setNeonMode(true);
    setTimeout(() => setNeonMode(originalMode), 500);
  };

  const resetGame = () => {
    if (data) {
      // Add some specifically indigenous deals for the game
      const indigenousDeals = [
        { id: 101, title: "Back-to-Back LC $650K (Aimara Support)", type: "B2B", value: 650000, status: 'pending' },
        { id: 102, title: "Trade Finance $980K (Quechua Support)", type: "B2B", value: 980000, status: 'pending' },
        { id: 103, title: "SBLC Cross-Border $1.2M (Guaraní Support)", type: "B2AI", value: 1200000, status: 'pending' },
      ];
      setDeals([...data.initialDeals.map(d => ({ ...d, status: 'pending' })), ...indigenousDeals as any]);
      setScore(1240);
      setDealsWonCount(8);
      setActiveRisk(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cyber-black">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full shadow-[0_0_20px_rgba(0,245,255,0.5)]"
        />
      </div>
    );
  }

  if (!data) return <div className="text-neon-pink p-10 font-mono">CONNECTION_ERROR: NO_CORE_DATA</div>;

  return (
    <div className={cn(
      "min-h-screen p-8 transition-all duration-1000 overflow-x-hidden max-w-[1500px] mx-auto selection:bg-neon-pink selection:text-white",
      neonMode && "brightness-150 saturate-[2.5] hue-rotate-[15deg]",
      activeRisk && "bg-red-900/10 saturate-200",
      investorMindset === 'euphoric' ? "hue-rotate-[10deg] saturate-[1.2]" : 
      investorMindset === 'sad' ? "hue-rotate-[-10deg] saturate-[0.8] contrast-[1.1]" : ""
    )}>
      <DynamicAIBackground mindset={investorMindset} />
      {/* Risk Overlay */}
      <AnimatePresence>
        {activeRisk && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm"
          >
            <div className="bg-red-600 border-4 border-white text-white p-4 rounded-xl shadow-[0_0_50px_rgba(220,38,38,0.8)] animate-pulse">
               <div className="flex items-center gap-3 mb-2">
                 <AlertCircle className="w-8 h-8 fill-current" />
                 <h3 className="text-xl font-black italic uppercase tracking-tighter">SYSTEM_THREAT_DETECTED</h3>
               </div>
               <p className="text-xs font-black mb-4 border-b border-white/30 pb-2">RISK: {activeRisk.title}</p>
               <p className="text-xs font-mono font-bold leading-tight mb-4 opacity-90 italic">Afectando a: {activeRisk.group}. Impacto detectado: {activeRisk.impact}. Los cierres de transacciones están bloqueados.</p>
               <button 
                onClick={mitigateRisk}
                className="w-full bg-white text-red-600 font-black py-2 rounded text-sm hover:bg-black hover:text-white transition-colors uppercase"
               >
                 NEUTRALIZE_RISK (-50 pts)
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Header */}
      <header className="mb-10 border-b-2 border-neon-wine pb-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center md:text-left"
        >
          <span className="font-mono text-neon-pink text-[14px] tracking-[4px] font-bold">PIPELINE_DESTROYER_V4.0_ULTRA</span>
          <h1 className="text-4xl lg:text-7xl font-black tracking-[-3px] uppercase bg-gradient-to-r from-neon-blue via-neon-pink to-neon-wine bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,245,255,0.4)] glitch-text">
            ALEJANDRO DESTROYER
          </h1>
          <p className="text-neon-blue text-[13px] mt-2 font-black tracking-widest uppercase opacity-90">
            BANKING AI MODELING + B2B/B2AI NEGOTIATION MAPPING • BACK-TO-BACK PAPERS
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => setNeonMode(!neonMode)}
            className="flex items-center gap-2 px-6 py-3 border-2 border-neon-blue text-xs font-black hover:bg-neon-blue hover:text-black transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(0,245,255,0.5)] bg-transparent"
          >
            <Zap className={cn("w-4 h-4", neonMode && "fill-current")} />
            {neonMode ? "STRESS_MODE_ON" : "FULL_NEON_MODE"}
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('negotiation-anchor');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-neon-wine text-neon-wine text-xs font-black hover:bg-neon-wine hover:text-white transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(139,30,98,0.5)] bg-transparent"
          >
            <Handshake className="w-4 h-4" />
            NEGOTIATION
          </button>
          <button 
            onClick={randomizeBackToBack}
            className="flex items-center gap-2 px-6 py-3 border-2 border-neon-pink text-neon-pink text-xs font-black hover:bg-neon-pink hover:text-white transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(255,0,170,0.5)] bg-transparent"
          >
            <Zap className="w-4 h-4 fill-current" />
            RANDOM_B2B_GENERATOR
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('stoploss-anchor');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-neon-red text-neon-red text-xs font-black hover:bg-neon-red hover:text-white transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(255,51,102,0.5)] bg-transparent"
          >
            <ShieldAlert className="w-4 h-4" />
            STOP_LOSS_PROCESSOR
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('indigenous-anchor');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-neon-blue text-neon-blue text-xs font-black hover:bg-neon-blue hover:text-black transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(0,245,255,0.5)] bg-transparent"
          >
            <Users className="w-4 h-4" />
            UNBLOCK_INDIGENOUS
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('brokerage-anchor');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-white text-white text-xs font-black hover:bg-white hover:text-black transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(255,255,255,0.3)] bg-transparent"
          >
            <Cpu className="w-4 h-4" />
            BROKERAGE_HUB
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('close-won-anchor');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-emerald-400 text-emerald-400 text-xs font-black hover:bg-emerald-400 hover:text-black transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(52,211,153,0.5)] bg-transparent"
          >
            <Target className="w-4 h-4" />
            CLOSE_WON_GAME
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('proposal-anchor');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-emerald-400 text-emerald-400 text-xs font-black hover:bg-emerald-400 hover:text-black transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(52,211,153,0.5)] bg-transparent"
          >
            <Layers className="w-4 h-4" />
            INPUT_PROPOSAL
          </button>
          <button 
            onClick={() => {
              setShowAllModels(!showAllModels);
              if (!showAllModels) {
                setTimeout(() => {
                  document.getElementById('models-anchor')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="flex items-center gap-2 px-6 py-3 border-2 border-neon-pink text-neon-pink text-xs font-black hover:bg-neon-pink hover:text-white transition-all rounded-sm uppercase shadow-[0_0_15px_rgba(255,0,170,0.5)] bg-transparent"
          >
            <BarChart3 className="w-4 h-4" />
            DATABASE_100
          </button>
        </div>

        {/* Big Counter 300 Integration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-12 text-center"
        >
          <div className="relative inline-block">
             <div className="text-[12rem] font-black leading-none italic tracking-tighter bg-gradient-to-b from-white to-transparent bg-clip-text text-transparent opacity-10 select-none absolute inset-0 -top-8">300</div>
             <div className="relative">
                <span className="text-8xl md:text-9xl font-black italic tracking-tighter bg-gradient-to-r from-neon-blue via-white to-neon-pink bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,0,170,0.5)]">300</span>
                <p className="font-mono text-[10px] font-black tracking-[0.6em] text-neon-pink uppercase mt-[-10px]">Chat Business Goal Met</p>
             </div>
          </div>
        </motion.div>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {data.kpis.map((kpi, i) => (
          <StatCard key={kpi.id} kpi={kpi} index={i} />
        ))}
      </div>

      {/* AI BANKING MODELING & MAPPING */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass neon-border-wine p-8 mb-12 relative overflow-hidden"
      >
        <h2 className="text-3xl font-black text-center text-neon-pink uppercase mb-8 tracking-widest">AI BANKING MODELING & MAPPING</h2>
        
        <div className="flex overflow-x-auto pb-8 gap-10 items-center scrollbar-hide">
          {data.bankingNodes.map((node, i) => (
            <BankingNodeItem key={i} node={node} index={i} />
          ))}
        </div>

        <div className="h-[100px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.chartData}>
              <Area type="monotone" dataKey="aiAdoption" stroke="#00f5ff" strokeWidth={5} fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      {/* NEW v4.0: BANK-TO-BANK NEGOTIATION MODELING */}
      <motion.section 
        id="negotiation-anchor"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass border-2 border-neon-wine p-8 mb-12"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">BANK-TO-BANK NEGOTIATION MODELING</h2>
          <p className="text-neon-pink font-mono text-sm font-bold uppercase tracking-widest">BACK-TO-BACK PAPERS • TRADE FINANCE • AI CHAT ORCHESTRATION</p>
          <p className="text-gray-400 text-xs mt-4 max-w-2xl mx-auto">Automated negotiation model between banks using B2B/B2AI Fintech Chat. Back-to-Back Papers (LC, Guarantees, SBLC) generated and negotiated in real-time.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-12 mb-12 py-8 bg-black/40 rounded-3xl border border-white/5">
          <div className="flex flex-col items-center gap-4">
             <div className="w-16 h-16 rounded-2xl bg-neon-blue/20 border-2 border-neon-blue flex items-center justify-center text-neon-blue shadow-[0_0_20px_rgba(0,245,255,0.3)]">
                <ShieldCheck className="w-8 h-8" />
             </div>
             <span className="text-[10px] font-black uppercase text-neon-blue">Bank A: Issue Primary</span>
          </div>
          <div className="flex items-center text-neon-pink animate-pulse">
            <TrendingUp className="rotate-90 w-10 h-10" />
          </div>
          <div className="flex flex-col items-center gap-4">
             <div className="w-20 h-20 rounded-full bg-neon-pink/20 border-4 border-neon-pink flex items-center justify-center text-neon-pink shadow-[0_0_30px_rgba(255,0,170,0.3)] relative">
                <Zap className="w-10 h-10" />
                <div className="absolute -bottom-2 -right-2 bg-neon-blue text-black text-[8px] font-black px-2 py-1 rounded">B2AI_ENGINE</div>
             </div>
             <span className="text-[10px] font-black uppercase text-neon-pink">AI Negotiation Agent</span>
          </div>
          <div className="flex items-center text-neon-wine animate-pulse">
            <TrendingUp className="rotate-90 w-10 h-10" />
          </div>
          <div className="flex flex-col items-center gap-4">
             <div className="w-16 h-16 rounded-2xl bg-neon-wine/20 border-2 border-neon-wine flex items-center justify-center text-neon-wine shadow-[0_0_20px_rgba(139,30,98,0.3)]">
                <Handshake className="w-8 h-8" />
             </div>
             <span className="text-[10px] font-black uppercase text-neon-wine">Bank B: Review & Counter</span>
          </div>
          <div className="flex items-center text-neon-blue">
             <span className="text-2xl font-black">→</span>
          </div>
          <div className="flex flex-col items-center gap-4">
             <div className="w-16 h-16 rounded-2xl bg-white/10 border-2 border-white flex items-center justify-center text-white shadow-[0_0_20px_white/20]">
                <FileText className="w-8 h-8" />
             </div>
             <span className="text-[10px] font-black uppercase text-white">Back-to-Back Paper</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {data.negotiationSteps.map((step, i) => (
            <NegotiationStepCard key={i} step={step} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="glass p-6 rounded-2xl border border-neon-pink/20">
             <h3 className="text-lg font-black text-neon-pink mb-6 uppercase italic">Negotiation Performance</h3>
             <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.negotiationPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" tick={{ fill: '#888', fontSize: 10, fontWeight: 900 }} axisLine={false} tickLine={false} />
                    <YAxis stroke="#666" tick={{ fill: '#888', fontSize: 10, fontWeight: 900 }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#ff00aa', borderRadius: '4px' }} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
                    <Bar name="Negotiation Time (Hours)" dataKey="time" fill="#8b1e62" radius={[4, 4, 0, 0]} />
                    <Bar name="Success Rate (%)" dataKey="success" fill="#00f5ff" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
          <div className="glass p-8 rounded-2xl border border-neon-blue/20 flex flex-col justify-center">
             <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                   <span className="text-gray-400 text-xs font-bold uppercase">Time Reduction</span>
                   <span className="text-neon-blue text-2xl font-black tracking-tighter">99.7%</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                   <span className="text-gray-400 text-xs font-bold uppercase">Settlement Speed</span>
                   <span className="text-neon-pink text-2xl font-black tracking-tighter">INSTANTANEOUS</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                   <span className="text-gray-400 text-xs font-bold uppercase">Compliance Oracle</span>
                   <span className="text-neon-wine text-2xl font-black tracking-tighter">BLOCKCHAIN_REG</span>
                </div>
                <div className="pt-4 text-center">
                   <p className="text-[10px] text-neon-blue font-mono uppercase tracking-[0.2em] font-black animate-pulse">NEGOTIATION_CORE_STABLE_0x992</p>
                </div>
             </div>
          </div>
        </div>
      </motion.section>

      {/* NEW v8.5: INPUT NEW PROPOSAL & ACTIVE NEGOTIATIONS */}
      <section id="proposal-anchor" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Form */}
        <div className="lg:col-span-5 glass border-4 border-neon-blue p-8 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20"><Activity className="w-12 h-12 text-neon-blue" /></div>
          <h2 className="text-3xl font-black text-white uppercase italic mb-6 tracking-tighter">INPUT NEW PROPOSAL</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-neon-blue uppercase mb-1">Negotiation Type</label>
              <select 
                value={proposalForm.type}
                onChange={e => setProposalForm({...proposalForm, type: e.target.value as any})}
                className="w-full bg-black/60 border-2 border-neon-blue/40 rounded-xl p-3 text-white font-black text-xs focus:border-neon-blue transition-colors outline-none"
              >
                <option value="B2B">B2B (Bank-to-Bank)</option>
                <option value="B2AI">B2AI (AI-to-AI Agent)</option>
                <option value="B2C">B2C (Bank-to-Client)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black text-neon-blue uppercase mb-1">Proposal Title</label>
              <input 
                type="text" 
                placeholder="e.g. Back-to-Back LC Quinoa"
                value={proposalForm.title}
                onChange={e => setProposalForm({...proposalForm, title: e.target.value})}
                className="w-full bg-black/60 border-2 border-neon-blue/40 rounded-xl p-3 text-white font-bold text-xs focus:border-neon-blue transition-colors outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-neon-blue uppercase mb-1">Amount (USD)</label>
                <input 
                  type="number" 
                  placeholder="0.00"
                  value={proposalForm.amount}
                  onChange={e => setProposalForm({...proposalForm, amount: e.target.value})}
                  className="w-full bg-black/60 border-2 border-neon-blue/40 rounded-xl p-3 text-white font-mono text-xs focus:border-neon-blue transition-colors outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-neon-blue uppercase mb-1">Language Support</label>
                <select 
                  value={proposalForm.language}
                  onChange={e => setProposalForm({...proposalForm, language: e.target.value})}
                  className="w-full bg-black/60 border-2 border-neon-blue/40 rounded-xl p-3 text-white font-black text-xs focus:border-neon-blue transition-colors outline-none"
                >
                  <option value="Español">Español</option>
                  <option value="Aimara">Aimara</option>
                  <option value="Quechua">Quechua</option>
                  <option value="Guaraní">Guaraní</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-neon-blue uppercase mb-1">Terms Description</label>
              <textarea 
                rows={3}
                placeholder="Negotiation parameters..."
                value={proposalForm.description}
                onChange={e => setProposalForm({...proposalForm, description: e.target.value})}
                className="w-full bg-black/60 border-2 border-neon-blue/40 rounded-xl p-3 text-white text-xs focus:border-neon-blue transition-colors outline-none resize-none"
              />
            </div>
            <button 
              onClick={submitProposal}
              className="w-full bg-neon-blue text-black font-black py-4 rounded-xl text-sm hover:scale-[1.02] shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-transform uppercase italic"
            >
              🚀 INJECT_PROPOSAL_TO_PIPELINE
            </button>
          </div>
        </div>

        {/* Pipeline Master Console */}
        <div className="lg:col-span-7 glass border-4 border-neon-wine p-8 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20 rotate-45"><Handshake className="w-12 h-12 text-neon-wine" /></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">PIPELINE MASTER</h2>
            
            <div className="flex bg-black/40 p-1 rounded-full border border-white/10">
              {['all', 'B2B', 'B2C', 'B2AI'].map(type => (
                <button
                  key={type}
                  onClick={() => setPipelineFilter(type as any)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-black uppercase transition-all",
                    pipelineFilter === type ? "bg-neon-pink text-black" : "text-gray-400 hover:text-white"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-hide">
            {proposals.filter(p => pipelineFilter === 'all' || p.type === pipelineFilter).length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center text-center opacity-30 py-20 border-2 border-dashed border-white/10 rounded-3xl">
                  <Activity className="w-12 h-12 mb-4" />
                  <p className="font-mono text-xs font-black uppercase tracking-widest text-white">E_EMPTY_PIPELINE...</p>
               </div>
            ) : (
              proposals
                .filter(p => pipelineFilter === 'all' || p.type === pipelineFilter)
                .map(p => (
                <motion.div 
                  key={p.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "glass p-6 rounded-2xl border-2 transition-all duration-500 relative group overflow-hidden",
                    p.status === 'won' ? "border-emerald-400 bg-emerald-500/10 shadow-[0_0_20px_rgba(52,211,153,0.15)]" : 
                    p.status === 'lost' ? "border-red-600 bg-red-900/10 opacity-70" :
                    p.status === 'stop_loss' ? "border-orange-500 bg-orange-900/10 shadow-[0_0_20px_rgba(249,115,22,0.15)]" :
                    "border-neon-wine/40 hover:border-neon-wine"
                  )}
                >
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn(
                          "text-[9px] font-black px-2 py-0.5 rounded border uppercase",
                          p.type === 'B2AI' ? "border-neon-pink text-neon-pink" : p.type === 'B2B' ? "border-neon-blue text-neon-blue" : "border-white text-white"
                        )}>
                          {p.type}
                        </span>
                        {p.language && (
                          <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">{p.language}</span>
                        )}
                      </div>
                      <h4 className="text-white text-lg font-black tracking-tight">{p.title}</h4>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className={cn(
                        "text-[10px] font-black uppercase tracking-tighter mb-1",
                        p.status === 'won' ? "text-emerald-400" : 
                        p.status === 'lost' ? "text-red-500" :
                        p.status === 'stop_loss' ? "text-orange-500" : "text-neon-wine animate-pulse"
                      )}>
                        {p.status === 'negotiating' ? 'ACTIVE_NEGOTIATION' : p.status.toUpperCase()}
                      </div>
                      <span className="text-white font-mono text-xl font-black tracking-tighter">
                        {p.status === 'won' ? `REVENUE: $${(p.revenue || p.amount).toLocaleString()}` : `$${p.amount.toLocaleString()}`}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                    <div>
                      <div className="flex justify-between text-[9px] font-black uppercase text-gray-400 mb-1">
                        <span>Close Probability</span>
                        <span className="text-neon-blue">{p.prob || 0}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${p.prob || 0}%` }}
                          className="h-full bg-gradient-to-r from-neon-blue to-emerald-400 shadow-[0_0_10px_rgba(0,245,255,0.5)]"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-end text-right">
                       <span className="text-[9px] font-black uppercase text-gray-500">Est. Close Date</span>
                       <span className="text-[10px] font-bold text-white italic">{p.closeDate || 'PENDING'}</span>
                    </div>
                  </div>

                  {p.status === 'negotiating' && (
                    <div className="flex gap-2 relative z-10">
                      <button 
                        onClick={() => closeProposal(p.id)}
                        disabled={!!activeRisk}
                        className={cn(
                          "flex-1 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                          activeRisk 
                            ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                            : "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)]"
                        )}
                      >
                        {activeRisk ? "SYSTEM_BLOCKED" : "CLOSE_WON"}
                      </button>
                      <button 
                        onClick={() => {
                          setProposals(prev => prev.map(pr => pr.id === p.id ? {...pr, status: 'stop_loss', prob: 25} : pr));
                        }}
                        className="px-4 py-2 border-2 border-orange-500 text-orange-500 rounded-lg font-black text-[10px] uppercase hover:bg-orange-500 hover:text-black transition-all"
                      >
                        STOP_LOSS
                      </button>
                    </div>
                  )}
                  
                  {/* Background decoration */}
                  <div className={cn(
                    "absolute -bottom-10 -left-10 w-24 h-24 blur-3xl rounded-full opacity-20",
                    p.status === 'won' ? "bg-emerald-400" : p.status === 'lost' ? "bg-red-600" : "bg-neon-wine"
                  )} />
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* NEW v10.0: STRATEGIC AI SUITE INTEGRATION */}
      <section id="tools-anchor" className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
          <div>
            <h2 className="text-5xl font-black text-white px-2 italic uppercase tracking-tighter bg-neon-pink text-black inline-block mb-2">STRATEGIC_AI_SUITE</h2>
            <p className="text-neon-blue font-mono text-[10px] font-black uppercase tracking-[0.4em] ml-2">Orchestrating B2B • B2C • B2IA Global Operations</p>
          </div>
          
          <div className="flex bg-black/60 border-2 border-neon-blue/30 rounded-2xl p-1">
             <button 
              onClick={() => setActiveToolSuite('modeling')}
              className={cn(
                "px-6 py-2 rounded-xl text-xs font-black uppercase transition-all",
                activeToolSuite === 'modeling' ? "bg-neon-blue text-black shadow-[0_0_15px_rgba(0,245,255,0.4)]" : "text-gray-500 hover:text-neon-blue"
              )}
             >
                Modeling Tools
             </button>
             <button 
              onClick={() => setActiveToolSuite('b2b')}
              className={cn(
                "px-6 py-2 rounded-xl text-xs font-black uppercase transition-all",
                activeToolSuite === 'b2b' ? "bg-neon-pink text-white shadow-[0_0_15px_rgba(255,0,170,0.4)]" : "text-gray-500 hover:text-neon-pink"
              )}
             >
                B2B Support Suite
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {(activeToolSuite === 'modeling' ? data.aiModelingTools : data.b2bSuiteTools).map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className={cn(
                "glass p-6 rounded-3xl border-2 transition-all group relative overflow-hidden",
                activeToolSuite === 'modeling' ? "border-neon-blue/20 hover:border-neon-blue" : "border-neon-pink/20 hover:border-neon-pink"
              )}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "px-2 py-0.5 rounded text-[8px] font-black uppercase border",
                  activeToolSuite === 'modeling' ? "bg-neon-blue/10 border-neon-blue text-neon-blue" : "bg-neon-pink/10 border-neon-pink text-neon-pink"
                )}>
                  {tool.type}
                </div>
                <div className="text-white/20 group-hover:text-white/80 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
              
              <h4 className="text-xl font-black text-white mb-2 tracking-tight group-hover:italic">{tool.name}</h4>
              <p className="text-[10px] text-gray-400 font-bold leading-tight uppercase opacity-80 mb-4">{tool.desc}</p>
              
              <div className="flex items-center gap-2 mt-auto">
                 <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                    <div className={cn("h-full animate-pulse", activeToolSuite === 'modeling' ? "bg-neon-blue w-[80%]" : "bg-neon-pink w-[90%]")} />
                 </div>
                 <span className="text-[8px] font-black text-gray-500">B2IA_READY</span>
              </div>

              {/* Decorative accent */}
              <div className={cn(
                "absolute -right-4 -bottom-4 w-12 h-12 rotate-45 opacity-20 group-hover:opacity-40 transition-opacity",
                activeToolSuite === 'modeling' ? "bg-neon-blue" : "bg-neon-pink"
              )} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEW v9.0: STOP LOSS PROCESSOR */}
      <section id="stoploss-anchor" className="glass border-4 border-neon-red p-10 mb-12 rounded-[3.5rem] relative overflow-hidden shadow-[0_0_80px_rgba(255,51,102,0.2)]">
        <div className="absolute top-0 right-0 p-6 opacity-10 -rotate-12"><ShieldAlert className="w-32 h-32 text-neon-red" /></div>
        
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-6xl font-black text-white uppercase italic tracking-tighter mb-2">STOP LOSS PROCESSOR</h2>
          <div className="flex items-center justify-center gap-4">
            <span className="h-[2px] w-20 bg-neon-red"></span>
            <p className="text-neon-red font-mono text-sm font-black uppercase tracking-[0.5em]">Risk Management Protocol v9.0</p>
            <span className="h-[2px] w-20 bg-neon-red"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 relative z-10">
          <div className="bg-black/40 p-6 rounded-2xl border border-neon-red/20">
            <label className="block text-[10px] font-black text-neon-red uppercase mb-4 tracking-widest">Negociación Bloqueada?</label>
            <div className="flex gap-4">
              {['SÍ', 'NO'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setStopLossData({...stopLossData, isBlocked: opt === 'SÍ'})}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-black text-xs transition-all border-2",
                    (opt === 'SÍ' && stopLossData.isBlocked) || (opt === 'NO' && !stopLossData.isBlocked)
                      ? "bg-neon-red text-white border-neon-red shadow-[0_0_15px_rgba(255,51,102,0.4)]"
                      : "bg-transparent text-gray-500 border-white/10 hover:border-neon-red/50"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black/40 p-6 rounded-2xl border border-neon-red/20">
            <label className="block text-[10px] font-black text-neon-red uppercase mb-4 tracking-widest">Back-to-Back Histórico Bloqueado?</label>
            <div className="flex gap-4">
              {['SÍ', 'NO'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setStopLossData({...stopLossData, historicalBlocked: opt === 'SÍ'})}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-black text-xs transition-all border-2",
                    (opt === 'SÍ' && stopLossData.historicalBlocked) || (opt === 'NO' && !stopLossData.historicalBlocked)
                      ? "bg-neon-red text-white border-neon-red shadow-[0_0_15px_rgba(255,51,102,0.4)]"
                      : "bg-transparent text-gray-500 border-white/10 hover:border-neon-red/50"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black/40 p-6 rounded-2xl border border-neon-red/20">
            <label className="block text-[10px] font-black text-neon-red uppercase mb-4 tracking-widest">Monto de Oferta (Threshold $8M)</label>
            <input 
              type="number"
              value={stopLossData.currentOffer}
              onChange={e => setStopLossData({...stopLossData, currentOffer: parseFloat(e.target.value) || 0})}
              className="w-full bg-black/60 border-2 border-neon-red/40 rounded-xl p-3 text-white font-mono text-xs focus:border-neon-red outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col items-center relative z-10">
          <button 
            onClick={runStopLossCheck}
            className="bg-neon-red text-white font-black px-12 py-5 rounded-2xl text-lg hover:scale-105 transition-transform uppercase italic shadow-[0_0_30px_rgba(255,51,102,0.5)] mb-8"
          >
            🛑 RUN_STOP_LOSS_CHECK
          </button>

          <AnimatePresence>
            {stopLossData.checkResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={cn(
                  "w-full max-w-2xl p-8 rounded-3xl border-4 text-center",
                  stopLossData.checkResult.type === 'alert' ? "bg-red-950/40 border-neon-red text-neon-red" : 
                  stopLossData.checkResult.type === 'warning' ? "bg-orange-950/40 border-orange-500 text-orange-500" :
                  "bg-emerald-950/40 border-emerald-400 text-emerald-400"
                )}
              >
                <div className="mb-4">
                  {stopLossData.checkResult.type === 'alert' && <ShieldAlert className="w-12 h-12 mx-auto animate-bounce" />}
                  {stopLossData.checkResult.type === 'warning' && <AlertTriangle className="w-12 h-12 mx-auto animate-pulse" />}
                  {stopLossData.checkResult.type === 'success' && <Activity className="w-12 h-12 mx-auto" />}
                </div>
                <h3 className="text-3xl font-black uppercase mb-2 tracking-tighter">{stopLossData.checkResult.msg}</h3>
                <p className="font-sans text-sm font-bold opacity-80">{stopLossData.checkResult.detail}</p>
                {stopLossData.checkResult.type !== 'success' && (
                  <div className="mt-6 flex justify-center">
                    <button className="px-6 py-2 bg-white text-black font-black text-[10px] uppercase rounded-full hover:invert">VERIFY_COMPLIANCE</button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* NEW v8.0: RANDOM BACK-TO-BACK PAPERS GENERATOR */}
      <AnimatePresence>
        {randomScenario && (
          <motion.section
            id="random-anchor"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass border-4 border-neon-pink p-10 mb-12 rounded-[3rem] relative overflow-hidden shadow-[0_0_60px_rgba(255,0,170,0.2)]"
          >
            <div className="absolute top-0 right-0 p-4">
              <button 
                onClick={() => setRandomScenario(null)}
                className="text-neon-pink hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="text-center mb-10">
               <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-2 italic">RANDOM B2B GENERATOR</h2>
               <p className="text-neon-pink font-mono text-sm font-bold uppercase tracking-[0.4em]">Back-to-Back LC / SBLC / Guarantees</p>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-6 mb-12 bg-black/40 p-8 rounded-3xl border border-neon-pink/20">
              <div className="node border-neon-blue text-xs font-black py-4">
                MASTER LC<br/>
                <span className="text-white">{randomScenario.masterBank}</span><br/>
                <span className="text-neon-blue">${randomScenario.baseAmount.toLocaleString()} USD</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border-4 border-neon-pink flex items-center justify-center animate-pulse shadow-[0_0_20px_rgba(255,0,170,0.4)]">
                  <Zap className="w-8 h-8 text-neon-pink fill-current" />
                </div>
                <span className="text-[10px] font-black text-neon-pink mt-2 uppercase">{randomScenario.lang} MODE</span>
              </div>

              <div className="node border-neon-wine text-xs font-black py-4">
                BACK LC<br/>
                <span className="text-white">{randomScenario.backBank}</span><br/>
                <span className="text-neon-wine">${randomScenario.backAmount.toLocaleString()} USD</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <div className="glass p-8 rounded-3xl border border-neon-wine/30">
                <h3 className="text-xl font-black text-neon-pink mb-6 uppercase italic">Escenario Detalles #{randomScenario.id}</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-bold uppercase text-[10px]">Master Bank:</span>
                    <span className="text-white font-black">{randomScenario.masterBank}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-bold uppercase text-[10px]">Back Bank:</span>
                    <span className="text-white font-black">{randomScenario.backBank}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-bold uppercase text-[10px]">Margin:</span>
                    <span className="text-neon-green font-black">{randomScenario.margin}% Profit</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-bold uppercase text-[10px]">Goods:</span>
                    <span className="text-white font-black">{randomScenario.good}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-bold uppercase text-[10px]">Incoterm:</span>
                    <span className="text-white font-black">{randomScenario.incoterm} • {randomScenario.days} Days</span>
                  </div>
                </div>
              </div>

              <div className="glass p-8 rounded-3xl border border-neon-blue/30 flex flex-col justify-center text-center">
                <div className="mb-6">
                  <span className="text-neon-blue text-[10px] font-black uppercase tracking-widest block mb-2">Traducción Clave [{randomScenario.lang}]</span>
                  <p className="text-2xl font-black text-white italic">
                    {randomScenario.lang === 'Aimara' ? 'Qhipa-qhipa Qillqata Qullqi' : 
                     randomScenario.lang === 'Quechua' ? 'Pata-pata Crédito Carta' : 
                     'Back-to-Back Papeles de Crédito'}
                  </p>
                  <p className="text-gray-500 text-xs mt-2 uppercase font-bold tracking-tighter">"Back-to-Back Letter of Credit"</p>
                </div>
                
                <button 
                  onClick={closeRandomDeal}
                  disabled={randomScenario.closed || !!activeRisk}
                  className={cn(
                    "w-full py-5 rounded-full font-black uppercase tracking-[0.5em] transition-all transform",
                    randomScenario.closed 
                      ? "bg-green-500 text-black shadow-[0_0_30px_rgba(34,197,94,0.6)] scale-105"
                      : activeRisk
                        ? "bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed"
                        : "bg-neon-pink text-black hover:scale-105 shadow-[0_5px_0_#8b1e62] active:translate-y-1 active:shadow-none"
                  )}
                >
                  {randomScenario.closed ? "✓ CLOSE_WON_COMPLETE" : activeRisk ? "⚠️ SYSTEM_BLOCKED" : "🎯 EXECUTE_RANDOM_DEAL"}
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* NEW v7.0: UNBLOCKING AIMARA, QUECHUA & GUARANÍ */}
      <motion.section
        id="indigenous-anchor"
        className="glass border-2 border-neon-pink p-10 mb-12 rounded-[2rem] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue via-neon-pink to-neon-wine" />
        
        <div className="text-center mb-12">
           <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2 italic">UNBLOCKING INDIGENOUS LINGUISTICS</h2>
           <p className="text-neon-pink font-mono text-sm font-bold uppercase tracking-[0.3em]">AIMARA • QUECHUA • GUARANÍ | BACK-TO-BACK PAPERS AI</p>
           <p className="text-gray-400 text-xs mt-4 max-w-3xl mx-auto">Multilingual AI Chat integration for indigenous languages in Bank-to-Bank negotiations. Real-time translation, cultural preservation, and legal precision for Back-to-Back Papers (LC, SBLC, Guarantees).</p>
        </div>

        <div className="flex overflow-x-auto pb-12 gap-10 items-center mb-12 scrollbar-hide">
           {data.unblockIndigenousNodes.map((node, i) => (
             <BankingNodeItem key={i} node={node as any} index={i} />
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Tech Table */}
          <div className="glass p-6 rounded-2xl border border-neon-blue/20">
             <h3 className="text-lg font-black text-neon-blue mb-6 uppercase tracking-widest flex items-center gap-3">
               <Activity className="w-5 h-5" /> RECOMMENDED TECH 2026
             </h3>
             <div className="overflow-x-auto">
               <table className="w-full text-left font-sans text-xs">
                 <thead>
                   <tr className="border-b border-neon-blue/30 text-neon-blue font-black uppercase">
                     <th className="py-3 px-2">Technology</th>
                     <th className="py-3 px-2">Languages</th>
                     <th className="py-3 px-2">Core Advantage</th>
                   </tr>
                 </thead>
                 <tbody className="text-gray-300">
                   {data.recommendedTech.map((tech, i) => (
                     <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                       <td className="py-4 px-2 font-bold text-white">{tech.tech}</td>
                       <td className="py-4 px-2">{tech.langs}</td>
                       <td className="py-4 px-2 italic text-neon-pink">{tech.pro}</td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>

          {/* Translation Examples */}
          <div className="space-y-4">
             <h3 className="text-lg font-black text-neon-pink mb-4 uppercase tracking-widest flex items-center gap-3">
               <FileText className="w-5 h-5" /> FINANCIAL TRANSLATION SAMPLES
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {data.translationExamples.map((ex, i) => (
                 <div key={i} className="glass p-5 rounded-xl border border-neon-wine/30 hover:border-neon-wine transition-all group">
                    <p className="text-xs font-black text-neon-blue mb-3 uppercase tracking-tighter">{ex.term}</p>
                    <div className="space-y-1 text-[11px] font-mono">
                       <div className="flex justify-between"><span className="text-gray-500">AIMARA:</span> <span className="text-white group-hover:text-neon-pink transition-colors">{ex.aimara}</span></div>
                       <div className="flex justify-between"><span className="text-gray-500">QUECHUA:</span> <span className="text-white group-hover:text-neon-pink transition-colors">{ex.quechua}</span></div>
                       <div className="flex justify-between"><span className="text-gray-500">GUARANÍ:</span> <span className="text-white group-hover:text-neon-pink transition-colors">{ex.guarani}</span></div>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="glass p-6 rounded-2xl border border-neon-blue/20">
             <h3 className="text-lg font-black text-neon-blue mb-8 uppercase italic">Inclusion & Performance Metrics</h3>
             <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.indigenousImpactData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" tick={{ fill: '#888', fontSize: 10, fontWeight: 900 }} axisLine={false} tickLine={false} />
                    <YAxis stroke="#666" tick={{ fill: '#888', fontSize: 10, fontWeight: 900 }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: 'rgba(245,245,245,0.05)' }} contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#00f5ff', borderRadius: '4px' }} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
                    <Bar name="Negotiation Time (Hours)" dataKey="time" fill="#8b1e62" radius={[4, 4, 0, 0]} />
                    <Bar name="Inclusion Rate (%)" dataKey="inclusion" fill="#00f5ff" radius={[4, 4, 0, 0]} />
                    <Bar name="Cultural Satisfaction (%)" dataKey="satisfaction" fill="#ff00aa" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
          <div className="flex flex-col justify-center gap-6">
             <div className="p-8 bg-black/40 rounded-3xl border border-neon-pink italic text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-neon-pink/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <p className="text-2xl font-black text-white relative z-10 leading-tight">
                  "LENGUA ES PODER, <br/>TRADUCCIÓN ES LIBERTAD."
                </p>
                <p className="text-neon-blue mt-4 font-mono text-xs font-black tracking-widest relative z-10 uppercase">
                  // INDIGENOUS_AI_PROTOCOL_0x77
                </p>
             </div>
             <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Aimara", val: "NLLB-200" },
                  { label: "Quechua", val: "mBART" },
                  { label: "Guaraní", val: "AIkuaa" }
                ].map((item, i) => (
                  <div key={i} className="glass p-4 rounded-xl border border-white/5 text-center">
                    <p className="text-[10px] text-gray-400 font-black uppercase mb-1">{item.label}</p>
                    <p className="text-xs text-neon-blue font-bold tracking-tight">{item.val}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </motion.section>

      {/* NEW v5.0: CLOSE WON MAPPING + MINI-GAME */}
      <motion.section
        id="close-won-anchor"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass border-2 border-emerald-500/50 p-10 mb-12 rounded-[40px] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[120px] pointer-events-none" />
        
        <div className="text-center mb-12">
           <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2 italic">CLOSE WON MAPPING</h2>
           <p className="text-emerald-400 font-mono text-sm font-bold uppercase tracking-[0.3em]">TRANSACTIONAL BUSINESS • B2B / B2AI DEALS</p>
        </div>

        <div className="flex overflow-x-auto pb-12 gap-12 items-center mb-12 scrollbar-hide">
           {data.closeWonNodes.map((node, i) => (
             <BankingNodeItem key={i} node={node as any} index={i} />
           ))}
        </div>

        <div className="bg-cyber-black/80 rounded-3xl border-4 border-dashed border-neon-pink/30 p-8 shadow-inner">
           <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
              <div className="flex items-center gap-10">
                 <div className="flex flex-col">
                    <span className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Active Score</span>
                    <span className="text-6xl font-black text-neon-pink drop-shadow-[0_0_10px_rgba(255,0,170,0.5)]">
                      {score.toLocaleString()}
                    </span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Deals Destroyed</span>
                    <span className="text-6xl font-black text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]">
                      {dealsWonCount}
                    </span>
                 </div>
              </div>
              <button 
                onClick={resetGame}
                className="px-10 py-4 bg-neon-pink text-black font-black uppercase tracking-widest hover:scale-105 transition-transform rounded-full shadow-[0_5px_0_#8b1e62] active:translate-y-1 active:shadow-none"
              >
                REINITIALIZE_SYSTEM
              </button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deals.map((deal) => (
                <DealCard 
                  key={deal.id} 
                  deal={deal} 
                  onWin={handleWinDeal} 
                  blockedReason={activeRisk ? activeRisk.title : undefined}
                />
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          <div className="glass p-6 rounded-2xl border border-emerald-400/20">
             <h3 className="text-lg font-black text-emerald-400 mb-6 uppercase italic">Closing Velocity</h3>
             <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.chartData}>
                    <Bar name="Win rate %" dataKey="aiAdoption" fill="#00ff88" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
          <div className="flex items-center justify-center p-8 bg-neon-wine/5 rounded-2xl border border-neon-wine/10">
             <div className="text-center">
                <p className="text-white text-3xl font-black italic mb-2 tracking-tighter">"EL CIERRE ES INEVITABLE"</p>
                <p className="text-neon-pink font-mono text-[10px] uppercase tracking-widest opacity-60">// ALEJANDRO_EXECUTION_LEVEL: MAXIMUM</p>
             </div>
          </div>
        </div>
      </motion.section>

      {/* v13.0: DATABASE_100: AI MODELS 2026 */}
      <motion.section 
        id="models-anchor"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="glass border-4 border-neon-pink/30 rounded-[3rem] p-10 mb-12 relative overflow-hidden"
      >
        <div className="absolute -right-20 -top-20 opacity-5"><Cpu className="w-64 h-64 text-neon-pink" /></div>
        
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none glitch-text">
            DATABASE_100 <span className="text-neon-pink">AI_2026</span>
          </h2>
          <p className="text-neon-blue font-mono text-xs font-black uppercase tracking-[0.4em] opacity-80 mb-8">
            Global LLM & Generative Intelligence Registry • Optimized for Chat Business 300
          </p>

          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
             {['All', 'Frontier', 'Coding', 'Multimodal', 'OpenSource', 'Regional', 'Agents'].map(cat => (
               <button
                 key={cat}
                 onClick={() => setActiveModelCat(cat)}
                 className={cn(
                   "px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border-2",
                   activeModelCat === cat 
                    ? "bg-neon-pink border-neon-pink text-white shadow-[0_0_20px_rgba(255,0,170,0.4)]"
                    : "bg-transparent border-white/10 text-gray-500 hover:border-neon-pink hover:text-neon-pink"
                 )}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {models
            .filter(m => activeModelCat === 'All' || m.cat === activeModelCat)
            .slice(0, showAllModels ? 100 : 8)
            .map((model, i) => (
              <motion.div 
                key={model.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i % 8 * 0.05 }}
                className="group glass p-6 rounded-3xl border border-white/5 hover:border-neon-pink/50 transition-all hover:scale-[1.02] relative"
              >
                <div className="flex justify-between items-start mb-4">
                   <div className="text-[9px] font-black text-neon-blue uppercase bg-neon-blue/10 px-2 py-0.5 rounded italic">
                      {model.vendor}
                   </div>
                   <div className="text-[9px] font-mono text-gray-600">
                      #{i+1}
                   </div>
                </div>
                <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2 group-hover:text-neon-pink transition-colors">
                   {model.name}
                </h4>
                <p className="text-[11px] text-gray-400 font-bold leading-relaxed mb-4">
                   {model.desc}
                </p>
                <div className="flex justify-between items-center text-[10px] font-black uppercase text-gray-500">
                   <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-neon-pink fill-current" /> {model.cat}</span>
                   <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
          ))}
        </div>
        
        {!showAllModels && (
          <div className="mt-12 text-center relative z-10">
            <button 
              onClick={() => setShowAllModels(true)}
              className="group relative px-12 py-5 border-2 border-neon-blue text-neon-blue font-black tracking-[0.2em] rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,245,255,0.2)]"
            >
              <div className="absolute inset-0 bg-neon-blue translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-black">INITIALIZE_FULL_DATABASE_0x100</span>
            </button>
          </div>
        )}
      </motion.section>

            {/* v26.0: LITHOGRAPHY_FAB */}
            <LithographyFab />

            {/* v28.0: THE_300_POINT_FINTECH_MATRIX */}
            <FintechMatrix />

            {/* v31.0: THE_BLACK_BOX_PRIVATE_PROTOCOL */}
            <HopeDAO />

            {/* v32.0: BLOOMBERG_MARKET_ANALYSIS */}
            <BloombergMarketAnalysis />

            {/* v31.0: THE_BLACK_BOX_SDK_DASHBOARD */}
            <GolemSDKDashboard />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-24">
               <B2AI_AgentTerminal />
              <div className="p-8 glass-dark rounded-[2rem] border border-white/5 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Target className="w-32 h-32 text-neon-pink" />
                </div>
                <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Golem Wealth Index</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-3xl font-black text-white italic">Bs. 85.4M</span>
                    <span className="text-[10px] font-black text-emerald-400 font-mono">+12.4%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '74%' }}
                      className="h-full bg-gradient-to-r from-neon-pink to-neon-blue"
                    />
                  </div>
                  <div className="flex justify-between text-[8px] font-black uppercase text-white/30 tracking-widest">
                    <span>Industrial CAPEX</span>
                    <span>Artist Equity</span>
                  </div>
                </div>
              </div>
            </div>

            {/* v16.0: NEURAL_OBRA_STREAMLIT_ANALYZER */}
      <section className="mb-24 grid grid-cols-1 xl:grid-cols-3 gap-10">
         <div className="xl:col-span-2 space-y-10">
            {/* GOLEM_IA ANALYZER */}
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="glass border-8 border-neon-blue/20 rounded-[3rem] p-10 relative overflow-hidden flex flex-col"
            >
               <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <Activity className="w-64 h-64 text-neon-blue" />
               </div>
               
               <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-12">
                     <div>
                         <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-tight mb-2">
                            GOLEM_IA <span className="text-neon-blue">AGENTIC_MARKET_SYNC_v32</span>
                         </h2>
                        <div className="flex items-center gap-3">
                           <span className="text-neon-pink font-mono text-[10px] font-black tracking-widest uppercase bg-neon-pink/10 px-4 py-1 rounded-full border border-neon-pink/30">
                              ENGINEERING_INTEGRATED
                           </span>
                           <span className="text-emerald-400 font-mono text-[10px] font-black tracking-widest uppercase bg-emerald-400/10 px-4 py-1 rounded-full border border-emerald-400/30">
                              QUAD-SECTOR_HARMONIZER
                           </span>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-gray-500 font-mono text-[10px] uppercase font-black tracking-[0.2em] mb-1">Industrial / Mechanical / Financing</p>
                        <p className="text-white text-xs font-black italic tracking-tighter uppercase opacity-40">Heavy_Engineering_Suite</p>
                     </div>
                  </div>

                  <HeavyIndustrialSuite />

                  <div className="flex gap-4 mb-8">
                     <div className="flex items-center gap-2 bg-neon-blue/10 border border-neon-blue/30 px-6 py-2 rounded-xl">
                        <Zap className="w-4 h-4 text-neon-blue" />
                        <span className="text-[10px] font-black text-neon-blue uppercase tracking-widest">Unified_Strategic_Diagnosis</span>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 flex-1">
                     <div className="space-y-8 flex flex-col justify-center">
                        <div className="p-8 bg-black/60 rounded-[2rem] border-2 border-white/5 relative group cursor-pointer overflow-hidden aspect-video flex items-center justify-center" onClick={() => setHasUploadedPhoto(true)}>
                           {obraResults ? (
                             <motion.div 
                               initial={{ opacity: 0, scale: 1.1 }}
                               animate={{ opacity: 1, scale: 1 }}
                               className="absolute inset-0"
                             >
                                <img 
                                  src="https://picsum.photos/seed/construction-defect/800/600?blur=1" 
                                  alt="Obra Analizada"
                                  className="w-full h-full object-cover opacity-60"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                   <div className="bg-red-600/80 p-4 border-2 border-white rounded-lg animate-pulse">
                                      <p className="text-white font-black text-xs italic uppercase tracking-widest">Defect Detected_0x42</p>
                                   </div>
                                </div>
                             </motion.div>
                           ) : (
                             <div className="text-center relative z-10 transition-transform group-hover:scale-110">
                                <Cpu className={cn("w-12 h-12 text-neon-blue mb-4 mx-auto", analyzingObra && "animate-spin")} />
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                   {analyzingObra ? "Running_Neural_Scan..." : "Initialize_Neural_Obra_Input"}
                                </p>
                             </div>
                           )}
                           {analyzingObra && <div className="absolute inset-0 bg-neon-blue/10 animate-scan" style={{ animationDuration: '2s' }} />}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                           <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                              <span className="text-[9px] font-black text-white/40 uppercase tracking-widest block mb-2">Unified Risk</span>
                              <p className={cn(
                                "text-3xl font-black italic",
                                obraResults ? (obraResults.risk > 60 ? "text-neon-wine" : "text-emerald-400") : "text-white"
                              )}>
                                 {obraResults ? `${obraResults.risk}%` : "---"}
                              </p>
                           </div>
                           <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                              <span className="text-[9px] font-black text-neon-blue uppercase tracking-widest block mb-2">Protocol Status</span>
                              <p className="text-xl font-black text-white italic uppercase tracking-tighter">
                                 {obraResults ? "SYNCHRONIZED" : "STANDBY"}
                              </p>
                           </div>
                        </div>
                     </div>

                     <div className="flex flex-col justify-between space-y-8">
                        <div className="glass-dark p-8 rounded-3xl border border-white/5 flex-1 relative overflow-hidden">
                           <div className="relative z-10 h-full flex flex-col">
                              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                                 <h4 className="text-xs font-black text-neon-blue uppercase italic tracking-widest mb-6 border-b border-white/10 pb-2 flex justify-between items-center">
                                    <span>GOLEM_HARMONIC_DIAGNOSIS_v27 {focusedSector !== 'harmonic' ? `[FOCUS: ${focusedSector.toUpperCase()}]` : ''}</span>
                                    {obraResults && (
                                      <span className="text-[8px] font-mono text-neon-pink">ID: {obraResults.correlatedElement}</span>
                                    )}
                                 </h4>
                                 
                                 {obraResults ? (
                                   <div className="space-y-6">
                                      <div className="flex flex-wrap gap-2 mb-4">
                                         {obraResults.detections.slice(0, 3).map((d, i) => (
                                           <span key={i} className="px-2 py-0.5 bg-neon-wine/20 text-neon-wine text-[8px] font-black uppercase rounded border border-neon-wine/30 font-mono">
                                              {d.cls}
                                           </span>
                                         ))}
                                      </div>
                                      
                                      <div className="text-[11px] leading-relaxed text-gray-300 font-medium whitespace-pre-wrap brutalist-text">
                                         {chatMessages[chatMessages.length - 1]?.role === 'assistant' 
                                           ? chatMessages[chatMessages.length - 1].content 
                                           : "Processing harmonic signal..."}
                                      </div>

                                      <div className="pt-4 mt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                                         <div className="p-3 bg-white/2 rounded-xl border border-white/5">
                                            <span className="text-[8px] font-black text-white/30 uppercase block mb-1">Structural State</span>
                                            <p className="text-xs font-black text-white uppercase italic">
                                               {obraResults.risk > 70 ? 'CRITICAL_FAIL' : obraResults.risk > 40 ? 'WARNING_SIGNS' : 'OPERATIONAL'}
                                            </p>
                                         </div>
                                         <div className="p-3 bg-white/2 rounded-xl border border-white/5">
                                            <span className="text-[8px] font-black text-white/30 uppercase block mb-1">Mortgage Viability</span>
                                            <p className="text-xs font-black text-emerald-400 uppercase italic">
                                               {obraResults.risk > 60 ? 'REJECTED' : 'ADMISSIBLE'}
                                            </p>
                                         </div>
                                      </div>
                                   </div>
                                 ) : (
                                   <div className="flex flex-col items-center justify-center h-full opacity-20 py-10">
                                      <Database className="w-12 h-12 text-white mb-4" />
                                      <p className="text-[10px] text-white font-bold italic text-center">Neural Harmonizer in Standby.<br/>Execute pipeline to sync Tri-Sector data.</p>
                                   </div>
                                 )}
                              </motion.div>
                           </div>
                        </div>

                        {hasUploadedPhoto && !analyzingObra && (
                           <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="grid grid-cols-3 gap-2 mb-4"
                           >
                              {(['contech', 'proptech', 'fintech', 'engi'] as const).map(sector => (
                                <button
                                  key={sector}
                                  onClick={() => runObraAnalysis(sector)}
                                  className={cn(
                                    "py-3 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 transition-all",
                                    focusedSector === sector 
                                      ? "bg-neon-blue border-neon-blue text-black shadow-[0_0_15px_rgba(0,245,255,0.4)]"
                                      : "bg-transparent border-white/10 text-gray-500 hover:border-neon-blue hover:text-neon-blue"
                                  )}
                                >
                                  {sector === 'engi' ? 'Industrial' : sector}
                                </button>
                              ))}
                           </motion.div>
                        )}

                        <button 
                           onClick={() => runObraAnalysis('harmonic')}
                           disabled={analyzingObra}
                           className={cn(
                             "w-full py-6 rounded-2xl font-black uppercase text-xs tracking-[0.3em] transition-all",
                             analyzingObra 
                                ? "bg-gray-800 text-gray-500 cursor-not-allowed opacity-50" 
                                : "bg-neon-blue text-black shadow-[0_0_30px_rgba(0,245,255,0.4)] hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(0,245,255,0.6)]"
                           )}
                        >
                           {analyzingObra ? "RUNNING_NEURAL_PIPELINE_v2..." : (hasUploadedPhoto ? "EXECUTE_HARMONIC_ANALYSIS" : "INITIALIZE_CORE_PIPELINE")}
                        </button>

                        {obraResults && !analyzingObra && (
                           <motion.button 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              onClick={exportPDFReport}
                              className="w-full py-4 bg-emerald-500 text-black rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:bg-emerald-400 transition-all flex items-center justify-center gap-2"
                           >
                              <FileText className="w-4 h-4" />
                              DOWNLOAD_PDF_TACTICAL_REPORT
                           </motion.button>
                        )}
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* GOLEM_IA ASSISTANT CHAT v19.0 */}
            <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="glass-dark border-4 border-white/5 rounded-[3rem] p-10 relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Database className="w-48 h-48 text-white" />
               </div>
               
               <div className="relative z-10 flex flex-col h-[500px]">
                  <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
                     <div>
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">GOLEM_IA_HARMONIC_BOT</h3>
                        <p className="text-neon-blue font-mono text-[9px] uppercase tracking-widest">Unified Protocol Kernel v25.0</p>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
                        <span className="text-[9px] font-black text-neon-pink uppercase">HARMONIC_SYNC</span>
                     </div>
                  </div>

                  <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar space-y-6 mb-6">
                     {chatMessages.map((msg, i) => (
                       <div key={i} className={cn(
                         "flex flex-col max-w-[85%]",
                         msg.role === 'assistant' ? "items-start" : "items-end self-end"
                       )}>
                          <div className={cn(
                            "p-4 rounded-2xl text-[11px] font-bold leading-relaxed whitespace-pre-wrap",
                            msg.role === 'assistant' 
                              ? "bg-white/5 border border-white/10 text-gray-300" 
                              : "bg-neon-blue text-black border-2 border-neon-blue shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                          )}>
                             {msg.content}
                          </div>
                          <span className="text-[8px] font-black text-white/20 uppercase mt-2 block tracking-widest">
                             {msg.role === 'assistant' ? "Golem_Harmonic_Bot_v25" : "Alejandro_Destroyer"}
                          </span>
                       </div>
                     ))}
                  </div>

                  <div className="relative">
                     <input 
                        type="text" 
                        placeholder="Pregunta sobre la estructura o solicita soluciones técnicas..."
                        className="w-full bg-black/40 border-2 border-white/10 rounded-2xl p-4 text-[11px] font-black text-white focus:border-neon-blue outline-none transition-colors pr-16"
                        onKeyDown={async (e) => {
                           if (e.key === 'Enter') {
                              const val = e.currentTarget.value;
                              if (!val) return;
                              setChatMessages(prev => [...prev, { role: 'user', content: val }]);
                              const inputRef = e.currentTarget;
                              inputRef.value = '';

                              try {
                                // Prepare history for Gemini (max 6 messages for context balance)
                                const history = chatMessages.slice(-5).map(m => ({
                                  role: m.role === 'assistant' ? 'model' : 'user' as any,
                                  parts: [{ text: m.content }]
                                }));
                                
                                // Add current message
                                history.push({ role: 'user', parts: [{ text: val }] });

                                const response = await ai.models.generateContent({
                                  model: "gemini-3-flash-preview",
                                  contents: history,
                                  config: {
                                    systemInstruction: "Eres un ingeniero estructural boliviano con más de 15 años de experiencia en proyectos brutalistas y hormigón armado en La Paz (estudio Golem). Responde de forma técnica, clara, honesta y sin rodeos (estilo brutalista). Considera siempre el nivel freático y la sismo-resistencia de la zona andina."
                                  }
                                });
                                setChatMessages(prev => [...prev, { role: 'assistant', content: response.text || "No hay respuesta." }]);
                              } catch (err) {
                                setChatMessages(prev => [...prev, { role: 'assistant', content: "Error en el núcleo neural. Probablemente el nivel de ruido emocional en la matriz es alto." }]);
                              }
                           }
                        }}
                     />
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 text-neon-blue opacity-40">
                        <Terminal className="w-5 h-5" />
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>

         <div className="space-y-10">
            <NeuralTerminal />
            <BehavioralSentimentMatrix mindset={investorMindset} />
         </div>
      </section>

      {/* v14.0: MINDSET_SHIELD & STRATEGIC PROFILE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          className={cn(
            "glass border-4 rounded-[2.5rem] p-8 relative overflow-hidden flex flex-col justify-between",
            investorMindset === 'neutral' ? "border-neon-blue/40" : 
            investorMindset === 'euphoric' ? "border-amber-500 animate-pulse" :
            investorMindset === 'sad' ? "border-neon-wine" : "border-neon-pink"
          )}
        >
           <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-1">MINDSET_SHIELD</h3>
                    <p className="text-gray-500 font-mono text-[9px] uppercase tracking-widest">Behavioral Finance Invariant</p>
                 </div>
                 <div className={cn(
                   "p-3 rounded-full border-2",
                   investorMindset === 'neutral' ? "border-neon-blue text-neon-blue bg-neon-blue/10" : "border-neon-pink text-neon-pink bg-neon-pink/10"
                 )}>
                    <ShieldCheck className="w-5 h-5" />
                 </div>
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex justify-between items-center bg-black/40 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-black uppercase text-gray-400">Current state</span>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                      investorMindset === 'neutral' ? "bg-neon-blue text-black" : 
                      investorMindset === 'euphoric' ? "bg-amber-500 text-black" : "bg-neon-wine text-white"
                    )}>
                      {investorMindset.toUpperCase()}
                    </span>
                 </div>
                 
                 <div className={cn(
                   "text-[11px] font-bold leading-tight p-4 rounded-xl",
                   investorMindset === 'neutral' ? "text-emerald-400 bg-emerald-400/10" : "text-amber-400 bg-amber-400/10"
                 )}>
                    {investorMindset === 'neutral' 
                      ? "System Status: OPTIMAL. Emotional noise neutralized. Execute brokerage now."
                      : "Warning: Emotional Bias Detected. Analysis shows increased risk of overconfidence or parálisis. Delay high-value deals."
                    }
                 </div>
              </div>
           </div>

           <div className="bg-gradient-to-r from-neon-wine/20 to-neon-blue/20 p-6 rounded-2xl border border-white/10 mt-auto">
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-2 h-2 rounded-full bg-neon-pink animate-ping" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-white">GOLEM_STRATEGY_ACTIVE</span>
              </div>
              <p className="text-[10px] text-gray-400 uppercase font-mono tracking-tighter">
                Architecture + IA + Innovation UNICEN
              </p>
           </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 glass border-4 border-neon-blue/30 rounded-[2.5rem] p-8 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
             <Layers className="w-48 h-48 text-neon-blue" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">
                 PROPTECH_STRATEGIC_FEED <span className="text-neon-blue">0x30</span>
               </h3>
               <span className="text-neon-pink font-mono text-[10px] bg-neon-pink/10 px-3 py-1 rounded border border-neon-pink/30">
                 CONTECH_INTEGRATION
               </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[350px]">
               {data?.propTechTips.map((tip, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 10 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.02 }}
                   className="p-4 bg-black/40 rounded-xl border border-white/5 hover:border-neon-blue/40 transition-all group"
                 >
                    <div className="text-[8px] font-mono text-neon-pink mb-1 uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      LOG_ENTRY: {tip.origin}
                    </div>
                    <p className="text-[11px] text-white font-bold leading-snug">
                      {tip.tip}
                    </p>
                 </motion.div>
               ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
               <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-black">Experience</span>
                    <span className="text-lg font-black text-neon-blue tracking-tighter">12Y_GOLEM</span>
                  </div>
                  <div className="flex flex-col border-l border-white/10 pl-4">
                    <span className="text-[8px] text-gray-500 uppercase font-black">Academy</span>
                    <span className="text-lg font-black text-neon-pink tracking-tighter">UNICEN_IA</span>
                  </div>
               </div>
               <button className="px-6 py-2 bg-neon-blue text-black text-[10px] font-black uppercase tracking-widest rounded-lg shadow-[0_0_20px_rgba(0,245,255,0.4)]">
                 EXECUTE_PROPTECH_MODEL
               </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
        <div className="lg:col-span-2">
          {/* Chart Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass neon-border p-8 h-full"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-neon-pink/10 rounded-lg">
                  <Activity className="text-neon-pink w-6 h-6" />
                </div>
                <h2 className="text-3xl font-black tracking-tight text-white uppercase italic">PIPELINE DESTROYER TRENDS</h2>
              </div>
              <div className="flex items-center gap-6 text-[11px] font-mono font-black uppercase">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-neon-blue rounded-full shadow-[0_0_8px_var(--color-neon-blue)]" /> PIPELINE</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-neon-wine rounded-full shadow-[0_0_8px_var(--color-neon-wine)]" /> REVENUE</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-white rounded-full shadow-[0_0_8px_white]" /> ADOPTION</div>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.chartData}>
                  <defs>
                    <linearGradient id="colorPipe" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#00f5ff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b1e62" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#8b1e62" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#555" 
                    tick={{ fill: '#888', fontSize: 11, fontFamily: 'monospace', fontWeight: 700 }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#555" 
                    tick={{ fill: '#888', fontSize: 11, fontFamily: 'monospace', fontWeight: 700 }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(10,10,15,0.95)', borderColor: '#00f5ff', borderRadius: '4px', border: '2px solid' }}
                    itemStyle={{ fontSize: '12px', fontFamily: 'monospace', fontWeight: 900 }}
                  />
                  <Area type="monotone" dataKey="pipeline" stroke="#00f5ff" strokeWidth={5} fillOpacity={1} fill="url(#colorPipe)" />
                  <Area type="monotone" dataKey="revenue" stroke="#8b1e62" strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" />
                  <Line type="monotone" dataKey="aiAdoption" stroke="#fff" strokeWidth={4} dot={{ fill: '#ff00aa', r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Highlights Section */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass neon-border-wine p-8 flex flex-col h-full"
        >
          <div className="flex items-center gap-4 mb-8">
            <Layers className="text-neon-pink w-6 h-6" />
            <h2 className="text-3xl font-black text-white uppercase border-l-8 border-neon-blue pl-4">REPORTS</h2>
          </div>
          <div className="flex flex-col gap-4">
            {data.highlights.map((h, i) => (
              <HighlightItem key={i} highlight={h} index={i} />
            ))}
          </div>
          
          <div className="mt-auto pt-10 opacity-40 text-[10px] font-mono leading-relaxed">
            <p className="border-b border-white/5 pb-2 mb-2">// SECURITY_AUTH: GRANTED</p>
            <p className="border-b border-white/5 pb-2 mb-2">// AI_ENGINE: NEURAL_MAPPED</p>
            <p className="italic">// ALEJANDRO_PROTOCOL_0x33: ACTIVATED</p>
          </div>
        </motion.div>
      </div>

      {/* v14.0: GOLEM_LABS VENTURE_MODELS */}
      <section className="mb-24 relative">
         <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
               <h2 className="text-7xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
                 GOLEM_LABS <span className="text-neon-pink">VENTURE_MODELS</span>
               </h2>
               <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.3em] font-black">
                 Cross-Vertical Integration Engine: ConTech • PropTech • FinTech
               </p>
            </div>
            <div className="flex gap-4 p-4 glass rounded-3xl border border-white/5">
                <div className="flex flex-col items-end">
                   <span className="text-[9px] uppercase font-black text-white/40">Market Readiness</span>
                   <span className="text-2xl font-black text-neon-blue tracking-tighter">HYPER_ALPHA</span>
                </div>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {data?.golemVentureModels.map((model, i) => (
              <VentureModelCard key={model.id} model={model} index={i} />
            ))}
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="glass border-4 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center group cursor-pointer hover:border-neon-pink transition-all"
            >
               <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="text-neon-pink w-8 h-8" />
               </div>
               <h4 className="text-white font-black uppercase text-xs tracking-widest mb-2">Initialize New Node</h4>
               <p className="text-[10px] text-gray-500 font-bold leading-tight">AI-Engine ready to generate custom models based on your research in UNICEN.</p>
            </motion.div>
         </div>
      </section>

      {/* NEW v11.0: AI-POWERED BROKERAGE HUB */}
      <section id="brokerage-anchor" className="mb-12 glass border-4 border-neon-blue/40 p-10 rounded-[4rem] relative overflow-hidden">
        <div className="absolute top-0 left-0 p-8 opacity-10"><Globe className="w-32 h-32 text-neon-blue" /></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12 relative z-10">
          <div className="max-w-xl">
             <h2 className="text-6xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">BROKERAGE_HUB <span className="text-neon-blue">AI_300</span></h2>
             <p className="text-gray-400 font-bold leading-relaxed">Automated trading bridge for global node sourcing. Neural algorithms scanning 45,000+ endpoints for High-Frequency Brokerage execution.</p>
          </div>
          
          <button 
            onClick={sourceBrokerageDeals}
            disabled={isSourcing}
            className={cn(
              "px-10 py-5 rounded-2xl font-black uppercase text-sm tracking-widest transition-all",
              isSourcing 
                ? "bg-gray-800 text-gray-500 cursor-wait" 
                : "bg-neon-blue text-black hover:scale-105 shadow-[0_0_40px_rgba(0,245,255,0.6)]"
            )}
          >
            {isSourcing ? "SOURCING_NODES..." : "SCAN_GLOBAL_MARKETS"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 relative z-10">
           {/* Terminal Feed */}
           <div className="lg:col-span-2 bg-black/60 rounded-3xl border-2 border-white/10 p-6 flex flex-col gap-4 max-h-[450px]">
              <div className="flex items-center gap-2 mb-2">
                 <div className="w-3 h-3 bg-neon-blue rounded-full animate-ping" />
                 <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Live_Signal_Feed</span>
              </div>
              <div className="space-y-4 overflow-y-auto scrollbar-hide">
                 {data.brokerageAutomation?.executionSteps.map((step, i) => (
                   <div key={i} className="flex gap-3 items-start group">
                      <div className="text-neon-blue font-mono text-[10px] opacity-40">[0{i+1}]</div>
                      <div className="text-[10px] font-bold text-gray-300 group-hover:text-neon-blue transition-colors">{step}</div>
                   </div>
                 ))}
                 <div className="border-t border-white/5 pt-4">
                    <p className="text-[9px] font-mono text-emerald-400/60 uppercase">System_Healthy: OK</p>
                    <p className="text-[9px] font-mono text-neon-pink/60 uppercase">Protocol: CHAT_BUSINESS_300</p>
                 </div>
              </div>
           </div>

           {/* Lead Cards */}
           <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {brokerageLeads.map((lead, i) => (
                  <motion.div
                    key={lead.id}
                    initial={{ opacity: 0, scale: 0.9, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: -20 }}
                    className={cn(
                      "glass p-6 rounded-3xl border-2 transition-all relative overflow-hidden group",
                      lead.assessed ? "border-emerald-500/50" : "border-neon-blue/20 hover:border-neon-blue"
                    )}
                  >
                    <div className="flex justify-between mb-4">
                       <span className="text-[9px] font-black px-2 py-0.5 bg-neon-blue text-black rounded uppercase italic">{lead.type}</span>
                       <span className="font-mono text-[9px] text-gray-400">{lead.id}</span>
                    </div>
                    
                    <h4 className="text-2xl font-black text-white mb-1 uppercase tracking-tighter">{lead.source}</h4>
                    <p className="text-3xl font-black text-neon-blue mb-4">${lead.value.toLocaleString()}</p>
                    
                    <div className="space-y-3 mb-6">
                       <div className="flex justify-between items-end">
                          <span className="text-[9px] font-black text-gray-500 uppercase">Risk Assessment</span>
                          <span className={cn("text-[10px] font-black", lead.risk > 40 ? "text-red-500" : "text-emerald-400")}>{lead.risk}%</span>
                       </div>
                       <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${lead.risk}%` }} className={cn("h-full", lead.risk > 40 ? "bg-red-500" : "bg-emerald-400")} />
                       </div>
                    </div>

                    <div className="flex gap-2">
                       {!lead.assessed ? (
                         <button 
                           onClick={() => assessBrokerageRisk(lead.id)}
                           className="flex-1 bg-white/10 hover:bg-white text-white hover:text-black py-2 rounded-xl text-[10px] font-black uppercase transition-all"
                         >
                            RUN_AI_ASSESSMENT
                         </button>
                       ) : (
                         <button 
                           onClick={() => executeBrokerage(lead.id)}
                           className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black py-2 rounded-xl text-[10px] font-black uppercase shadow-[0_0_15px_rgba(52,211,153,0.4)] transition-all"
                         >
                            EXECUTE_300_BROKERAGE
                         </button>
                       )}
                    </div>
                    
                    <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-neon-blue/5 blur-2xl rounded-full" />
                  </motion.div>
                ))}
              </AnimatePresence>
              {brokerageLeads.length === 0 && !isSourcing && (
                 <div className="col-span-full h-full flex flex-col items-center justify-center text-center p-20 border-2 border-dashed border-white/5 rounded-3xl opacity-20">
                    <Database className="w-12 h-12 mb-4" />
                    <p className="font-black text-xs uppercase tracking-widest">Waiting_For_Market_Signal...</p>
                 </div>
              )}
           </div>
        </div>
      </section>

      {/* Pipeline Visual Footer */}
      <footer className="bg-gradient-to-r from-neon-wine/20 via-black to-neon-blue/20 border-2 border-neon-wine rounded-[100px] p-6 px-12 mt-12 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center">
          <PipelineStage name="Lead Gen" index={0} />
          <PipelineStage name="Qualification" index={1} />
          <PipelineStage name="Proposal" active index={2} />
          <PipelineStage name="Negotiation" index={3} />
          <PipelineStage name="Won Business" index={4} />
        </div>
      </footer>
      {/* Global CSS for custom animations */}
      <style>{`
        @keyframes scan {
          from { transform: translateY(-100%) }
          to { transform: translateY(500%) }
        }
        @keyframes shine {
          to { transform: translateX(200%) }
        }
      `}</style>
    </div>
  );
}
