export type Axis = "ACTION" | "RISK" | "TIME" | "AMBITION" | "DISCIPLINE";
export type EmotionalIntensity = "light" | "medium" | "confronting" | "emotional";

export interface QuizChoice {
  text: string;
  weight: number; // 1-5
  feedback?: string;
  emoji?: string;
}

export interface QuizQuestion {
  id: number;
  axis: Axis;
  text: string;
  typingAnimation?: {
    initialText: string;
    backspaceFrom: string;
    finalText: string;
    pauseDuration: number;
  };
  choices: QuizChoice[];
  emotionalIntensity: EmotionalIntensity;
}

export interface QuizResponse {
  questionId: number;
  choiceIndex: number;
  axis: string;
  weight: number;
  timestamp: Date;
  timeSpent: number; // en secondes
}

export interface UserProfile {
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
  responses: QuizResponse[];
  completedAt: Date;
  totalTimeSpent: number;
}

export const PSYCHOLOGICAL_AXES = {
  ACTION: {
    name: "Niveau de passage à l'action",
    weight: 0.3,
    description: "Capacité à transformer intention en action",
  },
  RISK: {
    name: "Tolérance au risque",
    weight: 0.1,
    description: "Acceptation de l'incertitude et investissement",
  },
  TIME: {
    name: "Disponibilité réelle",
    weight: 0.1,
    description: "Temps réellement consacrable au projet",
  },
  AMBITION: {
    name: "Ambition financière",
    weight: 0.2,
    description: "Niveau d'objectif financier visé",
  },
  DISCIPLINE: {
    name: "Capacité d'exécution",
    weight: 0.3,
    description: "Consistance et rigueur dans l'action",
  },
};

