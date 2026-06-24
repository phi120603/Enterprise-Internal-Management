import { Card } from "@/components/ui/card";
import { type DraftTableUi } from "@/entities/draft";
import { type PaginatedTableProps } from "@/types";
import { useListCardView } from "@/hooks/ui";
import { DraftTable } from "../draft-table";
import { DraftCardList } from "../draft-card-list";
import { type ReactNode } from "react";

type DraftDataViewProps = PaginatedTableProps<DraftTableUi> & {
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
  title?: ReactNode;
};

export function DraftDataView({
  data,
  total,
  page,
  pageSize,
  loading,
  onPageChange,
  onViewDetail,
  viewDetailDisabled,
  usePagination,
  title,
}: DraftDataViewProps) {
  const showCardView = useListCardView();

  return (
    <Card title={title}>
      {showCardView ? (
        <DraftCardList
          data={data}
          loading={loading}
          onViewDetail={onViewDetail}
          disableViewDetail={viewDetailDisabled}
        />
      ) : (
        <DraftTable
          data={data}
          total={total}
          page={page}
          pageSize={pageSize}
          loading={loading}
          onPageChange={onPageChange}
          onViewDetail={onViewDetail}
          disableViewDetail={viewDetailDisabled}
          usePagination={usePagination}
        />
      )}
    </Card>
  );
}
