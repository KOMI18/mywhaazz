"use client";

import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// On simulera les graphiques plus tard avec une librairie comme Recharts
export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header avec bouton d'action rapide */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Tableau de bord</h1>
          <p className="text-zinc-500 text-sm">Bienvenue sur Whaazz. Voici l'état de votre business aujourd'hui.</p>
        </div>
        <Button className="bg-[#10b981] hover:bg-[#0da371] text-white shadow-lg shadow-[#10b981]/20">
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

      <div className="grid gap-6 md:grid-cols-7">
        {/* Graphique principal (Placeholder) */}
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

        {/* Dernières Activités / Commandes */}
        <Card className="md:col-span-3 bg-[#181823] border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">Activités Récentes</CardTitle>
            <CardDescription>Actions en temps réel de vos agents.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ActivityItem 
              agent="Vendeur Douala" 
              action="Commande créée" 
              time="2 min" 
              amount="45,000 FCFA" 
            />
            <ActivityItem 
              agent="Support Client" 
              action="Nouveau prospect" 
              time="15 min" 
            />
            <ActivityItem 
              agent="Vendeur Yaoundé" 
              action="Paiement confirmé" 
              time="1h" 
              amount="12,500 FCFA" 
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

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