import { useFeatureFlag } from "./flags/useFeatureFlag";
import { NewTimeline } from "./screens/NewTimeline";
import { OldTimeline } from "./screens/OldTimeline";
import { OldTasksScreen } from "./tasks/OldTasksScreen";
import { TasksScreen } from "./tasks/TasksScreen";

export function App() {
  const newTimeline = useFeatureFlag("nouvelle_timeline");
  const tasksV2 = useFeatureFlag("tasks_v2");

  return (
    <main style={{ fontFamily: "sans-serif", padding: 16 }}>
      {newTimeline ? <NewTimeline /> : <OldTimeline />}
      <hr />
      {tasksV2 ? <TasksScreen /> : <OldTasksScreen />}
    </main>
  );
}
