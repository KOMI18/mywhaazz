"use client";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Step1 } from "./step-1";
import { Step2 } from "./step-2";
import { Step3 } from "./step-3";
import { StepTabs } from "./sub-content";
import { Plus } from "lucide-react";
import { Availability, BookingType, TimeSlot } from "@/types/booking";
import { toast } from "sonner";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema, type Step1Values } from "./step-1";
import { AgentService } from "@/services/agent.service";
import { useBookingStore } from "@/store/useBookingStore";
import { useAgentStore } from "@/store/useAgenteStore";
import z from "zod";
import {Resource} from '@/types/booking'
import { id } from "date-fns/locale";
interface AddServiceModalProps {
  onServiceCreated?: () => void;
}

export function AddServiceModal({ onServiceCreated }: AddServiceModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const { booking, create } = useBookingStore();
  // const { agents , fetchAgents } = useAgentStore();
  const form = useForm<Step1Values>({
  resolver: zodResolver(step1Schema),
  defaultValues: {
    title: "",
    description: "",
    price: '',
    bookingType: "CAPACITY_RECURRENT",
    agentId: "",
    },
  });
  // Form state

  const [agents, setAgents] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [bookingType, setBookingType] = useState<BookingType>(
    form.getValues("bookingType")
  );
  const [duration, setDuration] = useState("60");
  const [maxCapacity, setMaxCapacity] = useState("15");
  const [availabilities, setAvailabilities] = useState<Partial<Availability>[]>([]);

  const handleNext = async () => {
    if (step === 1) {
     const valid = await form.trigger(["title", "price", "bookingType" , "agentId"]);
    if (!valid) return; 
  }
    if (step < 3) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };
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
    useEffect(() => {
      fetchAgents();
    } , []);
  const handleSave =  async() => {
      const title = form.getValues("title")
      const description = form.getValues("description")
      const price = form.getValues("price")
      const bookingType = form.getValues("bookingType")
      const agentId = form.getValues("agentId")
     
    const data: Resource = {
      id: "",
      duration : Number(duration),
      maxCapacity : Number(maxCapacity),
      title,
      description,
      price: Number(price),
      bookingType,
      agentId,
      availabilities
    }
    await create(data);
    onServiceCreated?.();
    setIsOpen(false);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // reset on close
      setStep(1);

      setBookingType("CAPACITY_RECURRENT");
      setDuration("60");
      setMaxCapacity("15");
      setAvailabilities([]);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}  >
      <DialogTrigger asChild>
        <Button className="bg-emerald-500 hover:bg-emerald-500/90 text-white font-semibold px-5 h-11 rounded-xl">
          <Plus className="mr-2 h-5 w-5" />
          Ajouter une prestation
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-[#13131e]  !max-w-4xl border-zinc-800 text-white  p-0 rounded-2xl overflow-hidden gap-0">
        {/* Header */}
        <DialogHeader className="px-7 pt-6 pb-5 border-b border-zinc-800 flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-3.5">
            <div className="w-8 h-8 rounded-[10px] bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[13px] font-bold text-emerald-500">
              {step}
            </div>
            <DialogTitle className="text-[17px] font-semibold text-white tracking-tight">
              Nouveau service de réservation
            </DialogTitle>
          </div>
          <span className="text-[11px] font-semibold text-zinc-600 bg-[#0a0a12] border border-zinc-800 px-3 py-1 rounded-full tracking-widest uppercase">
            Étape {step} sur 3
          </span>
        </DialogHeader>

        {/* Progress bar */}
        <div className="h-[2px] bg-[#0a0a12]">
          <div
            className="h-full bg-emerald-500 transition-all duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="px-7 py-6">
          <StepTabs step={step} />
          <FormProvider {...form} >
           <form onSubmit={form.handleSubmit(handleSave)}>
               {step === 1 && (
              <Step1
                agents={agents}
                loading={loading}
              />
            )}

            {step === 2 && (
              <Step2
                duration={duration}
                setDuration={setDuration}
                maxCapacity={maxCapacity}
                setMaxCapacity={setMaxCapacity}
                bookingType={form.getValues("bookingType")}
              />
            )}

            {step === 3 && (
              <Step3
                availabilities={availabilities}
                setAvailabilities={setAvailabilities}
                duration={duration}
              />
            )}
           </form>
          </FormProvider>
        </div>

        {/* Footer */}
        <div className="px-7 py-4 border-t border-zinc-800 bg-black/15 flex items-center justify-between">
          {step > 1 ? (
            <Button
              variant="outline"
              onClick={handleBack}
              className="h-10 border-zinc-800 bg-transparent text-zinc-400 hover:bg-white/4 hover:text-white hover:border-zinc-700 px-5"
            >
              Retour
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button
              onClick={handleNext}
              // disabled={!canProceed}
              className="h-10 bg-emerald-500 hover:bg-emerald-500/90 text-white font-bold px-6 shadow-lg shadow-emerald-500/20 disabled:opacity-40"
            >
              Suivant
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              className="h-10 bg-emerald-500 hover:bg-emerald-500/90 text-white font-bold px-7 shadow-lg shadow-emerald-500/10"
            >
              Enregistrer le catalogue ({availabilities.length} sessions)
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}