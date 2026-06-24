import { type PropsWithChildren, type ReactElement } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import {
  MemoryRouter,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SORT_DIRECTION } from "@/types";
import { isValidDateRange } from "@/utils";
import { useTableQuerySearchParams } from "./useTableQuerySearchParams";

type TestFilters = {
  name?: string;
};

type SearchController = {
  getSearch: () => string;
  updateSearch: (nextSearch: string) => void;
};

function createHookWrapper(initialEntry = "/"): {
  wrapper: ({ children }: PropsWithChildren) => ReactElement;
  controller: SearchController;
} {
  let latestSearch = "";
  let setSearchParamsRef:
    | ((nextSearchParams: URLSearchParams) => void)
    | undefined;

  function SearchParamsBridge() {
    const location = useLocation();
    const [, setSearchParams] = useSearchParams();

    latestSearch = location.search;
    setSearchParamsRef = (nextSearchParams: URLSearchParams) => {
      setSearchParams(nextSearchParams);
    };

    return null;
  }

  function Wrapper({ children }: PropsWithChildren) {
    return (
      <MemoryRouter initialEntries={[initialEntry]}>
        <SearchParamsBridge />
        {children}
      </MemoryRouter>
    );
  }

  return {
    wrapper: Wrapper,
    controller: {
      getSearch: () => latestSearch,
      updateSearch: (nextSearch: string) => {
        const nextSearchParams = new URLSearchParams(nextSearch);

        act(() => {
          setSearchParamsRef?.(nextSearchParams);
        });
      },
    },
  };
}

function expectSearchParams(
  search: string,
  expected: Record<string, string | null>,
) {
  const params = new URLSearchParams(search);

  for (const [key, value] of Object.entries(expected)) {
    expect(params.get(key)).toBe(value);
  }
}

function expectRepeatedSearchParams(
  search: string,
  expected: Record<string, string[]>,
) {
  const params = new URLSearchParams(search);

  for (const [key, values] of Object.entries(expected)) {
    expect(params.getAll(key)).toEqual(values);
  }
}

