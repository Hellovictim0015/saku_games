import type { Metadata } from 'next';
import AdminSidebar from '@/components/site/AdminSidebar';
import { isAdmin } from '@/lib/auth';
import './admin.css';

export const metadata: Metadata = {
  title: 'Admin – Saku Gums Industries',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) return children; // login screen: no menu
  return (
    <div className="ad-shell">
      <AdminSidebar />
      <div className="ad-main">{children}</div>
    </div>
  );
}
