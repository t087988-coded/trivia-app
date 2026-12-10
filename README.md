# Globe Trotter 🌍: Geography Trivia

A five-question geography trivia game built with Next.js, React, TypeScript and Tailwind CSS.

- Live geography questions from [Open Trivia DB](https://opentdb.com) plus 5 hand-written ones, 4 answers each
- Falls back to 55 saved geography questions if the API can't be reached
- Each round draws 5 random questions; **Play again** draws a new 5
- Instant right/wrong feedback with a fun fact
- Score always visible, progress trail across the top
- Final score with a rank and a **Play again** button

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local` holds `TRIVIA_API_URL`, the Open Trivia DB link the game loads questions from. Open Trivia DB needs no key, and it allows one request every 5 seconds, so a quick refresh may use the saved questions instead.

Then open http://localhost:3000.

## Project layout

| Path | What it is |
| --- | --- |
| `data/questions.ts` | The `Question` type and the 5 geography questions |
| `data/openTriviaQuestions.ts` | 50 saved Open Trivia DB geography questions, used offline |
| `lib/openTrivia.ts` | Loads live questions from `TRIVIA_API_URL`, with the saved ones as a fallback |
| `lib/pickRound.ts` | Picks 5 random questions for a round |
| `components/TriviaGame.tsx` | Game state: current question, answers, score |
| `components/QuestionCard.tsx` | One question with its four answers |
| `components/AnswerButton.tsx` | A single answer, styled for idle/correct/wrong |
| `components/FeedbackBanner.tsx` | Right/wrong message, fun fact and Next button |
| `components/ScoreBoard.tsx` | The always-visible score pill |
| `components/ProgressTrail.tsx` | The five-stop progress trail |
| `components/ResultScreen.tsx` | Final score, rank and Play again |

To change the questions, edit the files in `data/`.

Questions from Open Trivia DB are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
