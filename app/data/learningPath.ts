export interface LearningLevel {
  level: "A1" | "A2" | "B1" | "B2" | "C1";
  title: string;
  goal: string;
  skillsToMaster: string[];
  recommendedSituations: string[];
  recommendedWordWebs: string[];
  recommendedChallenges: string[];
  aiWritingFocus: string;
}

export const learningPath: LearningLevel[] = [
  {
    level: "A1",
    title: "Survival Starter",
    goal: "Handle basic everyday situations with simple phrases and expressions.",
    skillsToMaster: [
      "Greetings and introductions",
      "Ordering food and drinks",
      "Asking for directions",
      "Basic shopping requests",
      "Simple present tense sentences"
    ],
    recommendedSituations: [
      "Greeting someone confidently",
      "Ordering coffee like a local",
      "Asking for help at work without sounding helpless",
      "Making small talk with a stranger"
    ],
    recommendedWordWebs: [
      "get", "make", "take", "look", "come", "go", "know", "think", "say", "give"
    ],
    recommendedChallenges: [
      "The Elevator Pitch",
      "The Coffee Order",
      "The Small Talk",
      "The Thank You"
    ],
    aiWritingFocus: "Write simple, clear sentences. Focus on subject-verb-object structure. Avoid complex clauses."
  },
  {
    level: "A2",
    title: "Everyday Explorer",
    goal: "Interact in routine tasks requiring a direct exchange of information.",
    skillsToMaster: [
      "Describing daily routines",
      "Making plans and arrangements",
      "Expressing likes and dislikes",
      "Past simple storytelling",
      "Basic comparison language"
    ],
    recommendedSituations: [
      "Saying no politely but firmly",
      "Expressing frustration without being rude",
      "Reacting to good news genuinely",
      "Making plans with friends",
      "Admitting you don't know something"
    ],
    recommendedWordWebs: [
      "find", "feel", "keep", "put", "show", "turn", "try", "use", "work", "call"
    ],
    recommendedChallenges: [
      "The Compliment",
      "The Boundary",
      "The Rejection",
      "The Clarification"
    ],
    aiWritingFocus: "Use connectors like 'because', 'but', and 'so'. Write 2-3 sentence responses. Use past tense for stories."
  },
  {
    level: "B1",
    title: "Independent Speaker",
    goal: "Deal with most situations likely to arise while traveling and produce connected text on familiar topics.",
    skillsToMaster: [
      "Giving opinions with reasons",
      "Explaining processes step by step",
      "Handling unexpected problems",
      "Future forms for predictions and plans",
      "Modal verbs for advice and possibility"
    ],
    recommendedSituations: [
      "Writing a professional email that doesn't sound stiff",
      "Sharing your opinion in a discussion",
      "Talking about movies, shows, or books",
      "Apologizing for being late",
      "Talking about health — doctor, pharmacy, calling in sick",
      "Travel — airport, hotel, asking for directions"
    ],
    recommendedWordWebs: [
      "provide", "require", "suggest", "consider", "improve", "develop", "support", "maintain", "achieve", "contribute"
    ],
    recommendedChallenges: [
      "The Opinion",
      "The Apology",
      "The Negotiation",
      "The Feedback",
      "The Cultural Bridge"
    ],
    aiWritingFocus: "Structure paragraphs with a main idea and supporting details. Use conditionals (if/when). Vary sentence length."
  },
  {
    level: "B2",
    title: "Confident Communicator",
    goal: "Interact with a degree of fluency that makes regular interaction with native speakers comfortable.",
    skillsToMaster: [
      "Participating actively in meetings",
      "Writing persuasive emails",
      "Narrating experiences with detail and nuance",
      "Using phrasal verbs naturally",
      "Expressing abstract ideas and hypothetical situations"
    ],
    recommendedSituations: [
      "Introducing yourself in a meeting",
      "Making a phone call confidently",
      "Asking for a raise or promotion",
      "Telling a story that keeps people hooked",
      "Negotiating a deadline extension",
      "Explaining a technical problem to non-technical people"
    ],
    recommendedWordWebs: [
      "negotiate", "prioritize", "evaluate", "implement", "facilitate", "streamline", "optimize", "delegate", "validate", "synthesize"
    ],
    recommendedChallenges: [
      "The Pitch",
      "The Metaphor",
      "The Transition",
      "The Empathy",
      "The Summary"
    ],
    aiWritingFocus: "Write with clear structure: introduction, body, conclusion. Use advanced connectors (nevertheless, furthermore, consequently). Add rhetorical questions for engagement."
  },
  {
    level: "C1",
    title: "Persuasive Professional",
    goal: "Express ideas fluently and spontaneously without much obvious searching for expressions. Use language flexibly for social, academic, and professional purposes.",
    skillsToMaster: [
      "Persuasive and diplomatic disagreement",
      "Stakeholder and executive communication",
      "Simplifying complex concepts for any audience",
      "Handling high-stakes interviews and negotiations",
      "Data-driven storytelling and business analysis"
    ],
    recommendedSituations: [
      "Pitching an idea to your team",
      "Presenting data without boring everyone",
      "Handling criticism gracefully",
      "Fixing a mistake you made",
      "Asking for mentorship or guidance",
      "Announcing something exciting to your team",
      "Solving a problem collaboratively"
    ],
    recommendedWordWebs: [
      "articulate", "leverage", "mitigate", "reconcile", "compel", "assert", "convey", "dispute", "reframe", "delineate"
    ],
    recommendedChallenges: [
      "The Pause",
      "The Full Circle",
      "The Dream",
      "The Invitation"
    ],
    aiWritingFocus: "Vary tone based on audience. Use sophisticated vocabulary precisely. Craft compelling openings and closings. Eliminate filler words and hedge phrases."
  }
];

export function getLevelDescription(level: string): string {
  const map: Record<string, string> = {
    A1: "Beginner — basic survival phrases",
    A2: "Elementary — everyday interaction",
    B1: "Intermediate — opinions, reasons, simple explanations",
    B2: "Upper-Intermediate — confident work/study communication",
    C1: "Advanced — professional, persuasive, nuanced communication"
  };
  return map[level] || level;
}

export function getNextLevel(current: string): string | null {
  const levels = ["A1", "A2", "B1", "B2", "C1"];
  const idx = levels.indexOf(current);
  return idx >= 0 && idx < levels.length - 1 ? levels[idx + 1] : null;
}

export default learningPath;
