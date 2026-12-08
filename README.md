# Globe Trotter 🌍: Geography Trivia

A five-question geography trivia game built with Next.js, React, TypeScript and Tailwind CSS.

- 5 local geography questions, 4 answers each
- Instant right/wrong feedback with a fun fact
- Score always visible, progress trail across the top
- Final score with a rank and a **Play again** button

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project layout

| Path | What it is |
| --- | --- |
| `data/questions.ts` | The local question data and its `Question` type |
| `components/TriviaGame.tsx` | Game state: current question, answers, score |
| `components/QuestionCard.tsx` | One question with its four answers |
| `components/AnswerButton.tsx` | A single answer, styled for idle/correct/wrong |
| `components/FeedbackBanner.tsx` | Right/wrong message, fun fact and Next button |
| `components/ScoreBoard.tsx` | The always-visible score pill |
| `components/ProgressTrail.tsx` | The five-stop progress trail |
| `components/ResultScreen.tsx` | Final score, rank and Play again |

To change the questions, edit `data/questions.ts`.
