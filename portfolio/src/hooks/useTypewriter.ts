import { useEffect, useState } from "react";

export function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? 35 : 85;

    if (!deleting && sub === word) delay = 1800;
    else if (deleting && sub === "") delay = 350;

    const t = setTimeout(() => {
      if (!deleting && sub === word) {
        setDeleting(true);
        return;
      }
      if (deleting && sub === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
        return;
      }
      setSub(word.slice(0, sub.length + (deleting ? -1 : 1)));
    }, delay);

    return () => clearTimeout(t);
  }, [sub, deleting, index, words]);

  return sub;
}
