"use client";

import { useEffect, useState } from "react";
import { AgentCard } from "@/components/agents/agent-card";
import { Agent } from "@/types/agent";
import { AddAgentModal } from "@/components/agents/add-agent-modal";
import { AgentService } from "@/services/agent.service";
import { toast } from "sonner"; 

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAgents = async () => {
    try {
      const data = await AgentService.getAll();
      setAgents(data);
    } catch (error) {
      toast.error("Impossible de charger les agents");
    } finally {
      setLoading(false);
    }
  };
  const refreshList = (id : String) => {
    setAgents(prev => prev.filter(agent => agent.id !== id));
    toast.success("Agent supprimé");
  }
  useEffect(() => {
    fetchAgents();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-primary font-bold tracking-tight">Mes Agents</h1>
          <p className="text-muted-foreground">
            Gérez vos assistants WhatsApp et leurs configurations.
          </p>
        </div>
        {/* On passe fetchAgents pour rafraîchir la liste après création */}
        <AddAgentModal  onSuccess={fetchAgents}/>
      </div>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-[200px] bg-zinc-900/50 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {agents.length > 0 ? (
            agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} onclose={(id : String) => refreshList(id)} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-zinc-800 rounded-xl">
              <p className="text-zinc-500">Aucun agent configuré pour le moment.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}