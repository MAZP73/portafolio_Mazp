import { useEffect, useState } from "react";

/* Escribe y borra una frase tras otra, como una máquina de escribir. */
export function useRotatingText(words: string[]) {
  const [state, setState] = useState({ index: 0, length: 0, erasing: false });

  useEffect(() => {
    const { index, length, erasing } = state;
    const complete = !erasing && length === words[index].length;
    const id = window.setTimeout(
      () => {
        if (complete) setState({ index, length, erasing: true });
        else if (erasing && length === 0) setState({ index: (index + 1) % words.length, length: 0, erasing: false });
        else setState({ index, length: length + (erasing ? -1 : 1), erasing });
      },
      complete ? 1600 : erasing ? 30 : 60,
    );
    return () => window.clearTimeout(id);
  }, [state, words]);

  return words[state.index].slice(0, state.length);
}
