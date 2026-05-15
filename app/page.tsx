"use client";

import Link from "next/link";
import { 
  Zap, 
  Users, 
  ShoppingBag, 
  CreditCard, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  Smartphone, 
  Bot,
  Sparkles,
  Layers,
  LineChart
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f0f17] text-white overflow-x-hidden selection:bg-[#10b981]/30">
      
      {/* 1. NAV BAR */}
      <header className="border-b border-zinc-800 bg-[#0f0f17]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10b981]">
              <Zap className="h-5 w-5 text-white" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">Whaazz</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Fonctionnalités</a>
            <a href="#dashboard-preview" className="hover:text-white transition-colors">Gestion & Stats</a>
            <a href="#pricing" className="hover:text-white transition-colors">Tarifs</a>
          </nav>
          <div>
            <Link href="/auth/login">
              <Button className="bg-[#10b981] hover:bg-[#0da371] text-white font-medium rounded-xl">
                Connexion
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Texte explicitif Whaazz */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
           
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
              Créez vos propres <span className="text-[#10b981]">Agents IA</span> connectés à votre WhatsApp.
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Déployez des assistants intelligents capables de vendre vos produits, d'enregistrer les commandes, de collecter et vérifier les paiements. Suivez toute votre activité commerciale grâce à notre mini-logiciel de gestion intégré.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link href="/auth/login" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-[#10b981] hover:bg-[#0da371] text-white px-8 py-6 text-base font-semibold rounded-2xl shadow-lg shadow-[#10b981]/20 group">
                  Créer un agent maintenant
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href="/dashboard" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto border-zinc-800 text-zinc-300 hover:bg-zinc-900 px-8 py-6 text-base font-medium rounded-2xl">
                  Voir l'espace gestion
                </Button>
              </a>
            </div>
          </div>

          {/* Illustration Droite : Simulation d'un Agent IA de la plateforme en action */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#10b981]/10 to-purple-500/10 blur-3xl rounded-full -z-10 w-72 h-72 mx-auto" />
            
            {/* Maquette Smartphone CSS */}
            <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[580px] w-[290px] shadow-2xl overflow-hidden ring-1 ring-zinc-700/50">
              <div className="w-full h-full bg-[#0f0f15] p-3 flex flex-col justify-between text-xs">
                
                {/* En-tête dynamique de l'agent créé sur Whaazz */}
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-2 mb-2">
                  <div className="h-6 w-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-[10px]">AI</div>
                  <div>
                    <p className="font-semibold text-white">+ 237 699 999 999</p>
                    <p className="text-[9px] text-[#10b981]">En ligne</p>
                  </div>
                </div>

                {/* Flux de vente automatisé (Vision -> Commande -> Paiement) */}
                <div className="flex-1 space-y-3 overflow-y-auto pt-1 text-[11px]">
                  <div className="bg-[#10b981]/10 text-white p-2 rounded-2xl rounded-tr-none max-w-[85%] ml-auto border border-[#10b981]/20">
                    <p>Je veux commander cet article (photo ci-dessus)</p>
                  </div>
                  
                  <div className="bg-zinc-900 text-zinc-300 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] border border-zinc-800">
                    <span className="text-[9px] text-purple-400 font-bold block mb-1">🤖 Vision AI</span>
                    Produit identifié : **Air Jordan 4** en stock. 
                    Souhaitez-vous valider la commande de 1 unité pour **45 000 FCFA** ?
                  </div>

                  <div className="bg-[#10b981]/10 text-white p-2 rounded-2xl rounded-tr-none max-w-[85%] ml-auto border border-[#10b981]/20">
                    <p>Oui, je valide à Yaoundé. Voici mon paiement Mobile Money</p>
                  </div>

                  <div className="bg-zinc-900 text-zinc-300 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] border border-zinc-800">
                    <span className="text-[9px] text-[#10b981] font-bold block mb-1">✅ Paiement Vérifié</span>
                    Paiement reçu avec succès. Commande **ORD-9021** enregistrée et envoyée sur votre tableau de bord Whaazz !
                  </div>
                </div>

                {/* Input WhatsApp */}
                <div className="border-t border-zinc-900 pt-2 flex items-center gap-1">
                  <div className="bg-zinc-900 rounded-full px-3 py-1.5 flex-1 text-zinc-600 text-[10px]">
                    Discussion automatisée...
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES (PLATEFORME MULTI-AGENT) */}
      <section id="features" className="py-20 bg-[#14141f] border-t border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-extrabold sm:text-4xl text-white">
              Bien plus qu'un simple Chatbot WhatsApp
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
              Une suite complète d'outils pour déléguer votre business à des intelligences artificielles connectées à vos inventaires.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <CardFeature 
              icon={<Users className="h-5 w-5 text-[#10b981]" />}
              title="Architecture Multi-Agents"
              description="Créez et configurez plusieurs agents IA. Assignez-les à des numéros WhatsApp, des régions ou des objectifs business distincts."
            />
            <CardFeature 
              icon={<Bot className="h-5 w-5 text-purple-400" />}
              title="Vente Autonome par l'Image"
              description="Vos agents analysent les photos reçues de vos clients pour identifier le produit exact au catalogue et générer l'achat."
            />
            <CardFeature 
              icon={<CreditCard className="h-5 w-5 text-blue-400" />}
              title="Collecte & Vérification"
              description="L'agent prend en charge l'enregistrement de la commande, collecte le paiement et valide son exécution en temps réel."
            />
            <CardFeature 
              icon={<Layers className="h-5 w-5 text-orange-400" />}
              title="Mini-Logiciel de Gestion"
              description="Toutes les interactions se transforment en données commerciales structurées directement exploitables sur le dashboard."
            />
          </div>
        </div>
      </section>

      {/* 4. SECTION BACKOFFICE : LE MINI-LOGICIEL DE GESTION */}
      <section id="dashboard-preview" className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="h-10 w-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Pilotez vos ventes grâce aux graphiques intégrés
            </h2>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
              Whaazz centralise vos processus métier. Ne naviguez plus à l'aveugle : analysez vos performances grâce à nos modules de reporting financiers et de suivi des stocks.
            </p>
            <div className="space-y-3 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span>Visualisation de la courbe des ventes cumulées</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span>Suivi automatisé de la valeur totale nette de votre stock</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span>Tableau de bord de gestion des commandes en temps réel</span>
              </div>
            </div>
          </div>

          {/* Container de droite : Capture d'écran réelle du Dashboard Whaazz */}
          <div className="lg:col-span-7 bg-[#181823] border border-zinc-800 rounded-2xl p-2 sm:p-4 shadow-2xl relative overflow-hidden group">
            {/* Barre style fenêtre de navigateur pour un effet pro */}
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 pb-3 pt-1">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]/60" />
              </div>
              <div className="text-[10px] text-zinc-600 font-mono bg-[#0f0f17] px-3 py-0.5 rounded-md border border-zinc-900">
                ://whaazz.com
              </div>
              <div className="w-10" /> {/* Équilibreur visuel */}
            </div>

            {/* Zone d'affichage de votre capture d'écran */}
            <div className="w-full bg-[#0f0f17] rounded-xl overflow-hidden border border-zinc-900 shadow-inner mt-2">
              {/* 🛑 METTEZ LE LIEN DE LA CAPTURE D'ÉCRAN DE VOTRE DASHBOARD ICI */}
              <img 
                src="/agent.png" // Lien d'exemple temporaire, remplacez par le vôtre
                alt="Capture d'écran du tableau de bord d'administration et des graphiques Whaazz" 
                className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>


        </div>
      </section>

      {/* 5. FOOTER CALL TO ACTION */}
      <footer className="border-t border-zinc-900 bg-[#0c0c12] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-2xl font-bold text-white">Centralisez, automatisez et pilotez votre business.</h3>
          <p className="text-zinc-500 text-sm max-w-md mx-auto">
            Créez votre compte Whaazz dès aujourd'hui et configurez votre premier agent commercial intelligent en moins de 5 minutes.
          </p>
          <div>
            <Link href="/dashboard">
              <Button className="bg-[#10b981] hover:bg-[#0da371] text-white px-6 py-5 font-semibold rounded-xl">
                Ouvrir le Tableau de Gestion
              </Button>
            </Link>
          </div>
          <div className="pt-6 border-t border-zinc-900 text-xs text-zinc-600">
            © {new Date().getFullYear()} Whaazz. Mini-ERP & Plateforme Automatisée Multi-Agents IA. Tous droits réservés.
          </div>
        </div>
      </footer>

    </div>
  );
}

function CardFeature({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-[#181823] border border-zinc-800/60 rounded-2xl p-5 space-y-4 hover:border-zinc-700/80 transition-colors">
      <div className="p-2.5 bg-zinc-900 rounded-xl w-fit border border-zinc-800">
        {icon}
      </div>
      <h3 className="text-base font-bold text-white">{title}</h3>
      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">{description}</p>
    </div>
  );
}
