import { ProjectForm } from "@/features/planning/components/project";
import { useCreateProjectMutation } from "@/features/planning/hooks/mutation/project";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { type ProjectFormData } from "@/features/planning/entities/project";
import styles from "./CreateProjectPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useState } from "react";
import { mapCreateProjectError } from "@/features/planning/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { useProjectCreateContext } from "@/features/planning/hooks/project";

const PROJECT = LOCALE_KEYS.planning.project;

export function CreateProjectPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  useProjectCreateContext();
  const createProjectMutation = useCreateProjectMutation();

  const handleSubmit = async (data: ProjectFormData) => {
    setApiError(undefined);

    try {
      const newProject = await createProjectMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.PROJECT_FORM);
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.planning.projectDetail.to(newProject.id),
      });
    } catch (err) {
      const message = mapCreateProjectError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(PROJECT.pages.create)}
          backText={MESSAGES.navigation.backToList.project}
          backHref={ROUTES.planning.projects.path}
        />
      </div>

      <ProjectForm
        mode={DATA_FORM_MODES.create}
        onSubmit={handleSubmit}
        pending={createProjectMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={setIsFormDirty}
      />
    </section>
  );
}
