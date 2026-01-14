import React, { useState, useEffect } from 'react';
import { queryLocationIntelligence } from '../services/geminiService';
import { MapPin, Search, Navigation, ExternalLink, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const GeoScout: React.FC = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState<{ lat: number, lng: number } | undefined>(undefined);
  const [result, setResult] = useState<{ text: string, mapLinks: any[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    // Try to get location on mount if permitted
    if (navigator.geolocation) {
      setLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocating(false);
        },
        (err) => {
          console.warn("Location access denied or failed", err);
          setLocating(false);
        }
      );
    }
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await queryLocationIntelligence(query, location);
      setResult(data);
    } catch (e) {
      console.error(e);
      setResult({ text: "Error retrieving location data.", mapLinks: [] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-green-600" />
            Geo Intelligence
          </h2>
          <div className="text-xs font-medium px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-100 flex items-center gap-1">
            {locating ? (
               <>Locating... <Loader2 className="w-3 h-3 animate-spin"/></>
            ) : location ? (
               <><Navigation className="w-3 h-3" /> Using your location</>
            ) : (
               "Location unavailable"
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Ask about places, e.g., 'Best coffee shops nearby open now' or 'Distance from NY to London'"
            className="flex-1 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
          />
          <button
            onClick={handleSearch}
            disabled={loading || !query}
            className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-lg font-medium disabled:opacity-50 flex items-center gap-2"
          >
             {loading ? <Loader2 className="animate-spin" /> : <Search />}
          </button>
        </div>
      </div>

      {result && (
        <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
           <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-y-auto">
              <div className="markdown-body">
                 <ReactMarkdown>{result.text}</ReactMarkdown>
              </div>
           </div>

           {result.mapLinks.length > 0 && (
             <div className="w-full lg:w-80 bg-slate-50 p-4 rounded-xl border border-slate-200 overflow-y-auto">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Sources</h3>
                <div className="space-y-2">
                  {result.mapLinks.map((link, idx) => (
                    <a 
                      key={idx} 
                      href={link.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block p-3 bg-white rounded-lg border border-slate-200 hover:border-green-400 hover:shadow-sm transition-all group"
                    >
                      <div className="text-sm font-medium text-slate-800 group-hover:text-green-700 line-clamp-2">
                        {link.title || "Google Maps Location"}
                      </div>
                      <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                         View on Maps <ExternalLink className="w-3 h-3" />
                      </div>
                    </a>
                  ))}
                </div>
             </div>
           )}
        </div>
      )}
    </div>
  );
};

export default GeoScout;