'use client';

import React from 'react';
import { useProjects } from '../services/projects';

interface Project {
  id: string;
  name: string;
  address: string;
  startDate: string;
  endDate: string;
  totalCost: number;
  numberOfPDFs: number;
}

const ProjectAdminInfoCard = () => {
  const { data, isLoading, error } = useProjects();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading project data</div>;
  if (!data || data.length === 0)
    return <div>No project information available.</div>;

  return (
    <div className="bg-white/50 rounded-xl p-8 shadow-xs flex flex-col gap-6 w-full">
      {data.map((project: Project) => (
        <div key={project.id}>
          <h4 className="font-bold text-lg">{project.name}</h4>
          <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-y-2 text-gray-700 pt-4">
            <p className="font-semibold text-gray-900">Address:</p>
            <p className="wrap-break-word">{project.address}</p>

            <p className="font-semibold text-gray-900">Starting Date:</p>
            <p className="wrap-break-word">{project.startDate}</p>

            <p className="font-semibold text-gray-900">End Date:</p>
            <p className="wrap-break-word">{project.endDate}</p>

            <p className="font-semibold text-gray-900">Total Cost:</p>
            <p className="wrap-break-word">${project.totalCost}</p>

            <p className="font-semibold text-gray-900">Number of PDFs:</p>
            <p className="wrap-break-word">{project.numberOfPDFs}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectAdminInfoCard;
