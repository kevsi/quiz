import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import LottieAnimation from "../components/LottieAnimation";
import AnimatedBackground from "../components/AnimatedBackground";
import confettiAnimation from "../animations/confetti.json";
import successAnimation from "../animations/success.json";

interface UserProfile {
  scores: {
    action: number;
    risk: number;
    time: number;
    ambition: number;
    discipline: number;
  };
  primaryProfile:
    | "Ambitieux Prêt"
    | "Acteur Bloqué"
    | "Rêveur Motivé"
    | "Exécutant Méthodique"
    | "Débutant Sincère";
  maturityScore: number;
  urgencyScore: number;
  conversionPotential: number;
  recommendedPlan: "free" | "premium";
  strategicMessage: string;
  psychologicalInsight: string;
  sessionId: string;
  totalTimeSpent: number;
}

export default function ResultsPage() {
  const [searchParams] = useSearchParams();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    // Get profile from localStorage
    const savedProfile = localStorage.getItem("quiz_result");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
        // Trigger confetti after short delay
        setTimeout(() => setShowConfetti(true), 500);
        setTimeout(() => setShowConfetti(false), 5000);
      } catch (error) {
        console.error("Error parsing profile:", error);
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (profile) {
      controls.start(i => ({
        opacity: 1,
        y: 0,
        transition: {
          delay: i * 0.15,
          type: "spring",
          stiffness: 300,
          damping: 20,
        },
      }));
    }
  }, [profile, controls]);

  if (isLoading) {
    return (
      <div className="quiz-container">
        <div className="analyzing-screen">
          <h2>Chargement de vos résultats...</h2>
          <div className="progress-circle"></div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="quiz-container">
        <div className="analyzing-screen">
          <h2>Aucun résultat trouvé</h2>
          <p className="transition-message">
            Veuillez d'abord compléter le quiz.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container" style={{ position: "relative", overflow: "hidden" }}>
      {showConfetti && (
        <motion.div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: "none",
            zIndex: 999,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LottieAnimation
            animationData={confettiAnimation}
            loop={true}
            width="100%"
            height="100%"
          />
        </motion.div>
      )}
      <div className="results-container">
        <motion.div
          className="results-header"
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 20,
            duration: 0.8 
          }}
        >
          <motion.div
            style={{ display: "inline-block", marginBottom: "16px" }}
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            <LottieAnimation
              animationData={successAnimation}
              loop={true}
              width="80px"
              height="80px"
            />
          </motion.div>
          <motion.h1
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background: "linear-gradient(90deg, hsl(var(--text-dark)), hsl(var(--primary)), hsl(var(--text-dark)))",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {profile.primaryProfile}
          </motion.h1>
          <p>{profile.strategicMessage}</p>
        </motion.div>

        <motion.div
          className="score-section"
          custom={1}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={controls}
        >
          <h2>Vos Scores</h2>
          <div className="score-grid">
            {[
              { label: "Action", value: profile.scores.action, delay: 0 },
              { label: "Discipline", value: profile.scores.discipline, delay: 0.1 },
              { label: "Ambition", value: profile.scores.ambition, delay: 0.2 },
              { label: "Temps", value: profile.scores.time, delay: 0.3 },
              { label: "Risque", value: profile.scores.risk, delay: 0.4 },
              { label: "Maturité", value: profile.maturityScore, delay: 0.5 },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="score-item"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  delay: 0.5 + item.delay,
                  type: "spring",
                  stiffness: 400,
                  damping: 15,
                }}
                whileHover={{
                  scale: 1.08,
                  rotate: [0, -2, 2, 0],
                  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
                  transition: {
                    type: "spring",
                    stiffness: 500,
                  },
                }}
                style={{ cursor: "default" }}
              >
                <div className="score-item-label">{item.label}</div>
                <motion.div
                  className="score-item-value"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + item.delay }}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 1 + item.delay,
                      type: "spring",
                      stiffness: 300,
                    }}
                  >
                    {item.value}
                  </motion.span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="insight-section"
          custom={2}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={controls}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 12px 30px rgba(169, 206, 244, 0.3)",
            transition: {
              type: "spring",
              stiffness: 400,
            },
          }}
        >
          <h3>Votre Profil Psychologique</h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            {profile.psychologicalInsight}
          </motion.p>
        </motion.div>

        <motion.div
          className="score-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2>Métriques Clés</h2>
          <div className="score-grid">
            <div className="score-item">
              <div className="score-item-label">Urgence</div>
              <div className="score-item-value">{profile.urgencyScore}</div>
            </div>
            <div className="score-item">
              <div className="score-item-label">Conversion</div>
              <div className="score-item-value">
                {profile.conversionPotential}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="insight-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3>Plan Recommandé</h3>
          <p style={{ marginBottom: "16px", fontWeight: 600 }}>
            {profile.recommendedPlan === "premium" ? "Plan Premium" : "Plan Gratuit"}
          </p>
          {profile.recommendedPlan === "premium" ? (
            <p>
              Basé sur votre profil et votre potentiel de conversion, nous vous
              recommandons notre plan Premium pour accélérer votre succès.
            </p>
          ) : (
            <p>
              Commencez avec notre plan gratuit pour explorer les
              fonctionnalités de base et progresser à votre rythme.
            </p>
          )}
        </motion.div>

        <motion.div
          custom={4}
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          style={{ textAlign: "center", marginTop: "var(--space-2xl)" }}
        >
          <motion.button
            className="btn-primary"
            onClick={() => {
              localStorage.removeItem("quiz_progress");
              localStorage.removeItem("quiz_result");
              window.location.href = "/";
            }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 12px 30px rgba(169, 206, 244, 0.4)",
              y: -4,
            }}
            whileTap={{
              scale: 0.95,
              y: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 10,
            }}
          >
            Refaire le Quiz
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
