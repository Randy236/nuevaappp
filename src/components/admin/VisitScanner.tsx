"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Html5Qrcode } from "html5-qrcode";

function extractCheckInPath(raw: string): string | null {
  const text = raw.trim();

  // URL completa: .../admin/checkin/USER_ID
  const fromUrl = text.match(/\/admin\/checkin\/([a-zA-Z0-9_-]+)/);
  if (fromUrl?.[1]) return `/admin/checkin/${fromUrl[1]}`;

  // Solo el id del cliente
  if (/^[a-zA-Z0-9_-]{8,}$/.test(text)) return `/admin/checkin/${text}`;

  return null;
}

export function VisitScanner() {
  const router = useRouter();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const handlingRef = useRef(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const regionId = "hj-qr-reader";
    const scanner = new Html5Qrcode(regionId);
    scannerRef.current = scanner;
    let cancelled = false;

    async function start() {
      try {
        await scanner.start(
          { facingMode: "environment" },
          { fps: 8, qrbox: { width: 240, height: 240 } },
          async (decoded) => {
            if (handlingRef.current) return;
            const path = extractCheckInPath(decoded);
            if (!path) {
              setError("QR no válido. Debe ser el QR de visitas del cliente.");
              return;
            }
            handlingRef.current = true;
            try {
              await scanner.stop();
            } catch {
              // ignore
            }
            router.push(path);
          },
          () => {
            // frame sin QR
          },
        );
        if (!cancelled) setReady(true);
      } catch {
        if (!cancelled) {
          setError(
            "No se pudo abrir la cámara. Revisa permisos del navegador o usa la cámara del celular para escanear el QR.",
          );
        }
      }
    }

    start();

    return () => {
      cancelled = true;
      const current = scannerRef.current;
      if (current?.isScanning) {
        current.stop().catch(() => undefined);
      }
    };
  }, [router]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl bg-black/40 ring-1 ring-white/10">
        <div id="hj-qr-reader" className="min-h-[280px] w-full" />
      </div>

      {!ready && !error ? (
        <p className="text-center text-sm font-semibold text-white/55">
          Abriendo cámara…
        </p>
      ) : null}

      {error ? (
        <p className="rounded-2xl bg-[#ff5c4d]/15 px-4 py-3 text-sm font-bold text-[#ffb4ad]">
          {error}
        </p>
      ) : (
        <p className="text-center text-sm font-semibold text-white/55">
          Apunta al QR de “Mis visitas” del cliente.
        </p>
      )}
    </div>
  );
}
