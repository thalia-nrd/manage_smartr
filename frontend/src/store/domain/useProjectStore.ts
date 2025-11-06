import { StateCreator } from 'zustand';
import { Store } from '../index';

export interface ProjectState {
  selectedProjectId: string | null;
  selectProject: (id: string) => void;
  clearSelection: () => void;
}

export const createProjectSlice: StateCreator<Store, [], [], ProjectState> = (
  set
) => {
  return {
    selectedProjectId: null,
    selectProject: (id) =>
      set((state: Store) => ({
        ...state,
        project: {
          ...state.project,
          selectedProjectId: id,
        },
      })),
    clearSelection: () =>
      set((state: Store) => ({
        ...state,
        project: {
          ...state.project,
          selectedProjectId: null,
        },
      })),
  };
};
