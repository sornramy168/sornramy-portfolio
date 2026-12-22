import { useState, useEffect, useMemo } from "react";

function splitGraphemes(str = "") {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(str), (item) => item.segment);
  }
  return Array.from(str);
}

export default function Typewriter({
  text = "Sorn Ramy",
  typingSpeed = 150,
  deletingSpeed = 100,
  pauseDuration = 2000,
  className = "",
}) {
  const chars = useMemo(() => splitGraphemes(text), [text]);

  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  // ✅ Reset when language / text changes
  useEffect(() => {
    setCurrentText("");
    setIsDeleting(false);
    setIndex(0);
  }, [text]);

  useEffect(() => {
    let timeout;

    // 1. Typing
    if (!isDeleting && index < chars.length) {
      timeout = setTimeout(() => {
        setCurrentText(chars.slice(0, index + 1).join(""));
        setIndex(index + 1);
      }, typingSpeed);
    }
    // 2. Finished typing → pause → start deleting
    else if (!isDeleting && index === chars.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    }
    // 3. Deleting
    else if (isDeleting && index > 0) {
      timeout = setTimeout(() => {
        setCurrentText(chars.slice(0, index - 1).join(""));
        setIndex(index - 1);
      }, deletingSpeed);
    }
    // 4. Finished deleting → pause → start typing again
    else if (isDeleting && index === 0) {
      timeout = setTimeout(() => setIsDeleting(false), pauseDuration / 2);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting, chars, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse text-sky-400">|</span>
    </span>
  );
}