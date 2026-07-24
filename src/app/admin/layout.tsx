export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[#0c2a3a]">
      <div className="mx-auto min-h-dvh max-w-5xl text-white">{children}</div>
    </div>
  );
}
