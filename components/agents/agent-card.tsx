import Link from "next/link";
import { button, panel, Pill } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";
import { Agent, agentState } from "@/types/agent";
import { DeleteAgentModal } from "./delete-agent-model";

const audience = (a: Agent) =>
  a.replyMode === "ONLY" ? `Répond à ${a.contacts.length} contact${a.contacts.length > 1 ? "s" : ""}`
  : a.replyMode === "EXCEPT" && a.contacts.length ? `Répond à tous, sauf ${a.contacts.length} contact${a.contacts.length > 1 ? "s" : ""}`
  : a.replyMode === "PAUSED" ? "Ne répond à personne"
  : "Répond à tout le monde";

export function AgentCard({ agent }: { agent: Agent }) {
  const state = agentState(agent);
  return (
    <li className={cn(panel, "flex min-w-0 flex-col")}>
      <Pill tone={state.tone}>{state.label}</Pill>
      <h2 className="mt-4 break-words font-display text-xl font-bold tracking-tight text-white">{agent.name}</h2>
      <p className="truncate text-zinc-400">{agent.businessName}</p>
      <p className="mt-3 text-[15px] text-zinc-300">{audience(agent)}</p>
      <div className="mt-6 flex gap-2 pt-1">
        <Link href={`/dashboard/agents/${agent.id}`} className={cn(agent.status === "CONNECTED" ? button.quiet : button.primary, "flex-1")}>{agent.status === "CONNECTED" ? "Configurer" : "Reconnecter"}</Link>
        <DeleteAgentModal agent={agent} />
      </div>
    </li>
  );
}
