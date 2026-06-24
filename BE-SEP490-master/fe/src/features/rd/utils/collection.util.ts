import { type SelectOption } from "@/components/composite/select-field";
import {
  type CollectionPlan,
  type CollectionTableDomain,
} from "@/entities/collection";
import { type DraftCollection } from "@/entities/draft";

export type CollectionSelectOption = SelectOption<string>;
export type PlanSelectOption = SelectOption<string>;

function mapCollectionToOption(
  collection: CollectionTableDomain,
): CollectionSelectOption {
  return {
    value: collection.id,
    label: collection.name,
  };
}

export function buildCollectionSelectOptions(
  collections: CollectionTableDomain[],
): CollectionSelectOption[] {
  return collections.map(mapCollectionToOption);
}

export function buildDraftCollectionSelectOptions(
  collections: (CollectionTableDomain | DraftCollection)[],
  _currentCollectionId?: string,
): CollectionSelectOption[] {
  return collections.map((collection) => ({
    value: collection.id,
    label: collection.name,
  }));
}

function mapPlanToOption(plan: CollectionPlan): PlanSelectOption {
  return {
    value: plan.planId,
    label: plan.planName,
  };
}

export function buildPlanSelectOptions(
  plans: CollectionPlan[],
): PlanSelectOption[] {
  return plans.map(mapPlanToOption);
}
