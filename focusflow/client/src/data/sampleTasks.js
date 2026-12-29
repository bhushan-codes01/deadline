export function buildSampleTasks() {
  const now = new Date();
  const at = (offset, hour = 17) => {
    const date = new Date(now);
    date.setDate(date.getDate() + offset);
    date.setHours(hour, 0, 0, 0);
    return date.toISOString();
  };

  return [
    { id: "1", title: "Finish database assignment", category: "Studies", priority: "High", status: "In Progress", dueDate: at(0), estimatedMinutes: 90, progress: 60 },
    { id: "2", title: "Review lecture notes", category: "Studies", priority: "Medium", status: "Pending", dueDate: at(1), estimatedMinutes: 30, progress: 0 },
    { id: "3", title: "Prepare portfolio case study", category: "Career", priority: "High", status: "Pending", dueDate: at(3), estimatedMinutes: 120, progress: 0 },
    { id: "4", title: "Read chapter 8", category: "Studies", priority: "Low", status: "Pending", dueDate: at(5), estimatedMinutes: 45, progress: 0 },
    { id: "5", title: "Weekly project planning", category: "Work", priority: "Medium", status: "Completed", dueDate: at(-1), estimatedMinutes: 25, progress: 100 }
  ];
}
