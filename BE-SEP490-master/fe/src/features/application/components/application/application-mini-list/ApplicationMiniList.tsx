import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_TONES } from "@/components/typography/text";
import {
  ApplicationTable,
  ApplicationCardList,
} from "@/features/application/components/application";
import { getApplicationDetailPath } from "@/features/application/utils";
import { translateKey } from "@/lib";
import { useListCardView } from "@/hooks/ui";
import {
  type ApplicationUi,
  type ApplicationType,
} from "@/features/application/entities/application";
import styles from "./ApplicationMiniList.module.css";

type ApplicationMiniListProps = {
  headingKey: string;
  emptyKey: string;
  applications: ApplicationUi[];
  loading: boolean;
};

export function ApplicationMiniList({
  headingKey,
  emptyKey,
  applications,
  loading,
}: ApplicationMiniListProps) {
  const navigate = useNavigate();
  const showCardView = useListCardView();

  const handleViewDetail = useCallback(
    (id: string, typeKey: ApplicationType) => {
      navigate(getApplicationDetailPath(typeKey, id), {
        state: { from: "home" },
      });
    },
    [navigate],
  );

  if (loading) return null;

  return (
    <div className={styles.wrapper}>
      <Heading level={4}>{translateKey(headingKey)}</Heading>

      {applications.length === 0 ? (
        <Text tone={TEXT_TONES.muted}>{translateKey(emptyKey)}</Text>
      ) : showCardView ? (
        <ApplicationCardList
          data={applications}
          loading={false}
          onViewDetail={handleViewDetail}
        />
      ) : (
        <ApplicationTable
          data={applications}
          total={applications.length}
          page={1}
          pageSize={applications.length}
          onPageChange={() => {}}
          loading={false}
          usePagination={false}
          navigationFrom="home"
          onViewDetail={handleViewDetail}
        />
      )}
    </div>
  );
}
