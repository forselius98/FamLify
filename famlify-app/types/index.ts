export type Task = {
    id: number;
    title: string;
    assignedTo: string;
    points: number;
    status: "pending" | "completed" | "approved";
}