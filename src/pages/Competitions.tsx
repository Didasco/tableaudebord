import React from 'react';
import { Trophy, Calendar, MapPin, Users, Plus } from 'lucide-react';

interface Competition {
  id: string;
  name: string;
  type: string;
  teams: number;
  startDate: string;
  location: string;
  status: 'active' | 'upcoming' | 'completed';
}

const Competitions: React.FC = () => {
  const competitions: Competition[] = [
    {
      id: "C001",
      name: "Ligue 1 - Saison 2025-2026",
      type: "Championnat",
      teams: 16,
      startDate: "15 Sept 2025",
      location: "Kinshasa",
      status: "active"
    },
    {
      id: "C002", 
      name: "Coupe du Président",
      type: "Coupe",
      teams: 32,
      startDate: "01 Oct 2025",
      location: "Nationwide",
      status: "upcoming"
    },
    {
      id: "C003",
      name: "Super Coupe",
      type: "Match unique",
      teams: 2,
      startDate: "20 Août 2025",
      location: "Stade des Martyrs",
      status: "completed"
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      active: "bg-green-100 text-green-700",
      upcoming: "bg-blue-100 text-blue-700", 
      completed: "bg-slate-100 text-slate-700"
    };
    
    const labels = {
      active: "En cours",
      upcoming: "À venir",
      completed: "Terminé"
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Compétitions</h1>
          <p className="text-slate-500 text-sm">Gérez les championnats et tournois.</p>
        </div>
        <button className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
          <Plus size={18} />
          <span>Nouvelle compétition</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Total</p>
              <p className="text-2xl font-bold text-slate-800">12</p>
            </div>
            <Trophy className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">En cours</p>
              <p className="text-2xl font-bold text-green-600">3</p>
            </div>
            <Calendar className="text-green-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">À venir</p>
              <p className="text-2xl font-bold text-blue-600">5</p>
            </div>
            <MapPin className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Équipes</p>
              <p className="text-2xl font-bold text-slate-800">48</p>
            </div>
            <Users className="text-slate-600" size={24} />
          </div>
        </div>
      </div>

      {/* Competitions List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800">Liste des compétitions</h2>
        </div>
        
        <div className="divide-y divide-slate-100">
          {competitions.map((competition) => (
            <div key={competition.id} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-800">{competition.name}</h3>
                    {getStatusBadge(competition.status)}
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-slate-600">
                    <div className="flex items-center space-x-1">
                      <Trophy size={16} />
                      <span>{competition.type}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users size={16} />
                      <span>{competition.teams} équipes</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{competition.startDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={16} />
                      <span>{competition.location}</span>
                    </div>
                  </div>
                </div>
                <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors">
                  Voir détails
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Competitions;
