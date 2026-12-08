import TriviaGame from "@/components/TriviaGame";
import { geographyQuestions } from "@/data/questions";

export default function Home() {
  return <TriviaGame questions={geographyQuestions} category="Geography" />;
}
