import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepTransition from "../components/StepTransition";
import {
  QUESTIONS,
  PROFILE_TITLES,
  calculateProfile,
  generateSessionId,
  QuizResponse,
  QuizQuestion,
} from "../constants/quizData";

// Sub-components
const ProgressBar: React.FC<{
  current: number;
  total: number;
  percentage: number;
}> = ({ current, total, percentage }) => {
  return (
    <div className="progress-wrapper">
      <div className="progress-track">
        <motion.div
          className="progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
      <p className="progress-text">
        Question {current} sur {total}
      </p>
    </div>
  );
};

const ChoiceCard: React.FC<{
  choice: {
    text: string;
    weight: number;
    feedback?: string;
    emoji?: string;
  };
  index: number;
  onSelect: () => void;
  disabled: boolean;
  isSelected: boolean;
}> = ({ choice, index, onSelect, disabled, isSelected }) => {
  return (
    <motion.div
      className={`choice-card ${isSelected ? "selected" : ""}`}
      onClick={() => !disabled && onSelect()}
      whileHover={
        !disabled
          ? {
              y: -4,
              scale: 1.02,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
            }
          : {}
      }
      whileTap={!disabled ? { scale: 0.98 } : {}}
      disabled={disabled}
    >
      <span className="choice-text">{choice.text}</span>
      <motion.span
        className="checkmark"
        initial={{ scale: 0, opacity: 0 }}
        animate={
          isSelected
            ? {
                scale: 1,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 500,
                  damping: 15,
                },
              }
            : {}
        }
      >
        ✓
      </motion.span>
    </motion.div>
  );
};

const FeedbackMessage: React.FC<{ message: string }> = ({ message }) => {
  return (
    <motion.div
      className="feedback-message"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {message}
    </motion.div>
  );
};

