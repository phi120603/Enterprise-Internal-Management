import { useMemo, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import clsx from "clsx";
import { useSearchParams } from "react-router-dom";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { DataState } from "@/components/states/DataState";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { ROUTES } from "@/data/config/routing/routes";
import { LOCALE_KEYS } from "@/locales";
import { getPagination } from "@/utils";
import { translateKey } from "@/lib";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { SORT_DIRECTION } from "@/types";
import { useBreakpoint } from "@/hooks/ui/breakpoint/useBreakpoint";
import { sessionStorage } from "@/utils/local-storage";
import { useNotificationAllList } from "@/features/account/hooks/notification";
import { useMarkAsReadMutation } from "@/features/account/hooks/mutation";
import {
  type NotificationFilters,
  type NotificationSortField,
  NOTIFICATION_SORT_CONFIG,
  DEFAULT_NOTIFICATION_SORTS,
} from "@/features/account/entities/notification";
import { NotificationCard } from "@/features/account/components";
import { type NotificationTableUi } from "@/features/account/entities/notification";
import styles from "./NotificationListPage.module.css";

const CK = LOCALE_KEYS.common;
const RK = LOCALE_KEYS.routes;
const NOTIFICATION_REFERRER_KEY = "notificationReferrer";
const NOTIFICATION_REFERRER_MAX_AGE_MS = 30_000;

type NotificationReferrer = {
  path: string;
  createdAt: number;
};

function getNotificationBackHref() {
  const referrer = sessionStorage.get<NotificationReferrer>(
    NOTIFICATION_REFERRER_KEY,
  );

  if (!referrer) {
    return ROUTES.home.path;
  }

  const isExpired =
    Date.now() - referrer.createdAt > NOTIFICATION_REFERRER_MAX_AGE_MS;
  const normalizedPath = referrer.path.split("?")[0].split("#")[0];

  if (isExpired || normalizedPath === ROUTES.notifications.path) {
    sessionStorage.remove(NOTIFICATION_REFERRER_KEY);
    return ROUTES.home.path;
  }

  return referrer.path;
}

export function NotificationListPage() {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const backHref = useRef<string>(getNotificationBackHref()).current;
  const belowXs = useBreakpoint("xs");

  const initialIsRead = searchParams.has("isRead")
    ? searchParams.get("isRead") === "true"
    : undefined;
  const focusId =
    typeof window !== "undefined" ? window.location.hash.slice(1) : "";

  const highlightRef = useRef<HTMLDivElement | null>(null);
  const hasScrolled = useRef(false);

  const { notifications, loading, error } = useNotificationAllList();
  const {
    mutate: markAsRead,
    isPending,
    variables: pendingId,
  } = useMarkAsReadMutation();

  const {
    filters,
    sorts,
    page,
    pageSize,
    updateFilters,
    updateSorts,
    setPagination,
  } = useTableQuery<NotificationFilters, NotificationSortField>({
    initialFilters:
      initialIsRead !== undefined ? { isRead: initialIsRead } : {},
    initialSorts: DEFAULT_NOTIFICATION_SORTS,
  });

  const displayed = useMemo((): NotificationTableUi[] => {
    let result = [...notifications];

    if (filters.isRead === true) {
      result = result.filter((n) => n.isRead);
    } else if (filters.isRead === false) {
      result = result.filter((n) => !n.isRead);
    }

    const sort = sorts[0];
    if (sort?.field === "createdAt") {
      result = result.sort((a, b) => {
        const diff =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        return sort.direction === SORT_DIRECTION.ascending ? diff : -diff;
      });
    }

    return result;
  }, [notifications, filters, sorts]);

  const { startIndex, endIndex, totalPages } = getPagination(
    page,
    pageSize,
    displayed.length,
  );
  const paginated = displayed.slice(startIndex, endIndex);

  useEffect(() => {
    void queryClient.refetchQueries({
      queryKey: QUERY_KEYS.account.notifications,
      type: "active",
    });
  }, [queryClient]);

  useEffect(() => {
    if (!focusId || hasScrolled.current || !highlightRef.current) return;
    hasScrolled.current = true;
    const el = highlightRef.current;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add(styles.highlight);
    const timer = setTimeout(() => {
      el.classList.remove(styles.highlight);
    }, 2000);
    return () => clearTimeout(timer);
  }, [focusId, displayed]);

  return (
    <div className={styles.page}>
      <PageTitle
        title={translateKey(RK.notifications)}
        backHref={backHref}
        backText={translateKey(CK.backAction)}
      />

      <div className={styles.toolbar}>
        <div className={styles.filterTabs}>
          <Button
            variant={BUTTON_VARIANTS.ghost}
            radius={BUTTON_RADIUS.md}
            shadow={false}
            className={clsx(
              styles.tab,
              filters.isRead === undefined && styles.tabActive,
            )}
            onClick={() => updateFilters({})}
          >
            {translateKey(CK.all)}
          </Button>

          <Button
            variant={BUTTON_VARIANTS.ghost}
            radius={BUTTON_RADIUS.md}
            shadow={false}
            className={clsx(
              styles.tab,
              filters.isRead === false && styles.tabActive,
            )}
            onClick={() => updateFilters({ isRead: false })}
          >
            {translateKey(CK.unread)}
          </Button>

          <Button
            variant={BUTTON_VARIANTS.ghost}
            radius={BUTTON_RADIUS.md}
            shadow={false}
            className={clsx(
              styles.tab,
              filters.isRead === true && styles.tabActive,
            )}
            onClick={() => updateFilters({ isRead: true })}
          >
            {translateKey(CK.read)}
          </Button>
        </div>

        <SortDropdown<NotificationSortField>
          config={NOTIFICATION_SORT_CONFIG}
          sorts={sorts}
          onApply={updateSorts}
        >
          <SortDropdown.Trigger
            iconOnly={belowXs}
            className={styles.sortTrigger}
          />
          <SortDropdown.Content align="end" />
        </SortDropdown>
      </div>

      <DataState loading={loading} error={error != null}>
        {displayed.length === 0 ? (
          <div className={styles.empty}>
            <span>{translateKey(CK.noNotifications)}</span>
          </div>
        ) : (
          <>
            <div className={styles.list}>
              {paginated.map((n) => (
                <div
                  key={n.id}
                  id={n.id}
                  ref={n.id === focusId ? highlightRef : null}
                >
                  <NotificationCard
                    notification={n}
                    onMarkAsRead={(id) => markAsRead(id)}
                    loading={isPending && pendingId === n.id}
                  />
                </div>
              ))}
            </div>

            <div className={styles.paginationRow}>
              <PaginationInfo
                page={page}
                pageSize={pageSize}
                totalItems={displayed.length}
              />
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={(p) => setPagination(p)}
              />
            </div>
          </>
        )}
      </DataState>
    </div>
  );
}
