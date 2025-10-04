import React, { useState } from "react";
import type { Question } from "../App";

type Props = { onGenerate: (qs: Question[]) => void };

export default function PromptInput({ onGenerate }: Props) {
  const [topic, setTopic] = useState("");

  function handleGenerate() {
    if (!topic.trim()) return alert("Please enter a topic.");
    // Temporary: create 4 simple yes/no style questions derived from the topic
    const qs: Question[] = Array.from({ length: 4 }).map((_, i) => ({
      id: String(i + 1),
      text: `Q${i + 1}: Do you relate to "${topic}" regarding point ${i + 1}?`,
    }));
    onGenerate(qs);
    setTopic(""); // optional: clear input
  }

  return (
    <div>
      <textarea
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Enter a topic (e.g., 'time management')"
        rows={3}
        style={{ width: "100%", padding: 8 }}
      />
      <div style={{ marginTop: 8 }}>
        <button onClick={handleGenerate}>Generate quiz</button>
      </div>
    </div>
  );
}
