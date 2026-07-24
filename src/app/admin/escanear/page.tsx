import { AdminShell } from "@/components/admin/AdminShell";
import { VisitScanner } from "@/components/admin/VisitScanner";

export default function AdminEscanearPage() {
  return (
    <AdminShell title="Escanear visita">
      <h1 className="font-display text-3xl font-bold">Escanear visita</h1>
      <p className="mt-1 font-semibold text-white/55">
        Usa la cámara de este celular para leer el QR del cliente y sumar puntos.
      </p>
      <div className="mt-6">
        <VisitScanner />
      </div>
    </AdminShell>
  );
}
