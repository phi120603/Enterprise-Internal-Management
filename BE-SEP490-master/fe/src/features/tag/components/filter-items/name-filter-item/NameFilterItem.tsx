import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import { type FabricFilters } from "@/features/tag/entities/fabric";

export function NameFilterItem() {
  const filter = useStringFilter<FabricFilters>("name");

  return <SearchFilter {...filter} />;
}
