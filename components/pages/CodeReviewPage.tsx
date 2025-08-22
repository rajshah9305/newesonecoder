// components/pages/CodeReviewPage.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, LoaderCircle, Lightbulb, AlertTriangle, ArrowLeft, Brain, Settings, Bot } from 'lucide-react';
import Button from '../ui/Button';
import HeroHighlight from '../core/HeroHighlight';
import TextGlitch from '../core/TextGlitch';
import AnalysisReportRenderer from '../core/AnalysisReportRenderer';
import SettingsModal from '../core/SettingsModal';
import { aiService } from '../../services/aiService'; // Fixed import
import { useSettings } from '../../hooks/useSettings';
import Footer from '../core/Footer';

interface CodeReviewPageProps {
  onBack: () => void;
}

const CodeReviewPage: React.FC<CodeReviewPageProps> = ({ onBack }) => {
    const [code, setCode] = useState("import React, { useState, useEffect } from 'react';\n\nfunction MyComponent() {\n  const [data, setData] = useState(null);\n  // This effect runs on every render, which is inefficient.\n  useEffect(() => {\n    fetch('https://api.example.com/data')\n      .then(res => res.json())\n      .then(setData);\n  });\n\n  return <div>{data ? JSON.stringify(data) : 'Loading...'}</div>;\n}");
    const [analysis, setAnalysis] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    
    const { prompt, getCurrentAIConfig, isConfigured, providers } = useSettings();

    const handleReview = async () => {
        const aiConfig = getCurrentAIConfig();
        
        // Check if configuration is complete
        if (!isConfigured()) {
            setError("Please configure your AI provider and API key in settings before analyzing code.");
            return;
        }

        setIsLoading(true);
        setAnalysis("");
        setError("");

        try {
            const result = await aiService.analyzeCode(code, prompt, aiConfig);
            setAnalysis(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
            setAnalysis("");
        } finally {
            setIsLoading(false);
        }
    };

    const openSettings = () => setIsSettingsOpen(true);

    const currentConfig = getCurrentAIConfig();
    const currentProvider = providers.find(p => p.id === currentConfig.provider);

    return (
        <>
            <motion.div
                className="min-h-screen bg-black text-white flex flex-col"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                {/* Background Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,34,57,0.4),transparent_60%)]" />
                </div>

                <div className="relative z-10 flex flex-col h-full w-full">
                    <header className="flex-shrink-0 bg-gray-900/80 backdrop-blur-lg border-b border-cyan-500/20 sticky top-0 z-30">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                            <TextGlitch text="ELITE.AI" hoverText="REVIEW" isSmall={true} />
                            <div className="flex items-center gap-2">
                                {/* Current AI Provider Indicator */}
                                {isConfigured() && currentProvider && (
                                    <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-xs backdrop-blur-sm">
                                        <Bot className="w-3 h-3 text-cyan-400" />
                                        <span className="text-cyan-300 font-medium">{currentProvider.name}</span>
                                        <span className="text-cyan-400">{currentConfig.model}</span>
                                    </div>
                                )}
                                
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={openSettings} 
                                    aria-label="Open Settings"
                                    className={isConfigured() ? '' : 'ring-2 ring-amber-400 ring-offset-2 ring-offset-black'}
                                >
                                    <Settings className={`w-5 h-5 ${isConfigured() ? 'text-cyan-400' : 'text-amber-400'}`} />
                                </Button>
                                <Button variant="outline" onClick={onBack} className="px-3">
                                    <ArrowLeft className="w-4 h-4 mr-0 sm:mr-2" />
                                    <span className="hidden sm:inline">Back to Home</span>
                                </Button>
                            </div>
                        </div>
                    </header>
                    
                    <main className="flex-grow p-4 sm:p-6 lg:p-8">
                        <div className="container mx-auto h-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                            {/* Code Input Section */}
                            <motion.div initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.1}} className="bg-gray-900/70 backdrop-blur-xl border border-cyan-500/20 rounded-xl shadow-2xl shadow-cyan-500/10 p-4 sm:p-6 flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg sm:text-xl font-bold text-white">Your Code</h2>
                                    {!isConfigured() && (
                                        <div className="flex items-center gap-1 text-xs bg-amber-500/10 text-amber-400 px-2 py-1 rounded-full border border-amber-500/30">
                                            <AlertTriangle className="w-3 h-3" />
                                            Setup Required
                                        </div>
                                    )}
                                </div>
                                <textarea
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    className="flex-grow bg-slate-900 text-slate-100 font-mono text-sm p-4 rounded-md resize-none border border-slate-700 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none min-h-[300px] sm:min-h-[400px] lg:min-h-full"
                                    placeholder="Paste your code here..."
                                    aria-label="Code input"
                                />
                                <Button 
                                    onClick={handleReview} 
                                    disabled={isLoading || !code.trim() || !isConfigured()} 
                                    className="mt-4 w-full"
                                >
                                    {isLoading ? (
                                        <><LoaderCircle className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</>
                                    ) : !isConfigured() ? (
                                        <>⚙️ Configure AI First</>
                                    ) : (
                                        <><Zap className="w-5 h-5 mr-2"/> Review Code</>
                                    )}
                                </Button>
                            </motion.div>

                            {/* Analysis Report Section */}
                            <motion.div initial={{opacity: 0, x: 20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.2}} className="bg-gray-900/70 backdrop-blur-xl border border-cyan-500/20 rounded-xl shadow-2xl shadow-cyan-500/10 p-4 sm:p-6 flex flex-col min-h-[400px] sm:min-h-[550px] lg:min-h-full">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg sm:text-xl font-bold text-white">Analysis Report</h2>
                                    {isConfigured() && currentProvider && (
                                        <div className="text-xs text-cyan-400">
                                            Powered by {currentProvider.name}
                                        </div>
                                    )}
                                </div>
                                <div className="bg-slate-900/50 rounded-md p-4 flex-grow border border-slate-700 overflow-y-auto relative">
                                    <AnimatePresence>
                                        {isLoading && (
                                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center text-cyan-400 bg-slate-900/90 z-10 p-4 text-center">
                                                <div className="relative flex flex-col items-center justify-center">
                                                    <div className="absolute w-24 h-24 border-2 border-cyan-500/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
                                                    <div className="absolute w-28 h-28 border-t-2 border-b-2 border-cyan-400 rounded-full animate-spin"></div>
                                                    <Brain className="w-10 h-10 text-cyan-400 relative" />
                                                </div>
                                                <p className="text-lg font-semibold mt-8 text-white">
                                                    {currentProvider?.name || 'AI'} is analyzing your code...
                                                </p>
                                                <p className="text-sm text-cyan-400">This may take a moment.</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                    {!isLoading && !analysis && (
                                        <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 p-4">
                                            {error ? (
                                                <>
                                                    <AlertTriangle className="w-12 h-12 mb-4 text-red-400" />
                                                    <h3 className="text-lg font-semibold mb-2 text-red-400">Analysis Failed</h3>
                                                    <p className="max-w-md text-sm text-slate-300">{error}</p>
                                                    {!isConfigured() && (
                                                        <Button 
                                                            variant="outline" 
                                                            className="mt-4"
                                                            onClick={openSettings}
                                                        >
                                                            Open Settings
                                                        </Button>
                                                    )}
                                                </>
                                            ) : !isConfigured() ? (
                                                <>
                                                    <Settings className="w-12 h-12 mb-4 text-amber-400" />
                                                    <h3 className="text-lg font-semibold mb-2 text-white">Setup Required</h3>
                                                    <p className="mb-4 max-w-md text-slate-300">Configure your AI provider and API key to start analyzing code.</p>
                                                    <Button onClick={openSettings}>
                                                        <Settings className="w-4 h-4 mr-2" />
                                                        Open Settings
                                                    </Button>
                                                </>
                                            ) : (
                                                <>
                                                    <Lightbulb className="w-12 h-12 mb-4 text-cyan-400" />
                                                    <h3 className="text-lg font-semibold mb-2 text-white">Code Review Feedback</h3>
                                                    <p className="text-slate-300">Your code analysis results will appear here.</p>
                                                    <p className="text-slate-300">Paste your code on the left and click "Review Code" to start.</p>
                                                </>
                                            )}
                                        </div>
                                    )}
                                    {analysis && <AnalysisReportRenderer content={analysis} />}
                                </div>
                            </motion.div>
                        </div>
                    </main>
                </div>
            </motion.div>
            <AnimatePresence>
                {isSettingsOpen && <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />}
            </AnimatePresence>
            <Footer />
        </>
    );
};

export default CodeReviewPage;