const QuestionScreen: React.FC<{
  question: QuizQuestion;
  onAnswer: (choiceIndex: number, choice: any) => void;
  isTransitioning: boolean;
  selectedChoice: number | null;
}> = ({ question, onAnswer, isTransitioning, selectedChoice }) => {
  const [displayText, setDisplayText] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [showChoices, setShowChoices] = useState(false);

  const isMounted = useRef(true);
  const animationController = useRef<any>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMounted.current = false;
      if (animationController.current) {
        animationController.current.cancel = true;
      }
    };
  }, []);

  // Main animation effect - depends on question.id only
  useEffect(() => {
    // Reset state for new question
    setDisplayText("");
    setIsAnimating(true);
    setShowChoices(false);
    isMounted.current = true;

    // Create new controller
    animationController.current = { cancel: false };

    // Start animation
    startTypingAnimation();

    // Cleanup
    return () => {
      if (animationController.current) {
        animationController.current.cancel = true;
      }
    };
  }, [question.id]); // IMPORTANT: Depend on question.id only

  async function startTypingAnimation() {
    const controller = animationController.current;

    // If no typing animation, show text immediately
    if (!question.typingAnimation) {
      setDisplayText(question.text || "");
      setIsAnimating(false);
      setShowChoices(true);
      return;
    }

    const { initialText, backspaceFrom, finalText } = question.typingAnimation;

    // Validate data
    if (!initialText || !finalText) {
      console.error(
        "Invalid typing animation config:",
        question.typingAnimation
      );
      setDisplayText(question.text || "");
      setIsAnimating(false);
      setShowChoices(true);
      return;
    }

    try {
      // PHASE 1: Type initial text
      await typeCharacters(initialText, 50, controller);
      if (controller.cancel || !isMounted.current) return;

      // PHASE 2: Pause
      await pause(500, controller);
      if (controller.cancel || !isMounted.current) return;

      // PHASE 3: Delete target word (if specified)
      if (backspaceFrom) {
        const deleteCount = backspaceFrom.length;
        await deleteCharacters(deleteCount, 30, controller);
        if (controller.cancel || !isMounted.current) return;

        // Small pause after backspace
        await pause(200, controller);
        if (controller.cancel || !isMounted.current) return;
      }

      // PHASE 4: Type final text
      await typeCharacters(finalText, 50, controller);
      if (controller.cancel || !isMounted.current) return;

      // Animation complete
      setIsAnimating(false);
      setShowChoices(true);
    } catch (error) {
      console.error("Typing animation error:", error);
      // Fallback: show full text
      const fallbackText = initialText + (finalText || "");
      setDisplayText(fallbackText);
      setIsAnimating(false);
      setShowChoices(true);
    }
  }

  // Function to type characters
  function typeCharacters(
    text: string,
    speed: number,
    controller: any
  ): Promise<void> {
    return new Promise((resolve) => {
      if (!text) {
        resolve();
        return;
      }

      let index = 0;

      const typeNext = () => {
        if (controller.cancel || !isMounted.current) {
          resolve();
          return;
        }

        if (index < text.length) {
          setDisplayText((prev) => prev + text[index]);
          index++;
          setTimeout(typeNext, speed);
        } else {
          resolve();
        }
      };

      typeNext();
    });
  }

  // Function to delete characters
  function deleteCharacters(
    count: number,
    speed: number,
    controller: any
  ): Promise<void> {
    return new Promise((resolve) => {
      let deleted = 0;

      const deleteNext = () => {
        if (controller.cancel || !isMounted.current) {
          resolve();
          return;
        }

        if (deleted < count) {
          setDisplayText((prev) => prev.slice(0, -1));
          deleted++;
          setTimeout(deleteNext, speed);
        } else {
          resolve();
        }
      };

      deleteNext();
    });
  }

  // Pause function
  function pause(ms: number, controller: any): Promise<void> {
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        if (!controller.cancel && isMounted.current) {
          resolve();
        }
      }, ms);

      controller.pauseTimeout = timeout;
    });
  }

  return (
    <motion.div
      key={question.id}
      className="question-wrapper"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <h2 className="question-text">
        {displayText}
        {isAnimating && <span className="cursor">|</span>}
      </h2>

      {showChoices && (
        <motion.div
          className="choices-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          {question.choices.map((choice, index) => (
            <ChoiceCard
              key={`choice-${question.id}-${index}`}
              choice={choice}
              index={index}
              onSelect={() => onAnswer(index, choice)}
              disabled={isTransitioning}
              isSelected={selectedChoice === index}
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

const AnalyzingScreen: React.FC<{ profile: any }> = ({ profile }) => {
  const [phase, setPhase] = useState<"analyzing" | "transition" | "redirect">(
    "analyzing"
  );
  const [displayMessage, setDisplayMessage] = useState("");

  useEffect(() => {
    // Phase 1: Analyse (2 secondes)
    const timer1 = setTimeout(() => {
      setPhase("transition");

      const message =
        profile.urgencyScore > 70
          ? "Détection d'un fort potentiel d'action..."
          : "Calcul de votre plan personnalisé...";

      setDisplayMessage(message);
    }, 2000);

    // Phase 2: Message de transition (1.5 secondes), then redirect
    const timer2 = setTimeout(() => {
      // Save profile to localStorage
      localStorage.setItem("quiz_result", JSON.stringify(profile));
      localStorage.removeItem("quiz_progress");

      // Redirect to results
      window.location.href = "/results";
    }, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [profile]);

  return (
    <motion.div
      className="analyzing-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {phase === "analyzing" && (
        <>
          <h2>Analyse de votre profil...</h2>
          <div className="progress-circle"></div>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </>
      )}

      {phase === "transition" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>{PROFILE_TITLES[profile.primaryProfile]}</h2>
          <p className="transition-message">{displayMessage}</p>
        </motion.div>
      )}
    </motion.div>
  );
};

const ResumePrompt: React.FC<{
  savedData: { step: number };
  onResume: () => void;
  onRestart: () => void;
}> = ({ savedData, onResume, onRestart }) => {
  return (
    <motion.div
      className="resume-prompt"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h3>Continuer votre quiz ?</h3>
      <p>Vous étiez à la question {savedData.step} sur 10</p>
      <div className="resume-actions">
        <button className="btn-primary" onClick={onResume}>
          Reprendre
        </button>
        <button className="btn-secondary" onClick={onRestart}>
          Recommencer
        </button>
      </div>
    </motion.div>
  );
};


// Main Quiz Component
export default function QuizPage() {
  const STORAGE_KEY = "quiz_progress";
  const EXPIRY_HOURS = 24;

  const [currentStep, setCurrentStep] = useState(1);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [sessionId] = useState(generateSessionId());
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [savedData, setSavedData] = useState<{
    step: number;
    responses: QuizResponse[];
  } | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [showTransition, setShowTransition] = useState(false);

  // Load progress on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (Date.now() > data.expiresAt) {
          localStorage.removeItem(STORAGE_KEY);
          return;
        }

        if (data.step > 1 && data.step <= 10) {
          setSavedData(data);
          setShowResumePrompt(true);
        }
      } catch (error) {
        console.error("Error loading quiz progress:", error);
      }
    }

    // Prevent refresh when quiz is in progress
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (currentStep > 1 && currentStep < 10 && responses.length > 0) {
        e.preventDefault();
        e.returnValue = "Vous allez perdre votre progression";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  // Save progress
  useEffect(() => {
    if (currentStep > 1 && currentStep <= 10 && responses.length > 0) {
      const data = {
        step: currentStep,
        responses,
        timestamp: Date.now(),
        expiresAt: Date.now() + EXPIRY_HOURS * 60 * 60 * 1000,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [currentStep, responses]);

  const handleResume = () => {
    if (savedData) {
      setCurrentStep(savedData.step);
      setResponses(savedData.responses);
      setShowResumePrompt(false);
    }
  };

  const handleRestart = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCurrentStep(1);
    setResponses([]);
    setSelectedChoice(null);
    setShowResumePrompt(false);
  };

  const handleAnswer = (choiceIndex: number, choice: any) => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setSelectedChoice(choiceIndex);

    // Show feedback if available
    if (choice.feedback) {
      setFeedbackMessage(choice.feedback);
      setShowFeedback(true);

      setTimeout(() => setShowFeedback(false), 1800);
    }

    // Record response
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    const response: QuizResponse = {
      questionId: currentStep,
      choiceIndex,
      axis: QUESTIONS[currentStep - 1].axis,
      weight: choice.weight,
      timestamp: new Date(),
      timeSpent,
    };

    const newResponses = [...responses, response];
    setResponses(newResponses);

    // Transition to next question or results
    setTimeout(() => {
      if (currentStep === 10) {
        // Calculate and show profile
        const calculatedProfile = calculateProfile(newResponses);
        setProfile(calculatedProfile);
        setCurrentStep(11);
        setSelectedChoice(null);
        setIsTransitioning(false);
      } else {
        // Show transition screen
        setShowTransition(true);
        setSelectedChoice(null);
        setIsTransitioning(false);
      }
    }, 400);
  };

  const handleTransitionComplete = () => {
    setShowTransition(false);
    setCurrentStep(currentStep + 1);
    setQuestionStartTime(Date.now());
  };

  if (showResumePrompt && savedData) {
    return (
      <div className="quiz-container">
        <ResumePrompt
          savedData={savedData}
          onResume={handleResume}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  const percentage = (currentStep / 10) * 100;

  return (
    <div className="quiz-container">
      {currentStep <= 10 && !showTransition && (
        <ProgressBar
          current={currentStep}
          total={10}
          percentage={percentage}
        />
      )}

      <div className="quiz-content">
        <AnimatePresence mode="wait">
          {showTransition ? (
            <StepTransition
              key={`transition-${currentStep}`}
              step={currentStep + 1}
              onComplete={handleTransitionComplete}
            />
          ) : currentStep <= 10 ? (
            <QuestionScreen
              key={currentStep}
              question={QUESTIONS[currentStep - 1]}
              onAnswer={handleAnswer}
              isTransitioning={isTransitioning}
              selectedChoice={selectedChoice}
            />
          ) : profile ? (
            <AnalyzingScreen key="analyzing" profile={profile} />
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {showFeedback && <FeedbackMessage message={feedbackMessage} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
