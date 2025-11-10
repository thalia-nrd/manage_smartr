'use client';

import React from 'react';
import { Spinner } from '@/components/ui/spinner';
import { useStore } from '@/store';
import { useProject } from '@/hook/useProjects';

const ProjectAdminInfoCard = () => {
  const selectedProject = useStore((state) => state.project.selectedProject);
  const { data, isLoading, isError } = useProject(selectedProject?.id || null);

  if (!selectedProject)
    return <div>Please select a project to view details.</div>;
  if (isLoading) return <div> <Spinner /></div>;
  if (isError) return <div>Error loading project data</div>;
  if (!data) return <div>No project information available.</div>;

  return (
    <div className="bg-white/50 rounded-xl p-8 shadow-xs flex flex-col gap-6 w-full">
      {data && (
        <div key={data.id}>
          <h4 className="font-bold text-lg">{data.name}</h4>
          <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-y-2 text-gray-700 pt-4">
            <p className="font-semibold text-gray-900">Address:</p>
            <p className="wrap-break-word">{data.siteAddress}</p>

            <p className="font-semibold text-gray-900">Starting Date:</p>
            <p className="wrap-break-word">{data.startDate}</p>

            <p className="font-semibold text-gray-900">End Date:</p>
            <p className="wrap-break-word">{data.endDate}</p>

            <p className="font-semibold text-gray-900">Total Cost:</p>
            <p className="wrap-break-word">${data.totalCost}</p>

            <p className="font-semibold text-gray-900">Number of PDFs:</p>
            <p className="wrap-break-word">{data.numberOfPdfs}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectAdminInfoCard;
