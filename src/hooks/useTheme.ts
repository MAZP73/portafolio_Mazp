import { useEffect, useState } from "react";
import { applyTheme, getTheme, systemPrefersLight } from "../lib/theme";

export function useTheme() {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    applyTheme(theme);
    const follow = () => applyTheme(theme);
    systemPrefersLight.addEventListener("change", follow);
    return () => systemPrefersLight.removeEventListener("change", follow);
  }, [theme]);

  return [theme, setTheme] as const;
}
