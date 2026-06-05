"use client";

import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap,
  Clock,
  Sparkles
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function DashboardPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden">
      
      {/* ================= BLOC COMING SOON (L'OVERLAY) ================= */}
      <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-4 bg-[#0f0f17]/40 backdrop-blur-md">
        <div className="max-w-md w-full bg-[#181823]/90 border border-zinc-800 p-8 rounded-2xl text-center space-y-6 shadow-2xl shadow-black/50 animate-in fade-in zoom-in-95 duration-300">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest mx-auto">
            <Clock className="h-3 w-3 animate-pulse" /> En développement
          </div>

          {/* Titre & Description */}
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
              Coming Soon 
            </h2>
            <p className="text-zinc-400 text-xs leading-relaxed px-4">
              Le tableau de bord centralisé de vos agents IA arrive très bientôt. Connectez vos instances WhatsApp pour préparer le terrain.
            </p>
          </div>

         
      

          {/* Bouton d'action alternatif */}
          <div className="pt-2">
            <Link 
              href='/dashboard/agents'
              className="w-full h-11 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/10"
            >
              Gérer mes agents IA
            </Link>
          </div>

        </div>
      </div>

      {/* ================= LE DESIGN DU DASHBOARD COMPLET (FLOUTÉ) ================= */}
      <div className="space-y-8 pointer-events-none select-none opacity-40 filter blur-[2px]">
        {/* Header avec bouton d'action rapide */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Tableau de bord</h1>
            <p className="text-zinc-500 text-sm">Bienvenue sur Whaazz. Voici l'état de votre business aujourd'hui.</p>
          </div>
          <Button className="bg-[#10b981] text-white">
            <Zap className="mr-2 h-4 w-4" /> Scanner un QR Code
          </Button>
        </div>

        {/* Cartes de Stats (KPIs) */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard 
            title="Chiffre d'Affaires" 
            value="1,280,000 FCFA" 
            change="+12.5%" 
            trend="up" 
            icon={<DollarSign className="h-4 w-4 text-[#10b981]" />} 
          />
          <StatsCard 
            title="Messages Traités" 
            value="12,402" 
            change="+18%" 
            trend="up" 
            icon={<MessageSquare className="h-4 w-4 text-blue-500" />} 
          />
          <StatsCard 
            title="Agents Actifs" 
            value="8 / 10" 
            change="-1" 
            trend="down" 
            icon={<Zap className="h-4 w-4 text-orange-500" />} 
          />
          <StatsCard 
            title="Nouveaux Clients" 
            value="+48" 
            change="+4.3%" 
            trend="up" 
            icon={<Users className="h-4 w-4 text-purple-500" />} 
          />
        </div>

        {/* Graphiques et listes */}
        <div className="grid gap-6 md:grid-cols-7">
          <Card className="md:col-span-4 bg-[#181823] border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Activité des Ventes</CardTitle>
              <CardDescription>Volume de ventes comparé aux messages reçus.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full bg-[#0f0f17] rounded-lg border border-dashed border-zinc-800 flex items-center justify-center">
                 <span className="text-zinc-600 italic text-sm text-center px-10">
                   [ Graphique Recharts : Évolution des revenus sur 30 jours ]
                 </span>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 bg-[#181823] border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Activités Récentes</CardTitle>
              <CardDescription>Actions en temps réel de vos agents.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ActivityItem agent="Vendeur Douala" action="Commande créée" time="2 min" amount="45,000 FCFA" />
              <ActivityItem agent="Support Client" action="Nouveau prospect" time="15 min" />
              <ActivityItem agent="Vendeur Yaoundé" action="Paiement confirmed" time="1h" amount="12,500 FCFA" />
            </CardContent>
          </Card>
        </div>
      </div>

    </div>
  );
}

// ================= COMPOSANTS SECONDAIRES POUR S'ASSURER QUE ÇA COMPILE =================


// Sous-composant pour les cartes de stats
function StatsCard({ title, value, change, trend, icon }: any) {
  return (
    <Card className="bg-[#181823] border-zinc-800 hover:border-[#10b981]/30 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-zinc-400">{title}</CardTitle>
        <div className="p-2 bg-zinc-900/50 rounded-md">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-white">{value}</div>
        <p className="text-xs mt-1">
          <span className={trend === "up" ? "text-[#10b981]" : "text-red-500"}>
            {trend === "up" ? <ArrowUpRight className="inline h-3 w-3 mr-1" /> : <ArrowDownRight className="inline h-3 w-3 mr-1" />}
            {change}
          </span>
          <span className="text-zinc-600 ml-1">depuis hier</span>
        </p>
      </CardContent>
    </Card>
  );
}

// Sous-composant pour les items d'activité
function ActivityItem({ agent, action, time, amount }: any) {
  return (
    <div className="flex items-start justify-between border-l-2 border-zinc-800 pl-4 relative">
      <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-[#10b981]" />
      <div>
        <p className="text-sm font-medium text-zinc-200">{action}</p>
        <p className="text-xs text-zinc-500">{agent} • {time} ago</p>
      </div>
      {amount && <span className="text-xs font-bold text-[#10b981]">{amount}</span>}
    </div>
  );
}