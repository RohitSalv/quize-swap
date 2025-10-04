import React, { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import type { Question } from "../App";

type Props = {
  questions: Question[];
  onFinish: (answers: Record<string, boolean>) => void;
};

export default function SwipeDeck({ questions, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  if (index >= questions.length) {
    // Done, return nothing (App will show results)
    onFinish(answers);
    return null;
  }

  const q = questions[index];

  function handleSwipe(direction: "left" | "right") {
    const ans = direction === "right";
    setAnswers((prev) => ({ ...prev, [q.id]: ans }));
    setIndex((i) => i + 1);
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
      <motion.div
        drag="x"
        onDragEnd={(event, info) => {
          if (info.offset.x > 100) {
            handleSwipe("right");
          } else if (info.offset.x < -100) {
            handleSwipe("left");
          }
        }}
        style={{
          width: 300,
          height: 400,
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          fontWeight: 500,
          padding: 20,
          cursor: "grab",
        }}
        whileDrag={{ rotate: 5, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {q.text}
      </motion.div>
    </div>
  );
}
