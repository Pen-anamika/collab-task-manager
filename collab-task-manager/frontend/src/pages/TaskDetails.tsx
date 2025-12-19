import { useParams } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();
  return <h1>Task Details for {id}</h1>;
}
