import { useEffect, useState } from "react";
import {
  Users,
  Mail,
  CheckCircle,
  Phone,
} from "lucide-react";

import StatCard from "../components/StatCard";
import WelcomeHeader from "../components/WelcomeHeader";
import LeadsPanel from "../components/LeadsPanel";
import useLeadsBoard from "../hooks/useLeadsBoard";
import {
  getDashboardStats,
  type DashboardStats,
} from "../services/leads";
const nf = new Intl.NumberFormat();

const emptyStats: DashboardStats = {
  totalLeads: 0,
  newLeads: 0,
  qualifiedLeads: 0,
  contactedLeads: 0,
};

function DashboardHome() {
  const board = useLeadsBoard();
  const [stats, setStats] =
    useState<DashboardStats>(emptyStats);

  useEffect(() => {
    void getDashboardStats()
      .then(setStats)
      .catch(() => setStats(emptyStats));
  }, [board.total, board.leads.length]);

  return (
    <div className="space-y-8 md:space-y-10">
      <WelcomeHeader />

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Leads"
          value={nf.format(stats.totalLeads)}
          trend="↑ 12.5%"
          icon={
            <Users
              className="text-indigo-300"
              size={26}
            />
          }
          iconWrapClass="bg-violet-600/25 text-violet-300"
        />
        <StatCard
          title="New Leads"
          value={nf.format(stats.newLeads)}
          trend="↑ 8.2%"
          icon={
            <Mail
              className="text-sky-300"
              size={26}
            />
          }
          iconWrapClass="bg-sky-500/25 text-sky-400"
        />
        <StatCard
          title="Qualified Leads"
          value={nf.format(stats.qualifiedLeads)}
          trend="↑ 15.3%"
          icon={
            <CheckCircle
              className="text-emerald-300"
              size={26}
            />
          }
          iconWrapClass="bg-emerald-500/25 text-emerald-400"
        />
        <StatCard
          title="Contacted Leads"
          value={nf.format(stats.contactedLeads)}
          trend="↑ 10.1%"
          icon={
            <Phone
              className="text-amber-300"
              size={26}
            />
          }
          iconWrapClass="bg-amber-500/25 text-amber-400"
        />
      </section>

      <section>
        <LeadsPanel {...board} />
      </section>
    </div>
  );
}

export default DashboardHome;
