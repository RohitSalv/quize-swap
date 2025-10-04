import React, { useState } from "react";
import PromptInput from "./components/PromptInput";
import SwipeDeck from "./components/SwipeDeck";

export type Question = { id: string; text: string };

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [finished, setFinished] = useState<Record<string, boolean> | null>(
    null
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>QuizSwipe</h1>
      {!questions.length && !finished && (
        <PromptInput onGenerate={(qs) => setQuestions(qs)} />
      )}

      {questions.length > 0 && !finished && (
        <SwipeDeck
          questions={questions}
          onFinish={(ans) => {
            setFinished(ans);
            setQuestions([]);
          }}
        />
      )}

      {finished && (
        <div style={{ marginTop: 20 }}>
          <h2>Results:</h2>
          <ul>
            {Object.entries(finished).map(([id, ans]) => (
              <li key={id}>
                {id}: {ans ? "Yes ✅" : "No ❌"}
              </li>
            ))}
          </ul>
          <button onClick={() => setFinished(null)}>Restart</button>
        </div>
      )}
    </div>
  );
}
