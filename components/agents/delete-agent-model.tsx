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
import { AgentService } from "@/services/agent.service";
import { useState } from "react";
import { set } from "zod";
import { toast } from "sonner";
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
               <Button variant="destructive" size="icon" className="text-[#ed0514] border-primary/20 hover:bg-[#ed0514] hover:text-white">
              <Trash className="h-4 w-4 color-red" />
          </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-[#12201a] border-zinc-800 text-white">
                <DialogHeader>
                    <DialogTitle>Êtes-vous absolument sûr ?</DialogTitle>
                    <DialogDescription>
                        Cette action est irréversible. Elle supprimera définitivement
                        votre agent et vos données.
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