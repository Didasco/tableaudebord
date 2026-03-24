import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, TrendingUp, Activity, Plus, X, User } from 'lucide-react';

interface Player {
  id: string;
  name: string;
  club: string;
  category: string;
  status: string;
  ia: boolean;
  age: number;
  position: string;
  marketValue: string;
  nationality: string;
  joinedDate: string;
  performance: number;
  photo?: string | null;
}

const PlayersList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [players, setPlayers] = useState<Player[]>([
    { 
      id: "PL001", 
      name: "Marcello Jamba", 
      club: "AS Vita Club", 
      category: "Senior", 
      status: "Validé", 
      ia: true,
      age: 24,
      position: "Attaquant",
      marketValue: "850K FCFA",
      nationality: "RDC",
      joinedDate: "15 Jan 2024",
      performance: 92
    },
    { 
      id: "PL002", 
      name: "Fiston Mayele", 
      club: "Pyramids FC", 
      category: "Senior", 
      status: "Validé", 
      ia: false,
      age: 28,
      position: "Attaquant",
      marketValue: "1.2M FCFA",
      nationality: "RDC",
      joinedDate: "20 Jan 2024",
      performance: 88
    },
    { 
      id: "PL003", 
      name: "Cédric Bakambu", 
      club: "Al-Nassr", 
      category: "Senior", 
      status: "Validé", 
      ia: true,
      age: 32,
      position: "Attaquant",
      marketValue: "1.5M FCFA",
      nationality: "RDC",
      joinedDate: "05 Jan 2024",
      performance: 90
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    club: '',
    category: 'Senior',
    age: '',
    position: '',
    marketValue: '',
    nationality: 'RDC',
    photo: undefined
  });

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: players.length,
    active: players.filter(p => p.status === 'Validé').length,
    avgPerformance: Math.round(players.reduce((acc, p) => acc + p.performance, 0) / players.length)
  };

  const handleAddPlayer = () => {
    if (formData.name && formData.club && formData.age && formData.position) {
      const newPlayer: Player = {
        id: `PL${String(players.length + 1).padStart(3, '0')}`,
        name: formData.name,
        club: formData.club,
        category: formData.category,
        status: "En attente",
        ia: false,
        age: parseInt(formData.age),
        position: formData.position,
        marketValue: formData.marketValue || "À évaluer",
        nationality: formData.nationality,
        joinedDate: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
        performance: Math.floor(Math.random() * 30) + 70,
        photo: formData.photo
      };

      setPlayers([...players, newPlayer]);
      setFormData({
        name: '',
        club: '',
        category: 'Senior',
        age: '',
        position: '',
        marketValue: '',
        nationality: 'RDC',
        photo: undefined
      });
      setShowAddModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Stats minimalistes */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Total Joueurs</p>
              <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Actifs</p>
              <p className="text-2xl font-bold text-slate-900">{stats.active}</p>
            </div>
            <Activity className="w-8 h-8 text-green-500" />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Performance</p>
              <p className="text-2xl font-bold text-slate-900">{stats.avgPerformance}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </motion.div>
      </motion.div>

      {/* Barre de recherche et bouton d'ajout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher un joueur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} />
            Inscrire un Joueur
          </motion.button>
        </div>
      </motion.div>

      {/* Grille des joueurs avec animations */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredPlayers.map((player, index) => (
          <motion.div
            key={player.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              y: -5,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
            className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 cursor-pointer"
          >
            {/* En-tête joueur */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{player.name}</h3>
                <p className="text-sm text-slate-500">{player.club}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${
                player.status === 'Validé' ? 'bg-green-500' : 'bg-amber-500'
              }`} />
            </div>

            {/* Performance graphique simple */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Performance</span>
                <span className="font-medium">{player.performance}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${player.performance}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                  className={`h-2 rounded-full ${
                    player.performance >= 90 ? 'bg-green-500' : 
                    player.performance >= 80 ? 'bg-blue-500' : 'bg-amber-500'
                  }`}
                />
              </div>
            </div>

            {/* Infos essentielles */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Position</span>
                <span className="font-medium">{player.position}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Âge</span>
                <span className="font-medium">{player.age} ans</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Valeur</span>
                <span className="font-medium">{player.marketValue}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Message si aucun résultat */}
      {filteredPlayers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-slate-500">Aucun joueur trouvé</p>
        </motion.div>
      )}

      {/* Modal d'inscription */}
      {showAddModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="bg-white rounded-xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Inscrire un Joueur</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Photo Section */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-4">
                  Photo du Joueur
                </label>
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                    {formData.photo ? (
                      <img 
                        src={formData.photo} 
                        alt="Photo du joueur" 
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <div className="text-center">
                        <User size={48} className="text-slate-400" />
                        <p className="text-xs text-slate-500 mt-2">Cliquez pour ajouter</p>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          const result = reader.result as string | null | undefined;
                          setFormData(prev => ({...prev, photo: result}));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                    id="photo-input"
                  />
                  <button
                    type="button"
                    onClick={() => document.getElementById('photo-input')?.click()}
                    className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    {formData.photo ? 'Changer la photo' : 'Ajouter une photo'}
                  </button>
                </div>
              </div>

              {/* Form Fields Section */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Entrez le nom du joueur"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Club Actuel
                  </label>
                  <input
                    type="text"
                    value={formData.club}
                    onChange={(e) => setFormData({...formData, club: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Entrez le nom du club"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Âge
                    </label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Âge"
                      min="16"
                      max="45"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Catégorie
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Junior">Junior</option>
                      <option value="Espoir">Espoir</option>
                      <option value="Senior">Senior</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Position
                  </label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Sélectionner une position</option>
                    <option value="Gardien">Gardien</option>
                    <option value="Défenseur">Défenseur</option>
                    <option value="Milieu">Milieu</option>
                    <option value="Attaquant">Attaquant</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nationalité
                    </label>
                    <select
                      value={formData.nationality}
                      onChange={(e) => setFormData({...formData, nationality: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="RDC">RDC</option>
                      <option value="France">France</option>
                      <option value="Belgique">Belgique</option>
                      <option value="Suisse">Suisse</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Valeur Marchande
                    </label>
                    <input
                      type="text"
                      value={formData.marketValue}
                      onChange={(e) => setFormData({...formData, marketValue: e.target.value})}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="ex: 500K FCFA"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6 pt-6 border-t border-slate-200">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-3 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors font-medium"
              >
                Annuler
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddPlayer}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg"
              >
                Inscrire le Joueur
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default PlayersList;
