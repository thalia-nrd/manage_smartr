import { create } from 'zustand';
import { createProjectSlice, ProjectState } from './domain/useProjectStore';

export interface Store {
  project: ProjectState;
}

export const useStore = create<Store>()((...args) => ({
  project: createProjectSlice(...args),
}));
