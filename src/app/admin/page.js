import AdminApp from '../../components/AdminApp';
import './admin.css';

export const metadata = {
  title: 'Administration',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
