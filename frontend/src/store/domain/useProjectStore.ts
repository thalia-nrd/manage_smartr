import { StateCreator } from 'zustand';
import { Store } from '../index';

// TODO: REPLACE DUMMY TYPE & FETCH FUNCTION
type ProjectType = any;
const fetchProjects = async () => {
  return [
    { id: '1', name: 'Project Alpha', clientName: 'Client A' },
    { id: '2', name: 'Project Beta', clientName: 'Client B' },
    { id: '3', name: 'Project Gamma', clientName: 'Client C' },
  ];
};

export interface ProjectState {
  projects: ProjectType[];
  selectedProject: ProjectType | null;
  fetchAll: () => Promise<void>;
  selectProject: (id: string) => void;
}

export const createProjectSlice: StateCreator<Store, [], [], ProjectState> = (
  set,
  get,
  api
) => ({
  projects: [],
  selectedProject: null,
  fetchAll: async () => {
    const res = await fetchProjects();
    set((state: Store) => ({
      ...state,
      project: {
        ...state.project,
        projects: res,
        selectedProject: res[0] ?? null,
      },
    }));
  },
  selectProject: (id) =>
    set((state: Store) => ({
      ...state,
      project: {
        ...state.project,
        selectedProject:
          state.project.projects.find((p: any) => p.id === id) ?? null,
      },
    })),
});
