"use client";

import { useState, useEffect } from "react";
import { Button, Box, Typography } from "@mui/material";
import BackspaceIcon from "@mui/icons-material/Backspace";

const baseRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACK"],
  [" "], 
];

const phrases = ["HELLO WORLD", "REACT IS FUN", "CHAT GPT ROCKS"];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Keyboard() {
  const [typed, setTyped] = useState("");
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [errors, setErrors] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const targetPhrase = phrases[currentPhraseIndex];
  const [shuffledRows, setShuffledRows] = useState<string[][]>(baseRows);

  const reshuffleKeyboard = () => {
    const newLayout = baseRows.map((row, rowIndex) => {
      if (rowIndex === 2) {
        const specials = ["ENTER", "BACK"];
        const middle = row.filter((r) => !specials.includes(r));
        const shuffledMiddle = shuffleArray(middle);
        return ["ENTER", ...shuffledMiddle, "BACK"];
      } else if (rowIndex === 3) {
        return [" "]; 
      } else {
        return shuffleArray([...row]);
      }
    });
    setShuffledRows(newLayout);
  };

  const getMappedKey = (physicalKey: string): string | null => {
    for (let rowIndex = 0; rowIndex < baseRows.length; rowIndex++) {
      const colIndex = baseRows[rowIndex].indexOf(physicalKey);
      if (colIndex !== -1) {
        return shuffledRows[rowIndex]?.[colIndex] ?? null;
      }
    }
    return null;
  };

  const handleKeyClick = (key: string) => {
    if (!startTime) setStartTime(Date.now());
    if (key === "ENTER") return;
    if (key === "BACK") {
      setTyped((prev) => prev.slice(0, -1));
      return;
    }

    const newText = typed + key;
    const expectedChar = targetPhrase[typed.length];
    if (key !== expectedChar) setErrors((prev) => prev + 1);
    setTyped(newText);

    if (newText === targetPhrase) {
      if (currentPhraseIndex < phrases.length - 1) {
        setTimeout(() => {
          setTyped("");
          setCurrentPhraseIndex((prev) => prev + 1);
          
        }, 600);
      } else {
        const finish = Date.now();
        const totalSeconds = ((finish - (startTime ?? finish)) / 1000).toFixed(2);
        setTimeout(() => {
          alert(`🎉 ¡Felicitaciones!\n\nTiempo: ${totalSeconds}s\nErrores: ${errors}`);
          setTyped("");
          setErrors(0);
          setStartTime(null);
          setCurrentPhraseIndex(0);
          setShuffledRows(baseRows);
        }, 300);
      }
    }

    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 150);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      let key = e.key.toUpperCase();
      if (key === "ENTER") key = "ENTER";
      else if (key === "BACKSPACE") key = "BACK";
      else if (e.key === " ") key = " ";
      else if (!/^[A-Z]$/.test(key)) return;

      const mapped = getMappedKey(key);
      if (mapped) handleKeyClick(mapped);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [typed, shuffledRows, currentPhraseIndex, startTime, errors]);

  const renderPhrase = () =>
    targetPhrase.split("").map((char, i) => {
      let color = "gray";
      if (typed[i]) color = typed[i] === char ? "lime" : "red";
      return (
        <Typography
          key={i}
          component="span"
          sx={{
            color,
            fontWeight: "bold",
            fontSize: "1.5rem",
            mx: 0.2,
          }}
        >
          {char === " " ? " " : char}
        </Typography>
      );
    });

  return (
    <Box className="flex flex-col items-center gap-4 w-full h-screen px-2 bg-black">
      <Box className="flex flex-wrap justify-center bg-[#1E293B] p-3 rounded-md">
        {renderPhrase()}
      </Box>

      <Box className="flex justify-center gap-6 text-white text-lg">
        <Typography>
          ⏱ Tiempo:{" "}
          {startTime ? ((Date.now() - startTime) / 1000).toFixed(1) + "s" : "0s"}
        </Typography>
        <Typography>❌ Errores: {errors}</Typography>
        <Typography>
          📝 Frase {currentPhraseIndex + 1} / {phrases.length}
        </Typography>
      </Box>

      <Button
        variant="contained"
        onClick={reshuffleKeyboard}
        sx={{ bgcolor: "#6366f1", color: "white", mb: 2 }}
      >
        Randomize Layout
      </Button>

      {shuffledRows.map((row, rowIndex) => (
        <Box
          key={rowIndex}
          className={`flex justify-center gap-1 w-full ${
            rowIndex === 3 ? "mt-2" : ""
          }`}
        >
          {row.map((key, colIndex) => {
            const isSpecial = key === "ENTER" || key === "BACK" || key === " ";
            const isActive = pressedKey === key;

            return (
              <Button
                key={`${rowIndex}-${colIndex}`}
                variant="contained"
                disableElevation
                onClick={() => handleKeyClick(key)}
                sx={{
                  bgcolor: isActive ? "#9ca3af" : "#ECECEC",
                  color: "black",
                  borderRadius: "6px",
                  flex:
                    key === "ENTER" || key === "BACK"
                      ? "1.3"
                      : key === " "
                      ? "0 0 50%" 
                      : "1",
                  minWidth: "0 !important",
                  px: { xs: 0.5, sm: 1 },
                  py: { xs: 0.5, sm: 1 },
                  fontSize: { xs: "0.7rem", sm: "0.9rem" },
                  height: { xs: 32, sm: 44 },
                  "&:hover": {
                    bgcolor: "#d1d5db",
                    transform: "scale(1.05)",
                  },
                  transition: "transform 0.1s ease-in-out",
                }}
              >
                {key === "BACK" ? (
                  <BackspaceIcon fontSize="small" />
                ) : key === " " ? (
                  "␣"
                ) : (
                  key
                )}
              </Button>
            );
          })}
        </Box>
      ))}
    </Box>
  );
}
