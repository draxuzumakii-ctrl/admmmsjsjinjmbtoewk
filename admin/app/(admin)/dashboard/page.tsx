'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Users, Wrench, Download, Crown } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { PageHeader } from '@/components/PageHeader';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export default function DashboardPage() {
  const [stats, setStats] = useState({ users: 0, tools: 0, downloads: 0, premium: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [usersSnap, toolsSnap, logsSnap] = await Promise.all([
          getDocs(collection(db, 'users')),
          getDocs(collection(db, 'tools')),
          getDocs(collection(db, 'downloadLogs')),
        ]);
        const premiumCount = usersSnap.docs.filter((d) => d.data().premium?.status).length;
        setStats({
          users: usersSnap.size,
          tools: toolsSnap.size,
          downloads: logsSnap.size,
          premium: premiumCount,
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <PageHeader title="Dashboard" description="Ringkasan statistik NDRATIK" />
      {loading ? (
        <LoadingSpinner size="lg" className="py-12" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Users" value={stats.users} icon={Users} />
          <StatCard title="Total Tools" value={stats.tools} icon={Wrench} />
          <StatCard title="Total Downloads" value={stats.downloads} icon={Download} />
          <StatCard title="Premium Users" value={stats.premium} icon={Crown} />
        </div>
      )}
    </div>
  );
}
