export type DowntimeStatus = 'Open' | 'Monitoring' | 'By-pass' | 'Closed';

export type DowntimeIncident = {
  id: string;
  date: string;
  lineNumber: number;
  machineType: string;
  rootCause: string;
  status: DowntimeStatus;
  pictureBeforeUrl: string;
  pictureAfterUrl: string;
};

export type ProjectStatus = 'On going' | 'On evaluation' | 'Implement' | 'On hold' | 'Design Phase';

export type ProgressUpdate = {
  date: string;
  details: string;
};

export type ImprovementProject = {
  id: string;
  machineName: string;
  category: string;
  description: string;
  status: ProjectStatus;
  progress: ProgressUpdate[];
  picturesBefore: string[];
  picturesAfter: string[];
};
