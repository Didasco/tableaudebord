import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Search, Menu, X, Settings, HelpCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Fixed on desktop */}
      <div className={`fixed inset-y-0 left-0 z-50 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} transition-transform duration-300 ease-in-out w-64 bg-white shadow-xl lg:block`}>
        <Sidebar />
      </div>

      {/* Main Content Area - With left margin for sidebar */}
      <div className="lg:ml-64 min-h-screen">
        {/* Premium Header - Sticky */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-30"
        >
          <div className="px-6 lg:px-8 lg:pl-12">
            <div className="flex items-center justify-between h-16">
              {/* Left Section */}
              <div className="flex items-center space-x-4">
                {/* Mobile Menu Button */}
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>

                {/* Search Bar */}
                <div className="hidden md:flex items-center space-x-2 bg-slate-50 rounded-xl px-4 py-2 w-96">
                  <Search size={18} className="text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Rechercher dans le système..." 
                    className="bg-transparent outline-none text-sm text-slate-700 placeholder-slate-400 w-full"
                  />
                </div>
              </div>

              {/* Right Section */}
              <div className="flex items-center space-x-3">
                {/* Notifications */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </motion.button>

                {/* Help */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <HelpCircle size={20} />
                </motion.button>

                {/* Settings */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <Settings size={20} />
                </motion.button>

                {/* User Profile */}
                <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-slate-800">Admin User</p>
                    <p className="text-xs text-slate-500">Super Administrateur</p>
                  </div>
                  <div className="relative">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg cursor-pointer"
                    >
                      AH
                    </motion.div>
                    <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="px-6 lg:px-8 lg:pl-12 py-3 border-t border-slate-100">
            <nav className="flex items-center space-x-2 text-sm">
              <span className="text-slate-500">Accueil</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-700 font-medium">Tableau de bord</span>
            </nav>
          </div>
        </motion.header>

        {/* Page Content - Scrollable */}
        <main className="flex-1">
          <div className="p-6 lg:p-8 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {children || <Outlet />}
            </motion.div>
          </div>
        </main>

        {/* Premium Footer - Fixed at bottom */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white/80 backdrop-blur-xl border-t border-slate-200/50 py-4 px-6 lg:px-8 lg:pl-12"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-slate-600">
              © 2024 FECOFA - Fédération Congolaise de Football Association. Tous droits réservés.
            </div>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
                Documentation
              </a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
                Support
              </a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
                Mentions légales
              </a>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
