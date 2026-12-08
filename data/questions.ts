export type Question = {
  id: number;
  emoji: string;
  prompt: string;
  answers: [string, string, string, string];
  correctIndex: number;
  fact: string;
};

export const geographyQuestions: Question[] = [
  {
    id: 1,
    emoji: "🦘",
    prompt: "What is the capital city of Australia?",
    answers: ["Sydney", "Canberra", "Melbourne", "Perth"],
    correctIndex: 1,
    fact: "Canberra was purpose-built as a compromise, because Sydney and Melbourne both wanted the title.",
  },
  {
    id: 2,
    emoji: "🌊",
    prompt: "Which is the largest ocean on Earth?",
    answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctIndex: 3,
    fact: "The Pacific covers about a third of the planet's surface, more than all the land combined.",
  },
  {
    id: 3,
    emoji: "🏰",
    prompt: "What is the smallest country in the world?",
    answers: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctIndex: 2,
    fact: "Vatican City is about 0.44 km², small enough to walk across in around 20 minutes.",
  },
  {
    id: 4,
    emoji: "🏔️",
    prompt: "Mount Everest sits on the border of Nepal and which other country?",
    answers: ["India", "Bhutan", "China", "Pakistan"],
    correctIndex: 2,
    fact: "Everest stands 8,849 m tall, and its summit marks the Nepal–China border.",
  },
  {
    id: 5,
    emoji: "🌍",
    prompt: "Which continent has the most countries?",
    answers: ["Africa", "Asia", "Europe", "South America"],
    correctIndex: 0,
    fact: "Africa is home to 54 countries, more than any other continent.",
  },
];
