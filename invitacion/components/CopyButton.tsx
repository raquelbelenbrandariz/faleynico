"use client";

import { useState } from "react";

export default function CopyButton({ text, label = "Copiar alias" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      className="copy-btn"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setOk(true);
        setTimeout(() => setOk(false), 1800);
      }}
    >
      {ok ? "¡Copiado!" : label}
    </button>
  );
}
