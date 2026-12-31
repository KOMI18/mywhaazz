"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AddServiceModal } from "@/components/booking/add-service-modal";
import { ServicesCalendarView } from "@/components/booking/services.calender";
import { Empty, field, Labeled, Loading, PageHeader } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";
import { useAgentStore } from "@/store/useAgenteStore";
import { useBookingStore } from "@/store/useBookingStore";

export default function PlanningPage() {
  const { booking, getRessource } = useBookingStore();
  const { agents, loading, fetchAgents } = useAgentStore();
  const [chosen, setChosen] = useState("");
  // Le premier agent est affiché d'office
  const agentId = chosen || agents[0]?.id || "";

  useEffect(() => { fetchAgents(); }, [fetchAgents]);
  useEffect(() => { if (agentId) getRessource(agentId); }, [agentId, getRessource]);

  return (
    <div className="space-y-6 pb-10">
      <PageHeader title="Planning" intro="Vos prestations et les créneaux proposés aux clients.">
        <AddServiceModal onServiceCreated={() => { if (agentId) getRessource(agentId); }} />
      </PageHeader>
      {loading ? <Loading label="Chargement du planning" /> : agents.length === 0 ? (
        <Empty title="Créez d'abord un agent">Les prestations sont rattachées à un agent. <Link href="/dashboard/agents" className="font-semibold text-white underline underline-offset-4">Ouvrir mes agents</Link></Empty>
      ) : (
        <>
          {agents.length > 1 && (
            <div className="max-w-sm"><Labeled label="Agent">
              <select value={agentId} onChange={(e) => setChosen(e.target.value)} className={cn(field, "h-12")}>{agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
            </Labeled></div>
          )}
          <ServicesCalendarView services={booking} />
        </>
      )}
    </div>
  );
}
