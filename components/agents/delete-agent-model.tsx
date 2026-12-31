import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";
import { Agent } from "@/types/agent";
import { button } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAgentStore } from "@/store/useAgenteStore";
interface AgentCardProps {
  agent: Agent;
//   onclose: () => void
}
export const DeleteAgentModal = ({ agent  }: AgentCardProps ) => {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const { deleteAgent ,  loading} = useAgentStore();

   
    return (
        <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
            <DialogTrigger asChild>
               <button type="button" aria-label={`Supprimer ${agent.name}`} className={cn(button.danger, "w-11 px-0")}><Trash className="size-4" aria-hidden="true" /></button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-[#12201a] border-zinc-800 text-white">
                <DialogHeader>
                    <DialogTitle>Supprimer {agent.name} ?</DialogTitle>
                    <DialogDescription>
                        Cette action est définitive. L&apos;agent, ses prestations et ses réservations passées
                        seront supprimés. Vos produits et vos commandes restent.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter showCloseButton={false}>
                    <DialogClose asChild>
                        <Button>Annuler</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button 
                        disabled={loading} 
                        onClick={() => deleteAgent(agent.id)} 
                        variant="destructive">
                            {loading && <span className="mr-2">Suppression ...</span>}
                            Supprimer
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}