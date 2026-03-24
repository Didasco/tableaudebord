import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, TrendingUp, Wallet, Award, Target } from 'lucide-react';
import StatCard from '../components/StatCard';
import AnimatedCard from '../components/AnimatedCard';
import Chart from '../components/Chart';

const Dashboard: React.FC = () => {
  // Données pour les graphiques
  const monthlyData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
    datasets: [
      {
        label: 'Joueurs',
        data: [850, 920, 980, 1050, 1150, 1234],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Compétitions',
        data: [3, 4, 4, 5, 6, 8],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const revenueData = {
    labels: ['Inscriptions', 'Sponsoring', 'Médias', 'Billetterie', 'Autres'],
    datasets: [
      {
        data: [35, 30, 15, 12, 8],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  const performanceData = {
    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
    datasets: [
      {
        label: 'Performance',
        data: [65, 78, 82, 91],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 8
      }
    ]
  };

  const recentActivities = [
    { id: 1, event: "Nouveau record d'inscription", club: "Ligue 1", time: "Il y a 10 min", type: "success" },
    { id: 2, event: "Partenariat signé", club: "Vodacom RDC", time: "Il y a 1h", type: "info" },
    { id: 3, event: "Victoire en compétition", club: "TP Mazembe", time: "Il y a 3h", type: "success" },
    { id: 4, event: "Mise à jour système", club: "FECOFA", time: "Il y a 5h", type: "warning" },
  ];

  const getTypeColor = (type: string) => {
    const colors = {
      success: 'bg-emerald-500',
      info: 'bg-blue-500',
      warning: 'bg-amber-500',
      error: 'bg-red-500'
    };
    return colors[type as keyof typeof colors] || 'bg-slate-500';
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards Premium */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total des Joueurs"
          value="1,234"
          icon={Users}
          change="+12%"
          changeType="positive"
          delay={0}
          gradient="from-blue-500 to-blue-600"
        />
        <StatCard
          title="Compétitions Actives"
          value="8"
          icon={Trophy}
          change="+25%"
          changeType="positive"
          delay={0.1}
          gradient="from-emerald-500 to-emerald-600"
        />
        <StatCard
          title="Revenus Mensuels"
          value="2.4M FCFA"
          icon={Wallet}
          change="+18%"
          changeType="positive"
          delay={0.2}
          gradient="from-purple-500 to-purple-600"
        />
        <StatCard
          title="Taux de Croissance"
          value="15.3%"
          icon={TrendingUp}
          change="+2.1%"
          changeType="positive"
          delay={0.3}
          gradient="from-amber-500 to-amber-600"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatedCard delay={0.4} className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Évolution Mensuelle</h3>
            <p className="text-sm text-slate-500">Joueurs et compétitions</p>
          </div>
          <Chart type="line" data={monthlyData} height={250} />
        </AnimatedCard>

        <AnimatedCard delay={0.5} className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Répartition des Revenus</h3>
            <p className="text-sm text-slate-500">Sources de revenus</p>
          </div>
          <Chart type="doughnut" data={revenueData} height={250} />
        </AnimatedCard>
      </div>

      {/* Performance & Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AnimatedCard delay={0.6} className="lg:col-span-2 p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Performance Hebdomadaire</h3>
            <p className="text-sm text-slate-500">Indicateurs de performance</p>
          </div>
          <Chart type="bar" data={performanceData} height={200} />
        </AnimatedCard>

        <AnimatedCard delay={0.7} className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Activités Récentes</h3>
            <p className="text-sm text-slate-500">Dernières mises à jour</p>
          </div>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${getTypeColor(activity.type)}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{activity.event}</p>
                  <p className="text-xs text-slate-500">{activity.club}</p>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </AnimatedCard>
      </div>

      {/* Quick Actions */}
      <AnimatedCard delay={0.8} className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Actions Rapides</h3>
          <p className="text-sm text-slate-500">Accès rapide aux fonctionnalités</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, label: 'Nouveau Joueur', color: 'from-blue-500 to-blue-600' },
            { icon: Trophy, label: 'Créer Compétition', color: 'from-emerald-500 to-emerald-600' },
            { icon: Award, label: 'Générer Rapport', color: 'from-purple-500 to-purple-600' },
            { icon: Target, label: 'Objectifs', color: 'from-amber-500 to-amber-600' },
          ].map((action, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-xl bg-gradient-to-r ${action.color} text-white text-center hover:shadow-lg transition-all`}
            >
              <action.icon size={24} className="mx-auto mb-2" />
              <span className="text-sm font-medium">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </AnimatedCard>
    </div>
  );
};

export default Dashboard;
