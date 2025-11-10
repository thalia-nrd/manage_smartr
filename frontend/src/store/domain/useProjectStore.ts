import { StateCreator } from 'zustand';
import { Store } from '../index';
import { ProjectType } from '@/features/projects/types/project';

export interface ProjectState {
  selectedProject: ProjectType | null;
  selectProject: (project: ProjectType | null) => void;
  clearSelection: () => void;
}

export const createProjectSlice: StateCreator<Store, [], [], ProjectState> = (
  set,
) => {
  return {
    selectedProject: null,
    selectProject: (project: ProjectType | null) =>
      set((state: Store) => ({
        ...state,
        project: {
          ...state.project,
          selectedProject: project,
        },
      })),
    clearSelection: () =>
      set((state: Store) => ({
        ...state,
        project: {
          ...state.project,
          selectedProject: null,
        },
      })),
  };
};
