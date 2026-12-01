"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import moonIcon from "@/assets/icons/moon.svg";
import sunIcon from "@/assets/icons/sun.svg";
import { useIsClient } from "@/hooks/useIsClient";
import fa from "../constants/fa";

const Preferences = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const client = useIsClient();
  const isDark = client && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid size-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15"
    >
      <Image
        src={isDark ? moonIcon : sunIcon}
        alt={isDark ? fa.theme.light : fa.theme.dark}
        width={18}
        height={18}
      />
    </button>
  );
};

export default Preferences;
