"use client";

import { useMemo, useState } from "react";

const resolutions = [
  ["144p", "256 × 144"],
  ["360p", "640 × 360"],
  ["540p", "960 × 540"],
  ["720p", "1280 × 720"],
  ["1080p", "1920 × 1080"],
  ["2K", "2560 × 1440"],
  ["4K", "3840 × 2160"],
  ["8K", "7680 × 4320"],
];

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [resolution, setResolution] = useState("4K");
  const [status, setStatus] = useState("");
  const [resultUrl, setResultUrl] = useState("");

  const preview = useMemo(
    () => (file ? URL.createObjectURL(file) : ""),
    [file]
  );

  async function enhance() {
    if (!file) return;

    setStatus("Bild wird verarbeitet …");
    setResultUrl("");

    const form = new FormData();
    form.append("file", file);
    form.append("resolution", resolution);

    try {
      const response = await fetch(
        `/api/enhance?resolution=${resolution.toLowerCase()}`,
        {
          method: "POST",
          body: form,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Fehler");
      }

      setResultUrl(data.download_url);
      setStatus("Fertig!");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Fehler bei der Verarbeitung"
      );
    }
  }

  return (
    <main className="min-h-screen px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">
            AI Image Enhancer
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Dein Bild. Mehr Details. Bis 8K.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Lade ein Bild hoch und wähle die gewünschte Ausgabequalität.
          </p>
        </div>

        <section className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
          <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/60 p-8 text-center hover:bg-zinc-900">
            {file ? (
              <>
                <img
                  src={preview}
                  alt="Vorschau"
                  className="max-h-64 max-w-full rounded-xl object-contain"
                />

                <p className="mt-4 text-sm text-zinc-400">{file.name}</p>
              </>
            ) : (
              <>
                <div className="mb-4 text-5xl">↑</div>

                <h2 className="text-xl font-semibold">
                  Bild hier hochladen
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                  JPG, PNG oder WebP · maximal 20 MB
                </p>
              </>
            )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) =>
                setFile(e.target.files?.[0] ?? null)
              }
            />
          </label>

          <div className="mt-8">
            <h2 className="mb-4 text-lg font-semibold">
              Download-Qualität
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {resolutions.map(([name, dimensions]) => (
                <button
                  key={name}
                  onClick={() => setResolution(name)}
                  className={`rounded-xl border p-4 text-left transition ${
                    resolution === name
                      ? "border-white bg-white text-black"
                      : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
                  }`}
                >
                  <div className="font-semibold">{name}</div>
                  <div className="mt-1 text-xs opacity-60">
                    {dimensions}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            disabled={!file}
            onClick={enhance}
            className="mt-8 w-full rounded-xl bg-white px-6 py-4 font-bold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status || `Bild mit ${resolution} verbessern`}
          </button>

          {resultUrl && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <p className="mb-2 text-sm text-zinc-400">
                  Original
                </p>

                <img
                  src={preview}
                  alt="Original"
                  className="w-full rounded-xl"
                />
              </div>

              <div>
                <p className="mb-2 text-sm text-zinc-400">
                  Ergebnis
                </p>

                <img
                  src={resultUrl}
                  alt="Ergebnis"
                  className="w-full rounded-xl"
                />

                <a
                  href={resultUrl}
                  download
                  className="mt-3 block rounded-xl bg-white px-5 py-3 text-center font-semibold text-black"
                >
                  Ergebnis herunterladen
                </a>
              </div>
            </div>
          )}
        </section>

        <p className="mt-6 text-center text-xs text-zinc-600">
          AI Image Enhancer · Upscaling bis 8K
        </p>
      </div>
    </main>
  );
}