export const QUESTIONS: QuizQuestion[] = [
  // QUESTION 1 - AXE: ACTION (Légère - Introduction)
  {
    id: 1,
    axis: "ACTION",
    emotionalIntensity: "light",
    typingAnimation: {
      initialText: "Est-ce que vous êtes passé à l'acte",
      backspaceFrom: "passé à l'acte",
      finalText: "... enfin je veux dire... prêt à agir maintenant ?",
    },
    text: "Est-ce que vous êtes passé à l'acte... enfin je veux dire... prêt à agir maintenant ?",
    choices: [
      {
        text: "✅ Oui, mais sans résultats concrets",
        weight: 3,
        feedback: "On va changer ça.",
      },
      {
        text: "⏳ Non, je réfléchis encore trop",
        weight: 1,
        feedback: "Le temps de réflexion est terminé.",
      },
      {
        text: "🔄 J'ai commencé puis abandonné",
        weight: 2,
        feedback: "Cette fois sera différente.",
      },
    ],
  },

  // QUESTION 2 - AXE: AMBITION (Légère - Objectif)
  {
    id: 2,
    axis: "AMBITION",
    emotionalIntensity: "light",
    typingAnimation: {
      initialText: "Vous voulez gagner de l'argent",
      backspaceFrom: "gagner de l'argent",
      finalText: "... ou vraiment transformer votre vie ?",
    },
    text: "Vous voulez gagner de l'argent... ou vraiment transformer votre vie ?",
    choices: [
      {
        text: "💰 200-500€/mois en extra",
        weight: 2,
        feedback: "Commençons petit, intelligemment.",
      },
      {
        text: "💼 Remplacer mon salaire actuel",
        weight: 4,
        feedback: "Ambitieux. J'aime ça.",
      },
      {
        text: "🚀 Créer une vraie liberté financière",
        weight: 5,
        feedback: "On va structurer ça sérieusement.",
      },
    ],
  },

  // QUESTION 3 - AXE: TIME (Medium - Réalité)
  {
    id: 3,
    axis: "TIME",
    emotionalIntensity: "medium",
    text: "Combien de temps vous pouvez VRAIMENT consacrer chaque jour ?",
    choices: [
      { text: "⏰ 30 min max (vie chargée)", weight: 2 },
      { text: "🕐 1-2h par jour (motivé)", weight: 4 },
      { text: "⚡ 3h+ (très déterminé)", weight: 5 },
    ],
  },

  // QUESTION 4 - AXE: ACTION (Confrontante - Blocage)
  {
    id: 4,
    axis: "ACTION",
    emotionalIntensity: "confronting",
    typingAnimation: {
      initialText: "Soyons honnêtes",
      backspaceFrom: "honnêtes",
      finalText: " honnêtes... Qu'est-ce qui vous BLOQUE vraiment ?",
    },
    text: "Soyons honnêtes... Qu'est-ce qui vous BLOQUE vraiment ?",
    choices: [
      {
        text: "🤷 Je ne sais pas par où commencer",
        weight: 1,
        feedback: "Un plan clair va tout débloquer.",
      },
      {
        text: "😰 J'ai peur de me planter",
        weight: 2,
        feedback: "La peur se combat par l'action structurée.",
      },
      {
        text: "⏳ Je procrastine sans cesse",
        weight: 1,
        feedback: "On va régler ça. Ensemble.",
      },
    ],
  },

  // QUESTION 5 - AXE: DISCIPLINE (Medium - Style de travail)
  {
    id: 5,
    axis: "DISCIPLINE",
    emotionalIntensity: "medium",
    text: "Vous préférez travailler...",
    choices: [
      { text: "👤 Seul, à mon rythme", weight: 2 },
      { text: "📋 En suivant un système clair", weight: 4 },
      { text: "🎯 Avec du coaching régulier", weight: 5 },
    ],
  },

  // QUESTION 6 - AXE: RISK (Confrontante - Validation)
  {
    id: 6,
    axis: "RISK",
    emotionalIntensity: "confronting",
    text: "Votre plus gros échec récent, c'était quoi ?",
    choices: [
      {
        text: "📚 Formation achetée jamais finie",
        weight: 2,
        feedback: "Pas cette fois. Promis.",
      },
      {
        text: "💸 Argent perdu dans un projet foireux",
        weight: 3,
        feedback: "Tu vas apprendre à valider avant d'investir.",
      },
      {
        text: "🔄 Papillonner sans jamais finir",
        weight: 1,
        feedback: "On va créer de la discipline.",
      },
    ],
  },

  // QUESTION 7 - AXE: AMBITION (Emotionnelle - Projection)
  {
    id: 7,
    axis: "AMBITION",
    emotionalIntensity: "emotional",
    text: "Dans 6 mois, si tout se passe bien, vous voulez...",
    choices: [
      { text: "📈 Des revenus réguliers confirmés", weight: 4 },
      { text: "🎓 Maîtriser une vraie compétence", weight: 3 },
      { text: "🏆 Avoir lancé mon propre projet", weight: 5 },
    ],
  },

  // QUESTION 8 - AXE: DISCIPLINE (Medium - Apprentissage)
  {
    id: 8,
    axis: "DISCIPLINE",
    emotionalIntensity: "medium",
    text: "Vous apprenez mieux comment ?",
    choices: [
      { text: "📖 Je lis et j'applique direct", weight: 3 },
      { text: "🎥 Tutoriels vidéo + pratique", weight: 4 },
      { text: "👨‍🏫 Guidé étape par étape", weight: 5 },
    ],
  },

  // QUESTION 9 - AXE: RISK (Confrontante - Engagement)
  {
    id: 9,
    axis: "RISK",
    emotionalIntensity: "confronting",
    text: "Budget réaliste pour démarrer sérieusement ?",
    choices: [
      {
        text: "🆓 Zéro (je teste d'abord)",
        weight: 1,
        feedback: "OK. On va commencer sans risque.",
      },
      {
        text: "💳 50-100€ (investissement mesuré)",
        weight: 3,
      },
      {
        text: "💰 200€+ (prêt à investir)",
        weight: 5,
        feedback: "Sérieux. J'apprécie.",
      },
    ],
  },

  // QUESTION 10 - AXE: ACTION (Emotionnelle maximale - Déclencheur)
  {
    id: 10,
    axis: "ACTION",
    emotionalIntensity: "emotional",
    text: "Dernière question : Qu'est-ce qui vous ferait VRAIMENT passer à l'action ?",
    choices: [
      {
        text: "✅ Un plan clair que je suis enfin",
        weight: 4,
        feedback: "Tu l'auras. Précis. Actionnable.",
      },
      {
        text: "🤝 Quelqu'un qui me tient responsable",
        weight: 5,
        feedback: "On va te challenger. Tous les jours.",
      },
      {
        text: "⚡ Une méthode qui a VRAIMENT marché",
        weight: 5,
        feedback: "Tu vas voir des résultats. Rapidement.",
      },
    ],
  },
];

export const PROFILE_TITLES: Record<UserProfile["primaryProfile"], string> = {
  "Ambitieux Prêt": "Votre profil est exceptionnel.",
  "Acteur Bloqué": "Vous avez le potentiel. Il manque la structure.",
  "Rêveur Motivé": "Votre motivation est là. Passons à l'action.",
  "Exécutant Méthodique": "Vous êtes discipliné. Optimisons votre stratégie.",
  "Débutant Sincère": "Parfait. On commence ensemble.",
};

export const PROFILE_MESSAGES: Record<
  UserProfile["primaryProfile"],
  { strategic: string; psychological: string }
