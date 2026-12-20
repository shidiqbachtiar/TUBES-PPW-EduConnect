import PageHeading from "../components/PageHeading";
import RemoteStatus from "../components/RemoteStatus";
import TasksWorkspace from "../components/TasksWorkspace";
import { useData } from "../services/useData";

export default function ManageTasks() {
  const resource = useData("/tasks", "/classes");
  return (
    <>
      <PageHeading eyebrow="AKADEMIK" title="Manajemen Tugas"
        description="Tugas yang ditambahkan Admin dapat dilihat Guru dan Murid sesuai kelas." />
      <RemoteStatus resource={resource} />
      {resource.data && <TasksWorkspace resource={resource} />}
    </>
  );
}
