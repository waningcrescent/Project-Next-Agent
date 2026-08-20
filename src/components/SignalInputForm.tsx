import React, { useState, useEffect } from 'react';
import { 
  Play, 
  TrendingUp, 
  Globe2, 
  Calendar, 
  Share2, 
  Plus, 
  Trash2, 
  AlertCircle,
  HelpCircle,
  BarChart3
} from 'lucide-react';
import { SignalInput, GeoMentionBreakdown, UpcomingEvent } from '../types';
import { TimeSeriesChart } from './TimeSeriesChart';

interface SignalInputFormProps {
  initialSignal: SignalInput;
  onSubmit: (signal: SignalInput) => void;
  isLoading: boolean;
}

export const SignalInputForm: React.FC<SignalInputFormProps> = ({
  initialSignal,
  onSubmit,
  isLoading
}) => {
  const [trendTitle, setTrendTitle] = useState(initialSignal.trendTitle);
  const [trendDescription, setTrendDescription] = useState(initialSignal.trendDescription);
  const [timeSeriesStr, setTimeSeriesStr] = useState(initialSignal.timeSeries.join(', '));
  const [timeUnit, setTimeUnit] = useState(initialSignal.timeUnit || 'Weeks');
  const [geoList, setGeoList] = useState<GeoMentionBreakdown[]>(initialSignal.geoBreakdown || []);
  const [hasNoGeoData, setHasNoGeoData] = useState(!initialSignal.geoBreakdown || initialSignal.geoBreakdown.length === 0);
  const [spreadDiversity, setSpreadDiversity] = useState<'organic_broad' | 'single_cluster' | 'niche_community'>(
    initialSignal.spreadDiversity || 'organic_broad'
  );
  const [spreadNotes, setSpreadNotes] = useState(initialSignal.spreadNotes || '');
  const [eventsList, setEventsList] = useState<UpcomingEvent[]>(initialSignal.upcomingEvents || []);

  // Update when initialSignal changes (e.g. when preset loaded)
  useEffect(() => {
    setTrendTitle(initialSignal.trendTitle);
    setTrendDescription(initialSignal.trendDescription);
    setTimeSeriesStr(initialSignal.timeSeries.join(', '));
    setTimeUnit(initialSignal.timeUnit || 'Weeks');
    setGeoList(initialSignal.geoBreakdown || []);
    setHasNoGeoData(!initialSignal.geoBreakdown || initialSignal.geoBreakdown.length === 0);
    setSpreadDiversity(initialSignal.spreadDiversity || 'organic_broad');
    setSpreadNotes(initialSignal.spreadNotes || '');
    setEventsList(initialSignal.upcomingEvents || []);
  }, [initialSignal]);

  // Parse time series
  const parsedTimeSeries = timeSeriesStr
    .split(',')
    .map(s => parseInt(s.trim(), 10))
    .filter(n => !isNaN(n));

  // Quick calculations
  const latest = parsedTimeSeries[parsedTimeSeries.length - 1] ?? 0;
  const prev = parsedTimeSeries[parsedTimeSeries.length - 2] ?? latest;
  const prev2 = parsedTimeSeries[parsedTimeSeries.length - 3] ?? prev;
  const currentVelocity = latest - prev;
  const prevVelocity = prev - prev2;
  const currentAcceleration = currentVelocity - prevVelocity;

  const handleAddGeo = () => {
    setGeoList([...geoList, { country: '', sharePercent: 10 }]);
  };

  const handleRemoveGeo = (index: number) => {
    setGeoList(geoList.filter((_, i) => i !== index));
  };

  const handleGeoChange = (index: number, field: keyof GeoMentionBreakdown, value: any) => {
    const updated = [...geoList];
    updated[index] = { ...updated[index], [field]: value };
    setGeoList(updated);
  };

  const handleAddEvent = () => {
    setEventsList([...eventsList, { title: '', country: '', date: '', description: '' }]);
  };

  const handleRemoveEvent = (index: number) => {
    setEventsList(eventsList.filter((_, i) => i !== index));
  };

  const handleEventChange = (index: number, field: keyof UpcomingEvent, value: string) => {
    const updated = [...eventsList];
    updated[index] = { ...updated[index], [field]: value };
    setEventsList(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedTimeSeries.length === 0) return;

    const signal: SignalInput = {
      trendTitle: trendTitle.trim() || 'Untitled Social Trend',
      trendDescription: trendDescription.trim() || 'Trend description not specified.',
      timeSeries: parsedTimeSeries,
      timeUnit,
      geoBreakdown: hasNoGeoData ? undefined : geoList.filter(g => g.country.trim() !== ''),
      spreadDiversity,
      spreadNotes,
      upcomingEvents: eventsList.filter(ev => ev.title.trim() !== '')
    };

    onSubmit(signal);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Title & Description */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center space-x-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
            <span>Signal / Trend Definition</span>
          </label>
          <span className="text-[11px] font-semibold text-slate-400">Project NEXT Evaluator Input</span>
        </div>

        <div>
          <input
            id="trend-title-input"
            type="text"
            required
            placeholder="e.g. Turmeric Golden Glow & Haldi Skincare Rituals"
            value={trendTitle}
            onChange={(e) => setTrendTitle(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
        </div>

        <div>
          <textarea
            id="trend-description-input"
            required
            rows={2}
            placeholder="Describe the cultural context, social sentiment, creator conversations, and consumer behavior..."
            value={trendDescription}
            onChange={(e) => setTrendDescription(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors leading-relaxed"
          />
        </div>
      </div>

      {/* Time-Series & Live Calculations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-3 border-t border-slate-100">
        
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center space-x-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Mention Count Time Series</span>
            </label>
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-slate-500 text-[11px] font-medium">Units:</span>
              <select
                value={timeUnit}
                onChange={(e) => setTimeUnit(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-slate-700 rounded-lg px-2 py-0.5 text-[11px] font-medium focus:outline-none focus:border-indigo-500 focus:bg-white"
              >
                <option value="Weeks">Weeks</option>
                <option value="Days">Days</option>
                <option value="Hours">Hours</option>
              </select>
            </div>
          </div>

          <div>
            <input
              id="time-series-input"
              type="text"
              required
              placeholder="e.g. 1400, 3100, 7800, 19500, 48200"
              value={timeSeriesStr}
              onChange={(e) => setTimeSeriesStr(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-mono text-indigo-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Comma-separated volume points (earliest → latest window). At least 3 points recommended for acceleration.
            </p>
          </div>

          {/* Mathematical metrics preview */}
          <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Latest Vol</span>
              <strong className="text-slate-800 text-xs font-bold">{latest.toLocaleString()}</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Velocity (ΔV)</span>
              <strong className={`text-xs font-bold ${currentVelocity >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {currentVelocity >= 0 ? '+' : ''}{currentVelocity.toLocaleString()}
              </strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Accel (ΔA)</span>
              <strong className={`text-xs font-bold ${currentAcceleration >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
                {currentAcceleration >= 0 ? '+' : ''}{currentAcceleration.toLocaleString()}
              </strong>
            </div>
          </div>
        </div>

        {/* Live SVG Graph Preview */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <TimeSeriesChart data={parsedTimeSeries} timeUnit={timeUnit} height={130} />
        </div>

      </div>

      {/* Geographic Breakdown & Spread Diversity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-100">
        
        {/* Country Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
              <Globe2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Country-of-Origin Breakdown</span>
            </label>
            <label className="flex items-center space-x-1.5 text-[11px] text-amber-700 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={hasNoGeoData}
                onChange={(e) => setHasNoGeoData(e.target.checked)}
                className="rounded bg-slate-50 border-slate-300 text-indigo-600 focus:ring-0"
              />
              <span>Simulate Missing Geo Gap</span>
            </label>
          </div>

          {!hasNoGeoData ? (
            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {geoList.map((geo, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
                  <input
                    type="text"
                    placeholder="e.g. India, UK, Brazil..."
                    value={geo.country}
                    onChange={(e) => handleGeoChange(idx, 'country', e.target.value)}
                    className="flex-1 bg-transparent border-0 text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none"
                  />
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={geo.sharePercent}
                      onChange={(e) => handleGeoChange(idx, 'sharePercent', parseInt(e.target.value, 10) || 0)}
                      className="w-14 bg-white border border-slate-300 text-slate-800 text-xs font-bold rounded px-1.5 py-0.5 text-center focus:outline-none"
                    />
                    <span className="text-xs text-slate-500 font-medium">%</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveGeo(idx)}
                    className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddGeo}
                className="w-full py-1.5 rounded-lg border border-dashed border-slate-300 hover:border-indigo-400 text-[11px] font-semibold text-slate-500 hover:text-indigo-600 flex items-center justify-center space-x-1 transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>Add Origin Country</span>
              </button>
            </div>
          ) : (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold block text-amber-900">Missing Geographic Origin Simulation</strong>
                <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
                  Stage 1 will note this as an official data gap. Stage 2 Layer B and Stage 5 will evaluate on tone only with reduced confidence.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Spread Diversity & Community Notes */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
            <Share2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Spread Diversity Assessment</span>
          </label>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setSpreadDiversity('organic_broad')}
              className={`p-2 rounded-xl text-xs font-medium text-center border transition-all ${
                spreadDiversity === 'organic_broad'
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-300 font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <strong className="block text-[11px]">Organic Broad</strong>
              <span className="text-[9px] text-slate-400 font-normal">Multi-community</span>
            </button>
            <button
              type="button"
              onClick={() => setSpreadDiversity('single_cluster')}
              className={`p-2 rounded-xl text-xs font-medium text-center border transition-all ${
                spreadDiversity === 'single_cluster'
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-300 font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <strong className="block text-[11px]">Single Cluster</strong>
              <span className="text-[9px] text-slate-400 font-normal">1 Creator / Account</span>
            </button>
            <button
              type="button"
              onClick={() => setSpreadDiversity('niche_community')}
              className={`p-2 rounded-xl text-xs font-medium text-center border transition-all ${
                spreadDiversity === 'niche_community'
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-300 font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <strong className="block text-[11px]">Niche Hub</strong>
              <span className="text-[9px] text-slate-400 font-normal">Subculture group</span>
            </button>
          </div>

          <div>
            <input
              type="text"
              placeholder="Community notes (e.g. 8,400+ creator handles, foodies & beauty influencers)..."
              value={spreadNotes}
              onChange={(e) => setSpreadNotes(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
            />
          </div>
        </div>

      </div>

      {/* Upcoming Events Calendar (Stage 3) */}
      <div className="space-y-3 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-600" />
            <span>Upcoming Events Calendar (Stage 3 Cross-Check)</span>
          </label>
          <button
            type="button"
            onClick={handleAddEvent}
            className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
          >
            <Plus className="w-3 h-3" />
            <span>Add Event</span>
          </button>
        </div>

        {eventsList.length > 0 ? (
          <div className="space-y-2">
            {eventsList.map((evt, idx) => (
              <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  placeholder="Event Title (e.g. Diwali Festivities)"
                  value={evt.title}
                  onChange={(e) => handleEventChange(idx, 'title', e.target.value)}
                  className="sm:col-span-4 bg-white border border-slate-300 text-xs text-slate-800 font-medium rounded px-2.5 py-1.5 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Country (e.g. India)"
                  value={evt.country}
                  onChange={(e) => handleEventChange(idx, 'country', e.target.value)}
                  className="sm:col-span-3 bg-white border border-slate-300 text-xs text-slate-800 font-medium rounded px-2.5 py-1.5 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Date (e.g. Nov 2027)"
                  value={evt.date}
                  onChange={(e) => handleEventChange(idx, 'date', e.target.value)}
                  className="sm:col-span-2 bg-white border border-slate-300 text-xs text-slate-800 font-medium rounded px-2.5 py-1.5 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Relevance / notes"
                  value={evt.description}
                  onChange={(e) => handleEventChange(idx, 'description', e.target.value)}
                  className="sm:col-span-2 bg-white border border-slate-300 text-xs text-slate-800 font-medium rounded px-2.5 py-1.5 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveEvent(idx)}
                  className="sm:col-span-1 text-slate-400 hover:text-rose-500 p-1 flex justify-center"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-slate-400 italic">
            No upcoming events specified. Agent will evaluate Stage 3 as reactive-only.
          </p>
        )}
      </div>

      {/* Submit Trigger */}
      <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-[11px] text-slate-500 font-medium">
          Executes Stage 1 through Stage 7 with full logical chain-of-thought
        </div>
        <button
          id="run-evaluation-btn"
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs tracking-wider uppercase shadow-sm flex items-center justify-center space-x-2 transition-all transform active:scale-95 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>{isLoading ? 'Running 7-Stage Evaluation...' : 'Run Signal-to-Shelf Agent'}</span>
        </button>
      </div>

    </form>
  );
};
