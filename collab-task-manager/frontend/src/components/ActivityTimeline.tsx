type Activity = {
    id: string;
    action: string;
    oldValue?: string;
    newValue?: string;
    createdAt: string;
  };
  
  export default function ActivityTimeline({
    activities,
  }: {
    activities: Activity[];
  }) {
    if (activities.length === 0) {
      return <p style={{ fontSize: 14 }}>No activity yet</p>;
    }
  
    return (
      <ul style={{ paddingLeft: 16 }}>
        {activities.map((a) => (
          <li key={a.id} style={{ marginBottom: 8 }}>
            <strong>{a.action}</strong>
            {a.oldValue && a.newValue && (
              <span>
                {" "}
                ({a.oldValue} → {a.newValue})
              </span>
            )}
            <div style={{ fontSize: 12, color: "#666" }}>
              {new Date(a.createdAt).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
    );
  }
  