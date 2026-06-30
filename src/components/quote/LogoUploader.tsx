"use client";

import { useState } from "react";

export function LogoUploader({ onChange }: { onChange: (file: File | null) => void }) {
  const [preview, setPreview] = useState<string | null>(null);

  function handleFile(file: File | null) {
    onChange(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700">Votre logo (image)</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="mt-1 text-sm text-neutral-600"
      />
      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="Aperçu du logo" className="mt-3 h-24 w-24 rounded-lg border border-neutral-200 object-contain" />
      )}
    </div>
  );
}
