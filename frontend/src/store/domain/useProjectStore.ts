import { StateCreator } from 'zustand';
import { Store } from '../index';
import { ProjectType } from '@/features/projects/types/project';
import { USER_ROLE, USER_STATUS } from '@/features/auth/types/user';
import { ORDER_STATUS } from '@/features/orders/types/order';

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
