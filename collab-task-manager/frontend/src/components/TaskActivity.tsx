import { useEffect, useState } from "react";
import api from "../api/axios";
import ActivityTimeline from "./ActivityTimeline";

export default function TaskActivity({ taskId }: { taskId: string }) {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await api.get(`/tasks/${taskId}/activities`);
        setActivities(res.data);
      } catch (err) {
        console.error("Failed to load activities", err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [taskId]);

  if (loading) return <p>Loading activity...</p>;

  return (
    <div style={{ marginTop: 16 }}>
      <h4>Activity</h4>
      <ActivityTimeline activities={activities} />
    </div>
  );
}
