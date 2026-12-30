"use client";

import { Pairing } from "@/components/auth/pairing";
import { useState , useCallback, useEffect , use} from "react";
import { 
  MessageSquare, 
  Settings2, 
  Smartphone, 
  Save, 
  RefreshCcw, 
  Zap,
  CheckCircle2,
  RefreshCw,
  QrCode,
  LogOut,
  Loader2
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AgentService } from "@/services/agent.service";
import { Agent, AgentStatus } from "@/types/agent";
import { toast } from "sonner";
import { useSocket } from "@/contexts/SocketContext";
import { useAgentStore } from "@/store/useAgenteStore";
export default function AgentDetailsPage({ params }: { params: Promise<{ agentId: string }> }) {
  const [agent, setAgent] = useState<Agent | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const {getOnAgent , loading , updateAgent} = useAgentStore();
  const [isLogout, setLogoutInstance] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [loadingQr, setLoadingQr] = useState(false);
  const [systemPrompt, setSystemPrompt] = useState("");
  const [paymentInfo, setPaymentInfo] = useState("");
   const resolvedParams = use(params);
   const { socket, isConnected } = useSocket();
  const agentId = resolvedParams.agentId;
  // 1. Charger les données de l'agent
  const loadAgent = useCallback(async () => {
    try {
      const data = await getOnAgent(agentId);
      if(!data) return;
      setAgent(data);
      
      setSystemPrompt(data.systemPrompt || "");
      setPaymentInfo(data.paymentInfo || "");
    } catch (err) {
      toast.error("Erreur lors du chargement de l'agent");
    }
  }, [agentId]);
  useEffect(() => {
  if (!socket || !agent?.instanceName) {
    return;
  }

  socket.emit('join_instance', agent.instanceName);

  const handleStatusUpdate = (data: { status: AgentStatus }) => {
    setAgent((prev) => prev ? { ...prev, status: data.status } : null);
    if (data.status === 'CONNECTED') toast.success("WhatsApp connecté !");
  };

  socket.on('status_update', handleStatusUpdate);

  return () => {
    socket.off('status_update', handleStatusUpdate);
  };
}, [socket, agent?.instanceName]);

  useEffect(() => {
    loadAgent();
  }, [loadAgent]);
  
 
  const generateQR = async () => {
    setLoadingQr(true);
    try {
      const data = await AgentService.getQRCode(agentId);
    
      if (data.base64) {
      const formattedQr = data.base64.startsWith('data:image') 
        ? data.base64 
        : `data:image/png;base64,${data.base64}`;
      setQrCode(formattedQr);
      } else {
        toast.info("L'instance est déjà connectée ou en cours");
      }
    } catch (err) {
      toast.error("Impossible de générer le QR Code");
    } finally {
      setLoadingQr(false);
    }
  };


  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Le store affiche le résultat (succès ou erreur)
      await updateAgent(agentId, { systemPrompt, paymentInfo });
    } catch (err) {
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setIsSaving(false);
    }
  };

  const logoutInstance = async () => {
    try{
      setLogoutInstance(true);
        await AgentService.logout(agentId);
        setAgent(prev => prev ? { ...prev, status: 'DISCONNECTED' , isActive: false } : null);
        toast.success("Agent disconnected");
    }catch(err){
      toast.error("Impossible de se déconnecter");
    }finally{
      setLogoutInstance(false);
    }
    
  };
  if (loading ) return <div className="p-10 text-white">Chargement...</div>;
  if(!agent) return <div className="p-10 text-white">Agent introuvable</div>;
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <span>Agents</span>
            <span>/</span>
            <span className="text-emerald-400 font-medium">{agent.name}</span>
          </div>
          <h1 className="text-3xl text-white font-bold tracking-tight">Configuration</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={handleSave} disabled={isSaving} className="bg-primary text-white shadow-lg shadow-primary/20">
            {isSaving ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Sauvegarder
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Colonne Gauche */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-[#12201a] border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="text-emerald-400 h-5 w-5" /> Instructions de l'IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder="Décrivez le comportement de l'agent..."
                className="min-h-[350px] bg-[#0a1511] border-zinc-800 text-zinc-300 resize-none focus:border-primary/50"
              />
            </CardContent>
          </Card>
          <Card className="bg-[#12201a] border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Paiement</CardTitle>
              <CardDescription>
                Numéro Mobile Money que l&apos;agent communique à vos clients après une commande. S&apos;il est vide, l&apos;agent indique que vous les recontacterez.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="paymentInfo" className="text-zinc-300">Numéro de paiement</Label>
              <Input
                id="paymentInfo"
                value={paymentInfo}
                maxLength={200}
                onChange={(e) => setPaymentInfo(e.target.value)}
                placeholder="Ex: Orange Money 6XX XX XX XX (Nom du compte)"
                className="bg-[#0a1511] border-zinc-800 text-white focus:border-primary/50"
              />
            </CardContent>
          </Card>
        </div>

        {/* Colonne Droite : Le Scan */}
        <div className="space-y-6">
          <Card className="bg-[#12201a] border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white font-medium flex items-center justify-between">
                WhatsApp Status
                <Badge className={agent.status === 'CONNECTED' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-orange-500/10 text-orange-500 border-orange-500/20"}>
                  {agent.status === 'CONNECTED' ? "Actif" : "Déconnecté"}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center py-6">
              {agent.status === 'CONNECTED' ? (
                <div className="text-center space-y-4">
                  <div className="h-20 w-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                  </div>
                  <p className="text-zinc-400 text-sm">Votre instance est liée avec succès.</p>
                  <Button 
                  variant="outline" 
                  onClick={logoutInstance}
                  disabled={isLogout}
                   className="w-full border-zinc-800 text-zinc-400 hover:text-red-400">
                    {isLogout ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <LogOut className="h-4 w-4 mr-2" />}
                    Déconnecter
                  </Button>
                </div>
              ) : (
                <div className="w-full space-y-4">
                  <div className="aspect-square bg-white rounded-xl flex items-center justify-center overflow-hidden border-4 border-[#0a1511]">
                    {qrCode ? (
                      <img src={qrCode} alt="Scan me" className="w-full  h-full p-2" />
                    ) : (
                      <div className="text-center p-4">
                        <QrCode className="h-12 w-12 text-zinc-200 mx-auto mb-2" />
                        <p className="text-xs text-zinc-400 italic">Cliquez sur générer pour afficher le code</p>
                      </div>
                    )}
                  </div>
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90" 
                    onClick={generateQR} 
                    disabled={loadingQr}
                  >
                    {loadingQr ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <QrCode className="h-4 w-4 mr-2" />}
                    {qrCode ? "Actualiser le code" : "Générer le QR Code"}
                  </Button>
                  <details className="rounded-xl bg-paper p-4 text-ink">
                    <summary className="cursor-pointer font-semibold">Sans QR code : utiliser un code</summary>
                    <div className="pt-4">{/* La connexion change de nom : on recharge l'agent pour suivre son statut en direct */}
                      <Pairing agentId={agentId} onCode={() => AgentService.getOne(agentId).then(setAgent).catch(() => {})} /></div>
                  </details>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}