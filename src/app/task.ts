export interface TaskItem {
  id: number;
  subject: string;
  title: string;
  deadline: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  imageUri?: string;
}
