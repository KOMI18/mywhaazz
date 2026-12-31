"use client";

import { useEffect } from "react";
import { AddAgentModal } from "@/components/agents/add-agent-modal";
import { AgentCard } from "@/components/agents/agent-card";
import { Empty, Loading, PageHeader } from "@/components/dashboard/ui";
import { useAgentStore } from "@/store/useAgenteStore";

export default function AgentsPage() {
  const { agents, loading, fetchAgents } = useAgentStore();
  useEffect(() => { fetchAgents(); }, [fetchAgents]);

  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="Agents" intro="Un agent par numéro WhatsApp."><AddAgentModal onSuccess={fetchAgents} /></PageHeader>
      {loading ? <Loading label="Chargement des agents" /> : agents.length ? (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{agents.map((a) => <AgentCard key={a.id} agent={a} />)}</ul>
      ) : <Empty title="Aucun agent pour le moment">Créez votre premier agent, puis reliez-le à WhatsApp.</Empty>}
    </div>
  );
}
