import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";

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

  useEffect(() => {
    // Get profile from localStorage
    const savedProfile = localStorage.getItem("quiz_result");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
      } catch (error) {
        console.error("Error parsing profile:", error);
      }
    }
    setIsLoading(false);
  }, []);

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
    <div className="quiz-container">
      <div className="results-container">
        <motion.div
          className="results-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>{profile.primaryProfile}</h1>
          <p>{profile.strategicMessage}</p>
        </motion.div>

        <motion.div
          className="score-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2>Vos Scores</h2>
          <div className="score-grid">
            <div className="score-item">
              <div className="score-item-label">Action</div>
              <div className="score-item-value">{profile.scores.action}</div>
            </div>
            <div className="score-item">
              <div className="score-item-label">Discipline</div>
              <div className="score-item-value">{profile.scores.discipline}</div>
            </div>
            <div className="score-item">
              <div className="score-item-label">Ambition</div>
              <div className="score-item-value">{profile.scores.ambition}</div>
            </div>
            <div className="score-item">
              <div className="score-item-label">Temps</div>
              <div className="score-item-value">{profile.scores.time}</div>
            </div>
            <div className="score-item">
              <div className="score-item-label">Risque</div>
              <div className="score-item-value">{profile.scores.risk}</div>
            </div>
            <div className="score-item">
              <div className="score-item-label">Maturité</div>
              <div className="score-item-value">{profile.maturityScore}</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="insight-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3>Votre Profil Psychologique</h3>
          <p>{profile.psychologicalInsight}</p>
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          style={{ textAlign: "center", marginTop: "var(--space-2xl)" }}
        >
          <button
            className="btn-primary"
            onClick={() => {
              localStorage.removeItem("quiz_progress");
              localStorage.removeItem("quiz_result");
              window.location.href = "/";
            }}
          >
            Refaire le Quiz
          </button>
        </motion.div>
      </div>
    </div>
  );
}
