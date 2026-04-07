import AppNav from '@/components/app/AppNav';
import AppContent from '@/components/app/AppContent';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <AppNav />
      <AppContent>{children}</AppContent>
    </section>
  );
}
