import { ProjectForm } from "@/features/planning/components/project";
import { useUpdateProjectMutation } from "@/features/planning/hooks/mutation/project";
import { useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  mapProjectDomainToForm,
  type ProjectFormData,
} from "@/features/planning/entities/project";
import styles from "./UpdateProjectPage.module.css";
import {
  useProjectDetail,
  useProjectUpdateContext,
} from "@/features/planning/hooks/project";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapProjectDetailError,
  mapUpdateProjectError,
} from "@/features/planning/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDirtyFormNavigation } from "@/hooks/ui";

const PROJECT = LOCALE_KEYS.planning.project;

export function UpdateProjectPage() {
  const { id } = useParams<{ id: string }>();

  useProjectUpdateContext({ id: id ?? "" });

  const projectDetailQuery = useProjectDetail({ id: id ?? "" });
  const response = projectDetailQuery.response;
  const project = response?.project ?? null;
  const loading = projectDetailQuery.loading;
  const error = projectDetailQuery.error;
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const errorMessage = error ? mapProjectDetailError(error) : undefined;

  const initialProjectFormValues = useMemo(
    () => (project ? mapProjectDomainToForm(project) : undefined),
    [project],
  );

  const updateProjectMutation = useUpdateProjectMutation();

  const handleSubmit = async (data: ProjectFormData) => {
    setApiError(undefined);

    try {
      await updateProjectMutation.mutateAsync({
        id: id!,
        data,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.planning.projectDetail.to(id!) });
    } catch (err) {
      const message = mapUpdateProjectError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.planning.projects.path}
        backText={MESSAGES.navigation.backToList.project}
        message={translateKey(PROJECT.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(PROJECT.pages.update)}
          backText={MESSAGES.navigation.backToDetail.project}
          backHref={ROUTES.planning.projectDetail.to(id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!project}
        emptyMessage={translateKey(PROJECT.errors.notFound)}
      >
        <ProjectForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialProjectFormValues!}
          onSubmit={handleSubmit}
          pending={updateProjectMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
        />
      </DataState>
    </section>
  );
}
