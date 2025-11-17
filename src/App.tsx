import { useState } from 'react';
import {
  LayoutDashboard,
  Shield,
  MessageSquare,
  FileText,
  TrendingUp,
  Scale,
  Users,
  BarChart3,
  Brain,
  Clock
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import FraudDetection from './components/FraudDetection';
import VirtualAssistant from './components/VirtualAssistant';
import DocumentProcessing from './components/DocumentProcessing';
import CreditRisk from './components/CreditRisk';
import Compliance from './components/Compliance';
import SentimentAnalysis from './components/SentimentAnalysis';
import ChurnPrediction from './components/ChurnPrediction';
import MeetingSummarizer from './components/MeetingSummarizer';
import PersonalizedRecommendations from './components/PersonalizedRecommendations';

type Tab =
  | 'dashboard'
  | 'fraud'
  | 'assistant'
  | 'documents'
  | 'credit'
  | 'compliance'
  | 'sentiment'
  | 'churn'
  | 'meetings'
  | 'recommendations';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const tabs = [
    { id: 'dashboard' as Tab, name: 'Dashboard', icon: LayoutDashboard },
    { id: 'fraud' as Tab, name: 'Detección de Fraude', icon: Shield },
    { id: 'assistant' as Tab, name: 'Asistente Virtual', icon: MessageSquare },
    { id: 'documents' as Tab, name: 'Procesamiento de Documentos', icon: FileText },
    { id: 'credit' as Tab, name: 'Análisis de Riesgo Crediticio', icon: TrendingUp },
    { id: 'compliance' as Tab, name: 'Compliance y AML', icon: Scale },
    { id: 'sentiment' as Tab, name: 'Análisis de Sentimiento', icon: BarChart3 },
    { id: 'churn' as Tab, name: 'Predicción de Abandono', icon: Users },
    { id: 'meetings' as Tab, name: 'Resúmenes Automáticos', icon: Clock },
    { id: 'recommendations' as Tab, name: 'Recomendaciones Personalizadas', icon: Brain },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'fraud':
        return <FraudDetection />;
      case 'assistant':
        return <VirtualAssistant />;
      case 'documents':
        return <DocumentProcessing />;
      case 'credit':
        return <CreditRisk />;
      case 'compliance':
        return <Compliance />;
      case 'sentiment':
        return <SentimentAnalysis />;
      case 'churn':
        return <ChurnPrediction />;
      case 'meetings':
        return <MeetingSummarizer />;
      case 'recommendations':
        return <PersonalizedRecommendations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-blue-900 to-blue-950 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-blue-800">
          <h1 className="text-2xl font-bold">BIND</h1>
          <p className="text-sm text-blue-200 mt-1">Banco Industrial de Argentina</p>
          <div className="mt-4 pt-4 border-t border-blue-800">
            <p className="text-xs text-blue-300">Soluciones de IA Empresarial</p>
            <p className="text-xs text-blue-400 mt-1">Powered by 42N</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-800 border-l-4 border-blue-400'
                    : 'hover:bg-blue-800/50'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{tab.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-blue-800">
          <p className="text-xs text-blue-300">
            Demo de capacidades de IA
          </p>
          <p className="text-xs text-blue-400 mt-1">
            Versión 1.0 - 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;
