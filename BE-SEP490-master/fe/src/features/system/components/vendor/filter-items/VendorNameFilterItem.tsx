import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import { type VendorFilters } from "@/entities/vendor";

export function VendorNameFilterItem() {
  const filter = useStringFilter<VendorFilters>("name");
  return <SearchFilter {...filter} />;
}
