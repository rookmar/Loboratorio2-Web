export interface Order {
  id?: number;
  personId: number;
  number: number;
  createdBy: number;
  createdAt: string;
  updatedBy: number;
  updatedAt?: string | null;
}
