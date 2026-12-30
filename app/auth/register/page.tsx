"use client";

import { useState } from "react";
import { Bot, Sparkles, Plus, Mail, Lock, Calendar, MessageSquare, Zap, ArrowRight, User, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useUserAuthStore } from "@/store/userAuthStore";
import { RegisterDTO } from "@/types/auth";
export default function OnboardingWizard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const { register   , loading} = useUserAuthStore();
  // États partagés de l'onboarding
  const [accountData, setAccountData] = useState<RegisterDTO>({
    name: "",
    email: "",
    password: "",
    module: []
  });
  const [confirPassword , setConfirmPassword] = useState("");
  const [selectedModules, setSelectedModules] = useState<string[]>(["booking_management", "faq_support"]);

  // --- LOGIQUE DES ÉTAPES ---
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountData.name || !accountData.email || !accountData.password || !confirPassword) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }
    if(accountData.password !== confirPassword){
      toast.error("Les mots de passe ne correspondent pas.");
      return;
    }
    if (accountData.password.length < 8) {
      toast.error("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    // Ici, tu peux faire ton appel API d'inscription si tu veux inscrire direct
    setStep(2);
  };

  const handleStep2Submit = async () => {
    const success = await register({ ...accountData, module: selectedModules }, confirPassword);
    if (success) setStep(3);
  };

  const handleFinalComplete = () => {
    toast.success("Redirection vers la création de l'agent...");
    window.location.href = "/dashboard/agents";
  };

  return (
    <div className="min-h-screen bg-[#0f0f17] flex flex-col items-center justify-center p-4">
      
      {/* Barre de Progression Premium */}
      <div className="w-full max-w-md mb-8 space-y-2.5">
        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-500 px-1">
          <span className={step >= 1 ? "text-emerald-400" : ""}>1. Compte</span>
          <span className={step >= 2 ? "text-emerald-400" : ""}>2. Modules</span>
          <span className={step >= 3 ? "text-emerald-400" : ""}>3. Lancement</span>
        </div>
        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500 ease-in-out"
            style={{ width: step === 1 ? "33.33%" : step === 2 ? "66.66%" : "100%" }}
          />
        </div>
      </div>

      {/* Rendu des Étapes */}
      <div className="w-full max-w-2xl transition-all duration-300">
        
        {/* ================= ÉTAPE 1 : CRÉATION DE COMPTE ================= */}
        {step === 1 && (
          <Card className="max-w-md mx-auto bg-[#181823] border-zinc-800 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl animate-in fade-in slide-in-from-bottom-4">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Créer votre compte</h2>
              <p className="text-zinc-400 text-xs">Rejoignez Whaazz pour automatiser votre activité avec l'IA.</p>
            </div>

            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Nom complet</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input 
                    placeholder="Parfait Kom" 
                    value={accountData.name}
                    onChange={(e) => setAccountData({...accountData, name: e.target.value})}
                    className="pl-10 bg-[#0f0f17] border-zinc-800 text-white h-11 focus-visible:ring-emerald-500/30"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Adresse Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input 
                    type="email" 
                    placeholder="nom@exemple.com" 
                    value={accountData.email}
                    onChange={(e) => setAccountData({...accountData, email: e.target.value})}
                    className="pl-10 bg-[#0f0f17] border-zinc-800 text-white h-11 focus-visible:ring-emerald-500/30"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    value={accountData.password}
                    onChange={(e) => setAccountData({...accountData, password: e.target.value})}
                    className="pl-10 bg-[#0f0f17] border-zinc-800 text-white h-11 focus-visible:ring-emerald-500/30"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Confirme le mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    value={confirPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 bg-[#0f0f17] border-zinc-800 text-white h-11 focus-visible:ring-emerald-500/30"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-11 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl mt-2 flex items-center justify-center gap-1.5">
                Continuer <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </form>
          </Card>
        )}

        {/* ================= ÉTAPE 2 : CHOIX DES MODULES ================= */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Quels modules vous intéressent ?</h2>
              <p className="text-zinc-400 text-xs max-w-sm mx-auto">Sélectionnez les compétences que vous souhaitez attribuer à vos futurs agents IA.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: "booking_management", title: "Gestion des Réservations", desc: "Permet à l'IA de checker le calendrier et poser des rendez-vous.", icon: Calendar },
                { id: "salling_product", title: "Ventes", desc: "Permet à l'IA de checker vos produit disponible et les vendre a vos client . vous avew juste a effectuer les livraisons", icon: Calendar },
              
                { id: "faq_support", title: "FAQ & Support Client", desc: "Répond instantanément aux questions répétitives sur vos tarifs et horaires.", icon: MessageSquare },
                { id: "smart_reminders", title: "Relances Automatiques", desc: "Détecte les impayés ou absences et relance poliment sur WhatsApp.", icon: Zap },
                { id: "lead_generation", title: "Capture de Prospects", desc: "Collecte le nom et besoins des contacts avant de vous les envoyer.", icon: Sparkles }
              ].map((mod) => {
                const Icon = mod.icon;
                const isChecked = selectedModules.includes(mod.id);
                return (
                  <Card 
                    key={mod.id} 
                    onClick={() => setSelectedModules(prev => prev.includes(mod.id) ? prev.filter(i => i !== mod.id) : [...prev, mod.id])}
                    className={`bg-[#181823] p-5 rounded-xl border cursor-pointer flex flex-col justify-between transition-all select-none
                      ${isChecked ? "border-emerald-500 bg-[#1a2127]/30" : "border-zinc-800 hover:border-zinc-700"}`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg border ${isChecked ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-[#0f0f17] border-zinc-800 text-zinc-500"}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-bold text-sm text-white">{mod.title}</h3>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{mod.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-800/50">
                      <span className={`text-[10px] font-bold uppercase ${isChecked ? "text-emerald-400" : "text-zinc-500"}`}>
                        {isChecked ? "Sélectionné" : "Ignoré"}
                      </span>
                      <Switch checked={isChecked} onClick={(e) => e.stopPropagation()} onCheckedChange={() => setSelectedModules(prev => prev.includes(mod.id) ? prev.filter(i => i !== mod.id) : [...prev, mod.id])} />
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="flex justify-between items-center pt-2">
              <Button variant="ghost" onClick={() => setStep(1)} className="text-zinc-500 hover:text-white text-xs">Retour</Button>
              <Button onClick={handleStep2Submit} disabled={loading} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs h-10 px-6 rounded-xl flex items-center gap-1.5">
                Suivant <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}

        {/* ================= ÉTAPE 3 : MESSAGE DE BIENVENUE & ACTION ================= */}
        {step === 3 && (
          <Card className="max-w-md mx-auto bg-[#181823] border-zinc-800 p-8 rounded-2xl text-center space-y-6 shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95">
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative inline-flex items-center justify-center p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 mx-auto">
              <Bot className="h-10 w-10 text-emerald-400" />
              <CheckCircle2 className="h-4 w-4 text-emerald-400 absolute -bottom-1 -right-1 bg-[#181823] rounded-full" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Bienvenue sur Whaazz !</h2>
              <p className="text-zinc-400 text-xs leading-relaxed px-2">
                Bonjour {accountData.name || "Collaborateur"}, votre espace de travail est prêt. Vos préférences de modules ont été enregistrées avec succès.
              </p>
            </div>

            <div className="bg-[#0f0f17] border border-zinc-800/60 rounded-xl p-3 text-[11px] text-zinc-500 flex items-center justify-center gap-2 font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              {selectedModules.length} module(s) d'intérêt activé(s)
            </div>

            <div className="pt-2">
              <Button
                onClick={handleFinalComplete}
                className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 group"
              >
                <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
                Créer mon premier agent
              </Button>
            </div>
            <span>
              Deja un compte ? <a href="/auth/login" className="text-emerald-400 hover:underline">Se connecter</a>
            </span>
          </Card>
        )}

      </div>
    </div>
  );
}