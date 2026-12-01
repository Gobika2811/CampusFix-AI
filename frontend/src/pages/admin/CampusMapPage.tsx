import React, { useEffect, useState } from 'react';
import { CampusMap } from '../../components/map/CampusMap';
import { Report } from '../../types';
import api from '../../services/api';

export const CampusMapPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get('/admin/reports?limit=100');
        setReports(res.data.reports || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-white">Campus Infrastructure Spatial Map</h2>
        <p className="text-xs text-slate-400">
          Geographic visualization of ongoing and resolved maintenance issues across college blocks
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs text-slate-500">Loading campus layout pins...</div>
      ) : (
        <CampusMap reports={reports} />
      )}
    </div>
  );
};