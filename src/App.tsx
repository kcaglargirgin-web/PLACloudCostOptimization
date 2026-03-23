import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { LEVERS, SERVICES } from './data';
import { FrameworkLever, AwsService, BestPractice } from './types';
import { MatrixChart, MatrixCategory, getPracticeCategory } from './components/MatrixChart';

// Helper to render Lucide icons by name
const Icon = ({ name, className }: { name: string; className?: string }) => {
  const LucideIcon = (LucideIcons as any)[name];
  if (!LucideIcon) return <LucideIcons.HelpCircle className={className} />;
  return <LucideIcon className={className} />;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'framework' | 'services'>('framework');
  const [selectedLever, setSelectedLever] = useState<FrameworkLever | null>(null);
  const [selectedService, setSelectedService] = useState<AwsService | null>(null);
  const [selectedMatrixCategory, setSelectedMatrixCategory] = useState<MatrixCategory | null>(null);

  const renderPracticeCard = (practice: BestPractice) => (
    <div key={practice.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-slate-800 text-lg flex items-center gap-2">
            <LucideIcons.CheckCircle2 className="w-5 h-5 text-emerald-500" />
            {practice.task}
          </h4>
          {activeTab === 'services' && practice.leverShortTitle && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium border border-slate-200">
              <LucideIcons.Layers className="w-3.5 h-3.5" />
              Lever: {practice.leverShortTitle}
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            practice.impact === 'High' ? 'bg-emerald-100 text-emerald-700' : 
            practice.impact === 'Medium' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
          }`}>
            Impact: {practice.impact}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            practice.effort === 'High' ? 'bg-orange-100 text-orange-700' : 
            practice.effort === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
          }`}>
            Effort: {practice.effort}
          </span>
        </div>
      </div>
      <p className="text-slate-600 mb-4 text-sm">{practice.description}</p>
      
      {practice.estimatedSavings && (
        <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-sm font-medium border border-emerald-100">
          <LucideIcons.PiggyBank className="w-4 h-4" />
          Estimated Savings: {practice.estimatedSavings}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
          <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
            <LucideIcons.Search className="w-3 h-3" /> How to Check
          </h5>
          <p className="text-sm text-slate-700">{practice.howToCheck}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h5 className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-2 flex items-center gap-1">
            <LucideIcons.Wrench className="w-3 h-3" /> How to Fix
          </h5>
          <p className="text-sm text-blue-800">{practice.fix}</p>
        </div>
      </div>
    </div>
  );

  const renderFramework = () => {
    if (selectedLever) {
      return (
        <div className="space-y-6">
          <button 
            onClick={() => {
              setSelectedLever(null);
              setSelectedMatrixCategory(null);
            }}
            className="flex items-center text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <LucideIcons.ArrowLeft className="w-4 h-4 mr-1" /> Back to Levers
          </button>
          
          <div className={`${selectedLever.color} p-8 rounded-2xl text-white shadow-lg`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Icon name={selectedLever.iconName} className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold">{selectedLever.title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {selectedLever.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-white/10 p-3 rounded-lg">
                  <LucideIcons.CheckSquare className="w-5 h-5 shrink-0 mt-0.5 text-white/80" />
                  <span className="text-white/90">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="max-w-md">
              <MatrixChart 
                practices={selectedLever.practices} 
                interactive={true}
                selectedCategory={selectedMatrixCategory}
                onSelectCategory={setSelectedMatrixCategory}
              />
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-slate-800">Actionable Best Practices</h3>
              {selectedMatrixCategory && (
                <button 
                  onClick={() => setSelectedMatrixCategory(null)}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                >
                  <LucideIcons.X className="w-4 h-4" /> Clear Filter
                </button>
              )}
            </div>
            {(() => {
              const filteredPractices = selectedLever.practices.filter(p => {
                if (!selectedMatrixCategory) return true;
                return getPracticeCategory(p) === selectedMatrixCategory;
              });

              if (filteredPractices.length > 0) {
                return filteredPractices.map(renderPracticeCard);
              }

              return (
                <div className="text-center p-8 bg-slate-50 rounded-xl border border-slate-200 text-slate-500">
                  {selectedMatrixCategory 
                    ? "No practices found for this category." 
                    : "No specific practices documented for this lever yet."}
                </div>
              );
            })()}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-slate-800">Strategic Framework Levers</h2>
        <p className="text-slate-600 mb-6">Select a lever to view detailed strategies and actionable best practices.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEVERS.map((lever, idx) => (
            <div 
              key={lever.id}
              onClick={() => {
                setSelectedLever(lever);
                setSelectedMatrixCategory(null);
              }}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className={`${lever.color} p-6 text-white flex items-center justify-between`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                    {idx + 1}
                  </div>
                  <h3 className="font-semibold text-lg">{lever.shortTitle}</h3>
                </div>
                <Icon name={lever.iconName} className="w-6 h-6 opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {lever.points.slice(0, 3).map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <LucideIcons.ChevronRight className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                      {point}
                    </li>
                  ))}
                  {lever.points.length > 3 && (
                    <li className="text-sm text-slate-400 italic pl-6">
                      + {lever.points.length - 3} more areas
                    </li>
                  )}
                </ul>
                <MatrixChart practices={lever.practices} />
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-500">
                    {lever.practices.length} Best Practices
                  </span>
                  <span className="text-sm font-medium text-blue-600 group-hover:underline">
                    View Details
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderServices = () => {
    if (selectedService) {
      return (
        <div className="space-y-6">
          <button 
            onClick={() => setSelectedService(null)}
            className="flex items-center text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <LucideIcons.ArrowLeft className="w-4 h-4 mr-1" /> Back to Services
          </button>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-slate-100 rounded-xl text-slate-700">
                <Icon name={selectedService.iconName} className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-800">{selectedService.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {selectedService.size}
                  </span>
                  {selectedService.isTop && (
                    <span className="text-sm text-pink-600 bg-pink-50 px-2 py-0.5 rounded flex items-center gap-1">
                      <LucideIcons.Star className="w-3 h-3 fill-current" /> Top Category
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Service-Specific Best Practices</h3>
            {selectedService.practices.length > 0 ? (
              selectedService.practices.map(renderPracticeCard)
            ) : (
              <div className="text-center p-12 bg-slate-50 rounded-xl border border-slate-200 text-slate-500">
                <LucideIcons.SearchX className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                <p>No specific cost-saving practices documented for this service category yet.</p>
                <p className="text-sm mt-1">Check back later as we expand our database.</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-slate-800">AWS Service Categories</h2>
        <p className="text-slate-600 mb-6">Explore cost optimization strategies by specific AWS service layers.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              onClick={() => setSelectedService(service)}
              className={`relative p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md flex flex-col items-center text-center h-full
                ${service.size === '>30 products' ? 'bg-pink-50/50 border-pink-100 hover:border-pink-300' : 
                  service.size === '10-30 products' ? 'bg-yellow-50/50 border-yellow-100 hover:border-yellow-300' : 
                  'bg-slate-50/50 border-slate-200 hover:border-slate-300'}
              `}
            >
              {service.isTop && (
                <div className="absolute top-2 left-2 text-pink-500">
                  <LucideIcons.Star className="w-4 h-4 fill-current" />
                </div>
              )}
              <div className="p-3 bg-white rounded-full shadow-sm mb-3 text-slate-700">
                <Icon name={service.iconName} className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-slate-800 text-sm mb-1">{service.name}</h3>
              <div className="mt-auto pt-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  {service.practices.length} Practices
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex gap-4 items-center justify-center mt-8 pt-6 border-t border-slate-200 text-xs text-slate-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-pink-100 border border-pink-200 rounded-sm"></div> &gt;30 products</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-100 border border-yellow-200 rounded-sm"></div> 10-30 products</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-100 border border-slate-200 rounded-sm"></div> &lt;10 products</div>
          <div className="flex items-center gap-1 ml-4"><LucideIcons.Star className="w-3 h-3 text-pink-500 fill-current" /> Top category</div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <LucideIcons.CloudLightning className="w-6 h-6 text-blue-400" />
            <span>CloudOptima</span>
          </div>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Cost Modernization</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <div className="pt-2 pb-2">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Knowledge Base</p>
          </div>

          <button 
            onClick={() => { setActiveTab('framework'); setSelectedService(null); setSelectedMatrixCategory(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'framework' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LucideIcons.Layers className="w-5 h-5" />
            <span className="font-medium">Framework Levers</span>
          </button>
          
          <button 
            onClick={() => { setActiveTab('services'); setSelectedLever(null); setSelectedMatrixCategory(null); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'services' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LucideIcons.Server className="w-5 h-5" />
            <span className="font-medium">Service Layers</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-5 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-xl font-semibold text-slate-800 capitalize">
            {activeTab === 'framework' && selectedLever ? 'Framework Details' : 
             activeTab === 'services' && selectedService ? 'Service Details' : 
             activeTab.replace('-', ' ')}
          </h1>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg transition-colors">
              <LucideIcons.Download className="w-4 h-4" /> Export Report
            </button>
          </div>
        </header>
        
        <main className="p-8 max-w-7xl mx-auto">
          {activeTab === 'framework' && renderFramework()}
          {activeTab === 'services' && renderServices()}
        </main>
      </div>
    </div>
  );
}

