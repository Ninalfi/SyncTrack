export type ProjectStatus = "On Track" | "Review" | "Attention" | "Completed";
export type ProjectPriority = "Low" | "Medium" | "High";

export type Project = {
  id: string;
  title: string;
  subject: string;
  category: string;
  dueDate: string;
  progress: number;
  priority: ProjectPriority;
  description: string;
  professor: string;
  students: number;
  submittedUpdates: number;
  totalMilestones: number;
  completedMilestones: number;
  tasks: {
    id: string;
    title: string;
    completed: boolean;
  }[];
};

export const projects: Project[] = [
  {
    id: "1",
    title: "Solar System Diorama",
    subject: "Science",
    category: "Model Design",
    dueDate: "2024-05-15",
    progress: 75,
    priority: "Medium",
    description:
      "Students will design and build a 3D solar system model showing planet order, orbit structure, labels, and key scientific facts.",
    professor: "Dr. Smith",
    students: 12,
    submittedUpdates: 8,
    totalMilestones: 4,
    completedMilestones: 3,
    tasks: [
      { id: "1-1", title: "Research planets and orbit order", completed: true },
      { id: "1-2", title: "Create 3D model structure", completed: true },
      { id: "1-3", title: "Add planet labels and facts", completed: true },
      { id: "1-4", title: "Prepare final presentation", completed: false },
    ],
  },
  {
    id: "2",
    title: "Historical Timeline App",
    subject: "History",
    category: "App Development",
    dueDate: "2024-06-01",
    progress: 60,
    priority: "High",
    description:
      "Students will create an interactive timeline app presenting important historical events with dates, descriptions, and visual references.",
    professor: "Ms. Johnson",
    students: 8,
    submittedUpdates: 5,
    totalMilestones: 4,
    completedMilestones: 2,
    tasks: [
      { id: "2-1", title: "Collect key historical events", completed: true },
      { id: "2-2", title: "Design timeline layout", completed: true },
      { id: "2-3", title: "Add descriptions and images", completed: false },
      { id: "2-4", title: "Submit final app prototype", completed: false },
    ],
  },
  {
    id: "3",
    title: "Weather Tracking App",
    subject: "ICT",
    category: "Mobile Application",
    dueDate: "2024-06-20",
    progress: 40,
    priority: "High",
    description:
      "Students will build a mobile app to record weather data including temperature, humidity, conditions, and weekly visual charts.",
    professor: "Mr. Ahmed",
    students: 10,
    submittedUpdates: 3,
    totalMilestones: 4,
    completedMilestones: 1,
    tasks: [
      { id: "3-1", title: "Design mobile app interface", completed: true },
      { id: "3-2", title: "Create weather data form", completed: false },
      { id: "3-3", title: "Add progress chart", completed: false },
      { id: "3-4", title: "Test app and submit report", completed: false },
    ],
  },
  {
    id: "4",
    title: "Recycling Awareness Campaign",
    subject: "Environment",
    category: "Awareness Campaign",
    dueDate: "2024-07-05",
    progress: 90,
    priority: "Low",
    description:
      "Students will plan and present a recycling awareness campaign to promote environmental responsibility in school and community spaces.",
    professor: "Dr. Green",
    students: 15,
    submittedUpdates: 14,
    totalMilestones: 4,
    completedMilestones: 4,
    tasks: [
      { id: "4-1", title: "Create campaign posters", completed: true },
      { id: "4-2", title: "Prepare campaign speech", completed: true },
      { id: "4-3", title: "Collect audience feedback", completed: true },
      { id: "4-4", title: "Deliver final presentation", completed: true },
    ],
  },
];

export function getProjectStatus(progress: number): ProjectStatus {
  if (progress >= 90) return "Completed";
  if (progress >= 75) return "On Track";
  if (progress >= 50) return "Review";
  return "Attention";
}

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}