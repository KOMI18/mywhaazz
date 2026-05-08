import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Settings, Wifi, WifiOff, Delete, Trash } from "lucide-react";
import Link from "next/link";
import { Agent } from "@/types/agent";
import { DeleteAgentModal } from "./delete-agent-model";

interface AgentCardProps {
  agent: Agent;
  onclose: (id : String) => void
}

export function AgentCard({ agent , onclose }: AgentCardProps) {
  const isConnected = agent.status === 'CONNECTED';
  const handleclose = () => {
    onclose(agent.id);
  }
  return (
    <Card className="overflow-hidden bg-[#181823] transition-all hover:shadow-md border-border/50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg text-primary-foreground font-bold">{agent.name}</CardTitle>
        <Badge 
          variant={isConnected ? "default" : "destructive"}
          className={isConnected ? "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary border-none" : ""}
        >
          {isConnected ? <Wifi className="mr-1 h-3 w-3" /> : <WifiOff className="mr-1 h-3 w-3" />}
          {agent.status}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <User className="mr-1 h-4 w-4" />
          Instance: <span className="ml-1 font-mono text-primary-foreground">{agent.instanceName}</span>
        </div>
        <div className="flex gap-2 mt-4">
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/dashboard/agents/${agent.id}`}>
              <Settings className="mr-2 h-4 w-4" /> Configurer
            </Link>
          </Button>
          <Button variant="outline" size="icon" className="text-primary border-primary/20 hover:bg-primary/10">
             <Link href={`/dashboard/agents/${agent.id}`}>
                <Wifi className="h-4 w-4" />
             </Link>
          </Button>
           <DeleteAgentModal onclose={handleclose} agent={agent} />
        </div>
      </CardContent>
    </Card>
  );
}