'use client';

export default function AppContent({ children }: { children?: React.ReactNode }) {
  return (
    <main className="max-w-5xl mx-auto p-3.5">
      {children}
    </main>
  );
}