> = {
  "Ambitieux Prêt": {
    strategic:
      "Vous avez le profil d'un entrepreneur qui réussit. Vous êtes prêt à passer à l'échelle.",
    psychological:
      "Haute capacité d'action + discipline solide. Votre principal défi : structurer votre exécution pour maximiser les résultats.",
  },
  "Acteur Bloqué": {
    strategic:
      "Vous avez le potentiel, mais il manque la structure pour transformer votre énergie en résultats.",
    psychological:
      "Fort passage à l'action mais manque de consistance. Un système clair et des jalons réguliers vont débloquer votre potentiel.",
  },
  "Rêveur Motivé": {
    strategic:
      "Votre motivation est exceptionnelle. Il est temps de la canaliser dans un plan d'action concret.",
    psychological:
      "Grande ambition mais besoin de passer du rêve à l'exécution. Un accompagnement structuré va accélérer votre démarrage.",
  },
  "Exécutant Méthodique": {
    strategic:
      "Vous êtes discipliné et méthodique. Avec la bonne direction, vous allez construire quelque chose de solide.",
    psychological:
      "Excellente capacité d'exécution. Optimisez votre stratégie et vos priorités pour accélérer vos résultats.",
  },
  "Débutant Sincère": {
    strategic:
      "Vous êtes au début du chemin, et c'est parfait. On va construire ensemble, étape par étape.",
    psychological:
      "Début de parcours entrepreneurial. Besoin d'un cadre clair, d'étapes progressives et d'un accompagnement rassurant.",
  },
};

export function generateSessionId(): string {
  return `quiz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function calculateAxisScore(
  responses: QuizResponse[],
  axis: Axis
): number {
  const axisResponses = responses.filter((r) => r.axis === axis);
  if (axisResponses.length === 0) return 0;

  const totalWeight = axisResponses.reduce((sum, r) => sum + r.weight, 0);
  const maxPossibleWeight = axisResponses.length * 5;

  return Math.round((totalWeight / maxPossibleWeight) * 100);
}

export function calculateUrgency(
  scores: UserProfile["scores"],
  responses: QuizResponse[]
): number {
  const ambitionFactor = scores.ambition * 0.4;
  const timeFactor = scores.time * 0.3;

  const blocageResponse = responses.find((r) => r.questionId === 4);
  const blocageFactor = blocageResponse
    ? (5 - blocageResponse.weight) * 6
    : 0;

  return Math.min(
    100,
    Math.round(ambitionFactor + timeFactor + blocageFactor)
  );
}

export function determineProfile(
  scores: UserProfile["scores"],
  maturityScore: number
): UserProfile["primaryProfile"] {
  // Profil "Ambitieux Prêt" - haute maturité globale
  if (maturityScore >= 75 && scores.discipline >= 60) {
    return "Ambitieux Prêt";
  }

  // Profil "Acteur Bloqué" - action élevée mais discipline faible
  if (scores.action >= 60 && scores.discipline < 50) {
    return "Acteur Bloqué";
  }

  // Profil "Rêveur Motivé" - ambition élevée mais action faible
  if (scores.ambition >= 70 && scores.action < 50) {
    return "Rêveur Motivé";
  }

  // Profil "Exécutant Méthodique" - discipline élevée
  if (scores.discipline >= 60 && scores.action >= 50) {
    return "Exécutant Méthodique";
  }

  // Profil par défaut
  return "Débutant Sincère";
}

export function calculateProfile(responses: QuizResponse[]): UserProfile {
  const scores = {
    action: calculateAxisScore(responses, "ACTION"),
    risk: calculateAxisScore(responses, "RISK"),
    time: calculateAxisScore(responses, "TIME"),
    ambition: calculateAxisScore(responses, "AMBITION"),
    discipline: calculateAxisScore(responses, "DISCIPLINE"),
  };

  const maturityScore = Math.round(
    scores.action * 0.3 +
      scores.discipline * 0.3 +
      scores.ambition * 0.2 +
      scores.time * 0.1 +
      scores.risk * 0.1
  );

  const urgencyScore = calculateUrgency(scores, responses);

  const primaryProfile = determineProfile(scores, maturityScore);

  const conversionPotential = Math.round(
    maturityScore * 0.4 + urgencyScore * 0.3 + scores.ambition * 0.3
  );

  const messages = PROFILE_MESSAGES[primaryProfile];

  const lastResponse = responses[responses.length - 1];
  const firstResponse = responses[0];
  const totalTimeSpent = lastResponse
    ? Math.round(
        (lastResponse.timestamp.getTime() - firstResponse.timestamp.getTime()) /
          1000
      )
    : 0;

  return {
    scores,
    maturityScore,
    urgencyScore,
    conversionPotential,
    primaryProfile,
    recommendedPlan: conversionPotential > 60 ? "premium" : "free",
    strategicMessage: messages.strategic,
    psychologicalInsight: messages.psychological,
    sessionId: generateSessionId(),
    responses,
    completedAt: new Date(),
    totalTimeSpent,
  };
}