describe("useTableQuerySearchParams", () => {
  it("syncs pagination, filters, and sorts from table state into the URL", async () => {
    const { wrapper, controller } = createHookWrapper();

    const { result } = renderHook(
      () =>
        useTableQuerySearchParams<TestFilters, "name">({
          initialFilters: {},
          syncPaginationWithSearchParams: true,
          syncFiltersWithSearchParams: true,
          syncSortsWithSearchParams: true,
        }),
      { wrapper },
    );

    await waitFor(() => {
      expectSearchParams(controller.getSearch(), {
        page: "1",
        pageSize: "10",
        "filter.name": null,
        sortField: null,
        sortDirection: null,
      });
    });

    act(() => {
      result.current.setPagination(3, 25);
      result.current.updateFilters({ name: "Alpha" });
      result.current.updateSorts([
        { field: "name", direction: SORT_DIRECTION.descending },
      ]);
    });

    await waitFor(() => {
      expectSearchParams(controller.getSearch(), {
        page: "1",
        pageSize: "25",
        "filter.name": "Alpha",
        sortField: "name",
        sortDirection: SORT_DIRECTION.descending,
      });
    });
  });

  it("hydrates the initial table state from search params", async () => {
    const { wrapper } = createHookWrapper(
      "/?page=4&pageSize=30&filter.name=Seeded&sortField=name&sortDirection=asc",
    );

    const { result } = renderHook(
      () =>
        useTableQuerySearchParams<TestFilters, "name">({
          initialFilters: {},
          syncPaginationWithSearchParams: true,
          syncFiltersWithSearchParams: true,
          syncSortsWithSearchParams: true,
        }),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.page).toBe(4);
      expect(result.current.pageSize).toBe(30);
      expect(result.current.filters).toEqual({ name: "Seeded" });
      expect(result.current.sorts).toEqual([
        { field: "name", direction: SORT_DIRECTION.ascending },
      ]);
    });
  });

  it("syncs URL changes back into table state after mount", async () => {
    const { wrapper, controller } = createHookWrapper("/?page=1&pageSize=10");

    const { result } = renderHook(
      () =>
        useTableQuerySearchParams<TestFilters, "name">({
          initialFilters: {},
          syncPaginationWithSearchParams: true,
          syncFiltersWithSearchParams: true,
          syncSortsWithSearchParams: true,
        }),
      { wrapper },
    );

    controller.updateSearch(
      "page=5&pageSize=15&filter.name=Beta&sortField=name&sortDirection=asc",
    );

    await waitFor(() => {
      expect(result.current.page).toBe(5);
      expect(result.current.pageSize).toBe(15);
      expect(result.current.filters).toEqual({ name: "Beta" });
      expect(result.current.sorts).toEqual([
        { field: "name", direction: SORT_DIRECTION.ascending },
      ]);
    });

    await waitFor(() => {
      expectSearchParams(controller.getSearch(), {
        page: "5",
        pageSize: "15",
        "filter.name": "Beta",
        sortField: "name",
        sortDirection: SORT_DIRECTION.ascending,
      });
    });
  });

  it("syncs multiple sorts as repeated params into the URL", async () => {
    const { wrapper, controller } = createHookWrapper();

    const { result } = renderHook(
      () =>
        useTableQuerySearchParams<TestFilters, "name" | "date">({
          initialFilters: {},
          syncSortsWithSearchParams: true,
        }),
      { wrapper },
    );

    act(() => {
      result.current.updateSorts([
        { field: "name", direction: SORT_DIRECTION.descending },
        { field: "date", direction: SORT_DIRECTION.ascending },
      ]);
    });

    await waitFor(() => {
      expectRepeatedSearchParams(controller.getSearch(), {
        sortField: ["name", "date"],
        sortDirection: [SORT_DIRECTION.descending, SORT_DIRECTION.ascending],
      });
    });
  });

  it("hydrates multiple sorts from repeated URL params", async () => {
    const { wrapper } = createHookWrapper(
      "/?sortField=name&sortDirection=desc&sortField=date&sortDirection=asc",
    );

    const { result } = renderHook(
      () =>
        useTableQuerySearchParams<TestFilters, "name" | "date">({
          initialFilters: {},
          syncSortsWithSearchParams: true,
        }),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.sorts).toEqual([
        { field: "name", direction: SORT_DIRECTION.descending },
        { field: "date", direction: SORT_DIRECTION.ascending },
      ]);
    });
  });

  it("handles malformed JSON in filter params gracefully", async () => {
    const { wrapper } = createHookWrapper(
      "/?filter.range={broken&filter.metadata=[incomplete",
    );

    const { result } = renderHook(
      () =>
        useTableQuerySearchParams<
          TestFilters & { range?: unknown; metadata?: unknown }
        >({
          initialFilters: {},
          syncFiltersWithSearchParams: true,
        }),
      { wrapper },
    );

    await waitFor(() => {
      // Malformed JSON should be treated as literal strings, not crash
      expect(result.current.filters.range).toBe("{broken");
      expect(result.current.filters.metadata).toBe("[incomplete");
    });
  });

  describe("isValidDateRange", () => {
    it("accepts valid DateRange objects", () => {
      const from = new Date("2026-01-01");
      const to = new Date("2026-12-31");
      const validRange = { from, to };

      expect(isValidDateRange(validRange)).toBe(true);
    });

    it("rejects Invalid Date objects", () => {
      const invalidDate = new Date("not-a-date");
      const invalidRange = { from: invalidDate, to: new Date() };

      expect(isValidDateRange(invalidRange)).toBe(false);
    });

    it("rejects non-object values", () => {
      expect(isValidDateRange(null)).toBe(false);
      expect(isValidDateRange(undefined)).toBe(false);
      expect(isValidDateRange("2026-01-01")).toBe(false);
      expect(isValidDateRange(123)).toBe(false);
      expect(isValidDateRange([])).toBe(false);
    });

    it("rejects objects with missing or wrong-typed fields", () => {
      expect(isValidDateRange({ from: new Date() })).toBe(false);
      expect(isValidDateRange({ to: new Date() })).toBe(false);
      expect(isValidDateRange({ from: "2026-01-01", to: "2026-12-31" })).toBe(
        false,
      );
      expect(
        isValidDateRange({ from: new Date(), to: null }),
      ).toBe(false);
    });

    it("rejects objects with NaN timestamp (Invalid Date)", () => {
      const undefDate = new Date(NaN);
      expect(isValidDateRange({ from: undefDate, to: new Date() })).toBe(false);
    });
  });
});