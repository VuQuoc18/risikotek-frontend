"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  AlertTriangle,
  Building,
  User,
  Ship,
  Lock,
  Activity,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Search,
  CheckCircle2,
  Terminal,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
} from "lucide-react";

interface GraphNode {
  id: string;
  name: string;
  type: "shell" | "pep" | "shipping" | "sanctioned" | "port" | "escrow";
  riskScore: number;
  riskLevel: "CRITICAL" | "SEVERE" | "HIGH" | "MEDIUM" | "LOW";
  jurisdiction: string;
  details: string;
  cx: number;
  cy: number;
  r: number;
  color: string;
  connections: string[];
  packetText?: string;
}

const GRAPH_NODES: GraphNode[] = [
  {
    id: "n1",
    name: "Apex Meridian Global Corp",
    type: "shell",
    riskScore: 94,
    riskLevel: "CRITICAL",
    jurisdiction: "BVI / Cayman",
    details: "Pass-through holding entity cycling $14.2M across 4 shell accounts with zero physical commercial premises.",
    cx: 260,
    cy: 160,
    r: 28,
    color: "#ff6b35",
    connections: ["n2", "n3", "n4", "n6"],
    packetText: "$14.2M Wire",
  },
  {
    id: "n2",
    name: "Elena Rostova (Nominee)",
    type: "pep",
    riskScore: 82,
    riskLevel: "HIGH",
    jurisdiction: "Cyprus / Moscow",
    details: "Listed director for 47 distinct holding entities; verified 2nd-degree relative of sanctioned PEP.",
    cx: 105,
    cy: 85,
    r: 21,
    color: "#66e3dc",
    connections: ["n1"],
    packetText: "Nominee Link",
  },
  {
    id: "n3",
    name: "Pacific Horizon Shipping",
    type: "shipping",
    riskScore: 68,
    riskLevel: "MEDIUM",
    jurisdiction: "Singapore Port",
    details: "Customs bill of lading discrepancies detected: declared value 320% above benchmark HS 8542.",
    cx: 415,
    cy: 95,
    r: 22,
    color: "#66e3dc",
    connections: ["n1", "n5"],
    packetText: "Bill of Lading",
  },
  {
    id: "n4",
    name: "Vostok Trade Nexus",
    type: "sanctioned",
    riskScore: 98,
    riskLevel: "SEVERE",
    jurisdiction: "Dubai DMCC",
    details: "OFAC 50% Rule violation: 54.2% aggregated beneficial ownership held by sanctioned conglomerate.",
    cx: 395,
    cy: 285,
    r: 26,
    color: "#ff3366",
    connections: ["n1", "n6"],
    packetText: "OFAC 50% Match",
  },
  {
    id: "n5",
    name: "Rotterdam Transit Port",
    type: "port",
    riskScore: 35,
    riskLevel: "LOW",
    jurisdiction: "Netherlands",
    details: "Declared transit transshipment hub for maritime container freight.",
    cx: 485,
    cy: 185,
    r: 17,
    color: "#9fb0bd",
    connections: ["n3"],
    packetText: "Container #809",
  },
  {
    id: "n6",
    name: "Escrow Bridge Accounts",
    type: "escrow",
    riskScore: 89,
    riskLevel: "HIGH",
    jurisdiction: "Panama City",
    details: "Automated back-to-back fund pass-through with rapid 4-hour settlement intervals.",
    cx: 135,
    cy: 275,
    r: 22,
    color: "#ff8a5b",
    connections: ["n1", "n4"],
    packetText: "Pass-Through",
  },
];

const SIMULATION_STAGES = [
  {
    stage: 1,
    title: "1. Ingesting Panjiva Maritime Manifests & Banking Ledgers",
    desc: "Harmonizing 500+ customs bills of lading with international wire transfers.",
    activeNodeId: "n3",
    highlightLinks: ["n3-n5", "n1-n3"],
    status: "INGESTING DATA",
  },
  {
    stage: 2,
    title: "2. Entity Resolution: Unmasking Nominee Director Network",
    desc: "Resolved Elena Rostova managing 47 offshore shell companies in Cyprus.",
    activeNodeId: "n2",
    highlightLinks: ["n1-n2"],
    status: "ENTITY RESOLVED",
  },
  {
    stage: 3,
    title: "3. TBML Outlier Detection: +320% Price Misinvoicing",
    desc: "Apex Meridian Global detected routing $14.2M pass-through funds.",
    activeNodeId: "n1",
    highlightLinks: ["n1-n6", "n1-n4"],
    status: "TYPOLOGY FLAGGED",
  },
  {
    stage: 4,
    title: "4. Severe Sanctions Alert: OFAC 50% Rule Nexus Identified",
    desc: "Vostok Trade Nexus 54.2% beneficial ownership link unmasked & mapped.",
    activeNodeId: "n4",
    highlightLinks: ["n1-n4", "n4-n6"],
    status: "THREAT CONFIRMED",
  },
];

