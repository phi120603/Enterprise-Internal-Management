import { useTaskDetailModal } from "@/hooks/ui";
import { type TableProps } from "@/types";
import { type TaskUi } from "../../../../entities/task";
import { TaskDetailAccordion } from "./task-detail-accordion";
import { TaskDetailModal } from "./task-detail-modal";
import styles from "./TaskCardList.module.css";

type TaskCardListProps = TableProps<TaskUi> & {
  phaseId: string;
  phaseName?: string;
  phaseStartDate?: string;
  phaseDueDate?: string;
  canViewTaskDetail?: boolean;
  canUpdateTask?: boolean;
  canUpdateProductivity?: boolean;
  onTaskUpdated?: (taskId: string) => void;
};

export function TaskCardList({
  data,
  phaseId,
  phaseName,
  phaseStartDate,
  phaseDueDate,
  canViewTaskDetail = true,
  canUpdateTask = true,
  canUpdateProductivity = true,
  onTaskUpdated,
}: TaskCardListProps) {
  const useModal = useTaskDetailModal();

  if (useModal) {
    return (
      <div className={styles.taskList}>
        <TaskDetailModal
          data={data}
          phaseId={phaseId}
          phaseName={phaseName}
          phaseStartDate={phaseStartDate}
          phaseDueDate={phaseDueDate}
          canViewTaskDetail={canViewTaskDetail}
          canUpdateTask={canUpdateTask}
          canUpdateProductivity={canUpdateProductivity}
          onTaskUpdated={onTaskUpdated}
        />
      </div>
    );
  }

  return (
    <div className={styles.taskList}>
      {data.map((item, index) => (
        <TaskDetailAccordion
          key={item.id}
          item={item}
          index={index}
          phaseId={phaseId}
          phaseName={phaseName}
          phaseStartDate={phaseStartDate}
          phaseDueDate={phaseDueDate}
          canViewTaskDetail={canViewTaskDetail}
          canUpdateTask={canUpdateTask}
          canUpdateProductivity={canUpdateProductivity}
          onTaskUpdated={onTaskUpdated}
        />
      ))}
    </div>
  );
}
