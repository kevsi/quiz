import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Target,
  Clock,
  AlertCircle,
  Users,
  TrendingDown,
  Calendar,
  BookOpen,
  Wallet,
  Sparkles,
} from "lucide-react";

// Configuration des icônes par étape
const STEP_ICONS: Record<
  number,
  { Icon: React.ComponentType<any>; animation: string; color: string; label: string }
> = {
  1: {
    Icon: Lightbulb,
    animation: "pulse-glow",
    color: "#f59e0b",
    label: "Réflexion...",
  },
  2: {
    Icon: Target,
    animation: "expand-rotate",
    color: "#ef4444",
    label: "Ambition...",
  },
  3: {
    Icon: Clock,
    animation: "tick-tock",
    color: "#3b82f6",
    label: "Timing...",
  },
  4: {
    Icon: AlertCircle,
    animation: "shake-fade",
    color: "#f97316",
    label: "Analyse...",
  },
  5: {
    Icon: Users,
    animation: "bounce-connect",
    color: "#8b5cf6",
    label: "Préférence...",
  },
  6: {
    Icon: TrendingDown,
    animation: "wave-up",
    color: "#dc2626",
    label: "Expérience...",
  },
  7: {
    Icon: Calendar,
    animation: "flip-pages",
    color: "#10b981",
    label: "Projection...",
  },
  8: {
    Icon: BookOpen,
    animation: "book-open",
    color: "#6366f1",
    label: "Apprentissage...",
  },
  9: {
    Icon: Wallet,
    animation: "coin-flip",
    color: "#059669",
    label: "Budget...",
  },
  10: {
    Icon: Sparkles,
    animation: "sparkle-burst",
    color: "#a9cef4",
    label: "Finalisation...",
  },
};

interface StepTransitionProps {
  step: number;
  onComplete: () => void;
}

export default function StepTransition({ step, onComplete }: StepTransitionProps) {
  const config = STEP_ICONS[step];
  const { Icon, animation, color, label } = config;

  // Auto-completion after 1.5s
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500);

    return () => clearTimeout(timer);
  }, [step, onComplete]);

  return (
    <motion.div
      className="step-transition"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`icon-wrapper animation-${animation}`}>
        <Icon size={64} color={color} strokeWidth={2} />
      </div>

      <motion.p
        className="transition-label"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {label}
      </motion.p>

      {/* Loading dots */}
      <div className="loading-dots">
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
        />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
        />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
        />
      </div>
    </motion.div>
  );
}
