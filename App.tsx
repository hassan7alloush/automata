import React, { useState } from 'react';
import { AppView } from './types';
import { 
  LayoutDashboard, 
  Mail, 
  Database, 
  Image as ImageIcon, 
  Map, 
  ChevronRight, 
  Settings,
  Menu
} from 'lucide-react';
import EmailAnalyzer from './components/EmailAnalyzer';
import DataArchitect from './components/DataArchitect';
import VisualEditor from './components/VisualEditor';
import GeoScout from './components/GeoScout';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.EMAIL_ANALYZER);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeView) {
      case AppView.EMAIL_ANALYZER:
        return <EmailAnalyzer />;
      case AppView.DATA_ARCHITECT:
        return <DataArchitect />;
      case AppView.IMAGE_STUDIO:
        return <VisualEditor />;
      case AppView.LOCATION_SCOUT:
        return <GeoScout />;
      default:
        return <EmailAnalyzer />;
    }
  };

  const NavItem = ({ view, icon: Icon, label, description }: { view: AppView, icon: any, label: string, description?: string }) => (
    <button
      onClick={() => {
        setActiveView(view);
        if (window.innerWidth < 768) setSidebarOpen(false);
      }}
      className={`w-full text-left p-3 rounded-lg mb-2 transition-all group flex items-center justify-between ${
        activeView === view 
          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' 
          : 'hover:bg-slate-50 text-slate-600'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 ${activeView === view ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
        <div>
           <div className="font-medium">{label}</div>
           {description && sidebarOpen && <div className="text-xs text-slate-400 font-normal">{description}</div>}
        </div>
      </div>
      {activeView === view && <ChevronRight className="w-4 h-4 opacity-50" />}
    </button>
  );

  return (
    <div className="flex h-screen w-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-20 absolute md:relative h-full shadow-xl md:shadow-none`}>
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          {sidebarOpen ? (
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AutoMata
            </h1>
          ) : (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-slate-600 hidden md:block">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">
            {sidebarOpen ? 'Modules' : '...'}
          </div>
          
          <NavItem 
            view={AppView.EMAIL_ANALYZER} 
            icon={Mail} 
            label={sidebarOpen ? "Report Automator" : "Mail"} 
            description="Text analysis & Reporting"
          />
          <NavItem 
            view={AppView.DATA_ARCHITECT} 
            icon={Database} 
            label={sidebarOpen ? "Data Architect" : "Data"} 
            description="Deep Thinking Mode"
          />
          <NavItem 
            view={AppView.IMAGE_STUDIO} 
            icon={ImageIcon} 
            label={sidebarOpen ? "Visual Studio" : "Img"} 
            description="Nano Banana Editor"
          />
          <NavItem 
            view={AppView.LOCATION_SCOUT} 
            icon={Map} 
            label={sidebarOpen ? "Geo Scout" : "Map"} 
            description="Maps Grounding"
          />
        </div>

        <div className="p-4 border-t border-slate-100">
           <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer text-slate-600">
              <Settings className="w-5 h-5" />
              {sidebarOpen && <span className="text-sm">Settings</span>}
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
         {/* Mobile Header */}
         <div className="md:hidden bg-white p-4 border-b border-slate-200 flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}><Menu /></button>
            <span className="font-bold">AutoMata</span>
         </div>

         <main className="flex-1 p-4 md:p-8 overflow-hidden">
            {renderContent()}
         </main>
      </div>
    </div>
  );
};

export default App;