export const AmaliaStageGraph: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<GraphNode>(GRAPH_NODES[0]);
  const [filterMode, setFilterMode] = useState<"all" | "high-risk" | "trade">("all");
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [simulationIndex, setSimulationIndex] = useState<number>(0);

  // Typing effect query
  const queryText = "Find shell companies connected to PEP nominees in Cyprus with trade anomalies > $5M";
  const [typedText, setTypedText] = useState("");

  // Typing animation
  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx <= queryText.length) {
        setTypedText(queryText.slice(0, currentIdx));
        currentIdx++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  // Auto simulation loop
  useEffect(() => {
    if (!isSimulating) return;
    const timer = setInterval(() => {
      setSimulationIndex((prev) => {
        const next = (prev + 1) % SIMULATION_STAGES.length;
        const targetNode = GRAPH_NODES.find(
          (n) => n.id === SIMULATION_STAGES[next].activeNodeId
        );
        if (targetNode) setSelectedNode(targetNode);
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [isSimulating]);

  const currentStage = SIMULATION_STAGES[simulationIndex];

  const getNodeIcon = (type: GraphNode["type"]) => {
    switch (type) {
      case "shell":
        return <Building className="w-4 h-4" />;
      case "pep":
        return <User className="w-4 h-4" />;
      case "shipping":
        return <Ship className="w-4 h-4" />;
      case "sanctioned":
        return <Lock className="w-4 h-4" />;
      case "port":
        return <Layers className="w-4 h-4" />;
      case "escrow":
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getFilteredNodes = () => {
    if (filterMode === "high-risk") {
      return GRAPH_NODES.filter((n) => n.riskScore >= 80);
    }
    if (filterMode === "trade") {
      return GRAPH_NODES.filter((n) => n.type === "shipping" || n.type === "port" || n.id === "n1");
    }
    return GRAPH_NODES;
  };

  const visibleNodes = getFilteredNodes();
  const visibleNodeIds = new Set(visibleNodes.map((n) => n.id));

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-b from-[#0d263a]/95 via-[#071421]/95 to-[#05101a] border border-cyan/30 p-4 sm:p-6 shadow-2xl shadow-ink/90 overflow-hidden group">
      {/* Dynamic Background Cyber Glow */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-cyan/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-orange/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Natural Language NLP Query Simulation Bar */}
      <div className="mb-4 p-2.5 sm:p-3 rounded-xl bg-[#071421]/90 border border-white/10 flex items-center justify-between gap-3 shadow-inner">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="w-6 h-6 rounded-md bg-cyan/20 border border-cyan/40 flex items-center justify-center text-cyan flex-shrink-0">
            <Search className="w-3.5 h-3.5" />
          </div>
          <div className="font-mono text-xs text-white truncate flex items-center">
            <span className="text-cyan font-bold mr-1.5 hidden sm:inline">AMALIA&gt;</span>
            <span className="text-gray-200">{typedText}</span>
            <span className="inline-block w-1.5 h-3.5 bg-orange ml-1 animate-pulse" />
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan/10 text-cyan border border-cyan/30 hidden md:inline-flex items-center gap-1">
            <Cpu className="w-3 h-3" />
            <span>0.24s Latency</span>
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-green-500/15 text-green-400 border border-green-500/30 font-bold">
            99.4% MATCH
          </span>
        </div>
      </div>

      {/* Simulation Playback & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10 relative z-10 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all ${
              isSimulating
                ? "bg-orange text-ink shadow-md shadow-orange/30"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {isSimulating ? (
              <>
                <Pause className="w-3 h-3" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>▶ Run Investigation Simulation</span>
              </>
            )}
          </button>

          <span className="text-[11px] font-mono text-muted hidden sm:inline">
            Stage {currentStage.stage}/4
          </span>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium">
          <button
            onClick={() => setFilterMode("all")}
            className={`px-2.5 py-1 rounded-md transition-all ${
              filterMode === "all"
                ? "bg-cyan/20 text-cyan border border-cyan/40 font-bold"
                : "bg-white/5 text-muted hover:text-white"
            }`}
          >
            All Entities
          </button>
          <button
            onClick={() => setFilterMode("high-risk")}
            className={`px-2.5 py-1 rounded-md transition-all ${
              filterMode === "high-risk"
                ? "bg-orange/20 text-orange-light border border-orange/40 font-bold"
                : "bg-white/5 text-muted hover:text-white"
            }`}
          >
            High Risk
          </button>
          <button
            onClick={() => setFilterMode("trade")}
            className={`px-2.5 py-1 rounded-md transition-all ${
              filterMode === "trade"
                ? "bg-cyan/20 text-cyan border border-cyan/40 font-bold"
                : "bg-white/5 text-muted hover:text-white"
            }`}
          >
            Trade Path
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-3 items-center relative z-10">
        {/* SVG Graph Canvas */}
        <div className="lg:col-span-7 relative h-[320px] sm:h-[360px] flex items-center justify-center bg-[#051320]/90 rounded-xl border border-white/10 overflow-hidden shadow-inner">
          {/* Cyber matrix background grid */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, #66e3dc 1.2px, transparent 1.2px)`,
              backgroundSize: "22px 22px",
            }}
          />

          {/* Sonar Radar Sweep Line */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-[300px] h-[300px] rounded-full border border-cyan/30 animate-ping" style={{ animationDuration: "6s" }} />
            <div className="w-[450px] h-[450px] rounded-full border border-cyan/20 absolute" />
          </div>

          <svg
            viewBox="0 0 540 360"
            className="w-full h-full cursor-pointer select-none relative z-10"
          >
            <defs>
              <linearGradient id="line-grad-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff6b35" />
                <stop offset="100%" stopColor="#66e3dc" />
              </linearGradient>
              <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Connection Lines & Travelling Data Packets */}
            {GRAPH_NODES.map((node) =>
              node.connections.map((targetId) => {
                const targetNode = GRAPH_NODES.find((n) => n.id === targetId);
                if (!targetNode) return null;
                if (!visibleNodeIds.has(node.id) || !visibleNodeIds.has(targetNode.id)) {
                  return null;
                }

                const isConnectedToSelected =
                  node.id === selectedNode.id || targetNode.id === selectedNode.id;

                const isStageHighlighted =
                  currentStage.highlightLinks.includes(`${node.id}-${targetId}`) ||
                  currentStage.highlightLinks.includes(`${targetId}-${node.id}`);

                const isActiveLine = isConnectedToSelected || isStageHighlighted;

                return (
                  <g key={`${node.id}-${targetId}`}>
                    <line
                      x1={node.cx}
                      y1={node.cy}
                      x2={targetNode.cx}
                      y2={targetNode.cy}
                      stroke={
                        isStageHighlighted
                          ? "#ff6b35"
                          : isConnectedToSelected
                          ? "#66e3dc"
                          : "rgba(255,255,255,0.15)"
                      }
                      strokeWidth={isActiveLine ? 2.5 : 1.2}
                      strokeDasharray={isActiveLine ? "none" : "4 4"}
                      className="transition-all duration-300"
                    />

                    {/* Animated Data Packets Flowing on Line */}
                    {isActiveLine && (
                      <g>
                        <circle r="4" fill={isStageHighlighted ? "#ff6b35" : "#66e3dc"} filter="url(#neon-glow)">
                          <animateMotion
                            path={`M ${node.cx} ${node.cy} L ${targetNode.cx} ${targetNode.cy}`}
                            dur={isStageHighlighted ? "1.8s" : "2.5s"}
                            repeatCount="indefinite"
                          />
                        </circle>
                      </g>
                    )}
                  </g>
                );
              })
            )}

            {/* Render Nodes */}
            {visibleNodes.map((node) => {
              const isSelected = node.id === selectedNode.id;
              const isConnected =
                selectedNode.connections.includes(node.id) ||
                node.connections.includes(selectedNode.id);

              return (
                <g
                  key={node.id}
                  onClick={() => {
                    setSelectedNode(node);
                    setIsSimulating(false);
                  }}
                  className="cursor-pointer group"
                >
                  {/* Outer selection orbital ring */}
                  {isSelected && (
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r + 9}
                      fill="none"
                      stroke={node.color}
                      strokeWidth="1.5"
                      strokeDasharray="4 2"
                      className="animate-spin"
                      style={{ animationDuration: "10s" }}
                    />
                  )}

                  {/* Pulsing glow under high risk */}
                  {node.riskScore >= 80 && (
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r + 5}
                      fill={node.color}
                      opacity="0.25"
                      className="animate-ping"
                      style={{ animationDuration: "3.5s" }}
                    />
                  )}

                  {/* Node Circle */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill={isSelected ? "#071421" : "#0c2438"}
                    stroke={node.color}
                    strokeWidth={isSelected ? 3.5 : isConnected ? 2 : 1.5}
                    className="transition-all duration-200 hover:scale-110"
                    filter="url(#neon-glow)"
                  />

                  {/* Center glowing core */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isSelected ? 7 : 4}
                    fill={node.color}
                  />

                  {/* Label under node */}
                  <text
                    x={node.cx}
                    y={node.cy + node.r + 14}
                    textAnchor="middle"
                    fill={isSelected ? "#ffffff" : isConnected ? "#66e3dc" : "#a9bdc9"}
                    fontSize={isSelected ? "11" : "10"}
                    fontWeight={isSelected ? "800" : "500"}
                    className="font-sans pointer-events-none transition-colors"
                  >
                    {node.name.length > 16 ? `${node.name.slice(0, 15)}...` : node.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Interactive Hint */}
          <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-[11px] text-muted/90 bg-[#071421]/90 px-2.5 py-1 rounded-md border border-white/10 pointer-events-none">
            <Sparkles className="w-3 h-3 text-cyan" />
            <span>Click any node to inspect risk dossier</span>
          </div>
        </div>

        {/* Selected Entity Inspector Panel & Current Stage Simulation HUD */}
        <div className="lg:col-span-5 space-y-3">
          {/* Active Simulation Stage Narrative Card */}
          <div className="p-3.5 rounded-xl bg-orange/10 border border-orange/30">
            <div className="flex items-center justify-between text-[11px] font-mono text-orange mb-1">
              <span className="font-bold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 animate-pulse" />
                {currentStage.status}
              </span>
              <span>LIVE AMALIA TRACE</span>
            </div>
            <h5 className="font-display font-bold text-xs text-white">
              {currentStage.title}
            </h5>
            <p className="text-[11px] text-gray-300 mt-0.5 leading-snug">
              {currentStage.desc}
            </p>
          </div>

          {/* Entity Inspector Dossier */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-5 rounded-xl bg-[#051320] border border-white/15 shadow-lg space-y-3.5"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded bg-[#0d263a] text-cyan">
                      {getNodeIcon(selectedNode.type)}
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-muted">
                      {selectedNode.type.toUpperCase()} TARGET
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white font-display">
                    {selectedNode.name}
                  </h4>
                  <p className="text-xs text-muted font-mono">
                    Jurisdiction: <strong className="text-white">{selectedNode.jurisdiction}</strong>
                  </p>
                </div>

                {/* Risk Badge */}
                <div
                  className="flex flex-col items-end px-3 py-1 rounded-lg border text-right"
                  style={{
                    backgroundColor: `${selectedNode.color}15`,
                    borderColor: `${selectedNode.color}40`,
                    color: selectedNode.color,
                  }}
                >
                  <span className="text-[9px] font-mono uppercase font-bold tracking-wider">
                    {selectedNode.riskLevel}
                  </span>
                  <span className="text-base font-black font-mono leading-none mt-0.5">
                    {selectedNode.riskScore}/100
                  </span>
                </div>
              </div>

              {/* Detail narrative */}
              <div className="p-3 rounded-lg bg-[#071421] border border-white/5 text-xs text-gray-300 leading-relaxed">
                {selectedNode.details}
              </div>

              {/* Status info */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-muted">
                <div className="flex items-center gap-1.5 text-cyan">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan" />
                  <span>{selectedNode.connections.length} Multi-Hop Links Mapped</span>
                </div>
                <span className="font-mono text-green-400 text-[11px]">Audit Ready</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
