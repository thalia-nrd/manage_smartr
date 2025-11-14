import type { User as ClientBase, NoteMessage, Project } from '@backend/types';

export interface ClientType extends ClientBase {
    projects: Project[];
    salesProject: Project[];
    noteMessages: NoteMessage[];
}