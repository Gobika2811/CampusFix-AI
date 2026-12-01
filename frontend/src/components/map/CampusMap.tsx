import React, { useState } from 'react';
import { Report } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { MapPin, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CampusMapProps {
  reports: Report[];
}

export const CampusMap: React.FC<CampusMapProps> = ({ reports }) => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const getPinColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-500 text-white shadow-red-500/50 animate-bounce-short';
      case 'High':
        return 'bg-orange-500 text-white shadow-orange-500/40';
      case 'Medium':
        return 'bg-yellow-400 text-slate-950 shadow-yellow-400/30';
      case 'Low':
        return 'bg-emerald-400 text-slate-950 shadow-emerald-400/30';
      default:
        return 'bg-slate-400 text-slate-950';
    }
  };

  // Schematic campus zones mapping coordinates
  const zones = [
    { name: 'Block A (Engineering)', top: '22%', left: '20%', w: '18%', h: '16%' },
    { name: 'Block B (Science)', top: '22%', left: '44%', w: '18%', h: '16%' },
    { name: 'Block C (Main Block)', top: '22%', left: '68%', w: '20%', h: '18%' },
    { name: 'Central Library', top: '50%', left: '18%', w: '20%', h: '18%' },
    { name: 'Central Cafeteria', top: '50%', left: '44%', w: '18%', h: '16%' },
    { name: 'Sports Complex', top: '50%', left: '68%', w: '22%', h: '20%' },
    { name: 'Admin Block', top: '76%', left: '26%', w: '22%', h: '16%' },
    { name: 'Tech Park Block', top: '76%', left: '56%', w: '24%', h: '16%' }
  ];

  return (
    <div className="relative w-full rounded-3xl bg-slate-950 border border-slate-800 p-6 overflow-hidden shadow-2xl">
      <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <span>Interactive Campus Infrastructure Grid Map</span>
          </h3>
          <p className="text-xs text-slate-400">Click any marker pin to inspect live problem details</p>
        </div>

        {/* Legend */}
        <div className="flex items-center space-x-3 text-xs bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Critical</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> High</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span> Medium</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Low</span>
        </div>
      </div>

      {/* Schematic Campus Canvas */}
      <div className="relative w-full aspect-[16/9] min-h-[420px] rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden">
        {/* Subtle schematic grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

        {/* Campus Buildings Schematic Boxes */}
        {zones.map((zone, idx) => (
          <div
            key={idx}
            style={{ top: zone.top, left: zone.left, width: zone.w, height: zone.h }}
            className="absolute rounded-xl border border-dashed border-slate-700/60 bg-slate-950/40 p-2 flex flex-col justify-between hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
          >
            <span className="text-[11px] font-bold text-slate-400 tracking-wide">{zone.name}</span>
          </div>
        ))}

        {/* Campus Walkways */}
        <div className="absolute top-[44%] left-[10%] right-[10%] h-3 bg-slate-800/40 rounded-full"></div>
        <div className="absolute top-[15%] bottom-[15%] left-[40%] w-3 bg-slate-800/40 rounded-full"></div>
        <div className="absolute top-[15%] bottom-[15%] left-[64%] w-3 bg-slate-800/40 rounded-full"></div>

        {/* Issue Marker Pins */}
        {reports.map((rep, idx) => {
          // Normalize lat/lng to container % coordinates
          const hash = rep._id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
          const topPercent = 20 + ((hash * 7) % 65);
          const leftPercent = 15 + ((hash * 13) % 70);

          return (
            <button
              key={rep._id || idx}
              onClick={() => setSelectedReport(rep)}
              style={{ top: `${topPercent}%`, left: `${leftPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg transition-transform hover:scale-125 focus:outline-none z-20 ${getPinColor(
                rep.priority
              )}`}
              title={`${rep.issueType} - ${rep.location.block}`}
            >
              <MapPin className="w-3.5 h-3.5" />
            </button>
          );
        })}

        {/* Selected Complaint Popover Card */}
        {selectedReport && (
          <div className="absolute bottom-4 right-4 max-w-xs w-full bg-slate-950/95 border border-slate-700 shadow-2xl rounded-2xl p-4 backdrop-blur-xl z-30 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-emerald-400">#{selectedReport.reportId}</span>
                <h4 className="text-sm font-bold text-white mt-0.5">{selectedReport.issueType}</h4>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 mt-2 line-clamp-2">{selectedReport.description}</p>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">{selectedReport.location.block}</span>
              <StatusBadge type="priority" value={selectedReport.priority} />
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
              <StatusBadge type="status" value={selectedReport.status} />
              <Link
                to={`/reports/${selectedReport._id}`}
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};