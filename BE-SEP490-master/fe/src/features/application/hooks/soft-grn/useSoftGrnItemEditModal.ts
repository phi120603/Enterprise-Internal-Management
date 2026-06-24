import {
  useState,
  useMemo,
  useCallback,
  useEffect,
  type ChangeEvent,
} from "react";
import {
  type SoftGrnCreateContextWarehouseDomain,
  type SoftGrnItemFormData,
  DEFAULT_SOFT_GRN_ITEM,
} from "../../entities/soft-grn";
import {
  type ItemTableDomain,
  type ItemCategory,
  isItemMaterialCategory,
  isItemTestCategory,
} from "@/entities/item";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";
import { type FieldErrors, type FieldTouched } from "@/types";
import { validateFields, validationMessage } from "@/utils";
import { softGrnItemValidators } from "../../utils";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { LOCALE_KEYS } from "@/locales";

type PendingConfirmAction = (() => void) | null;

type UseSoftGrnItemEditModalParams = {
  initialData: SoftGrnItemFormData;
  index: number;
  itemCategory: ItemCategory;
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  selectedExistingItemIds: string[];
  onSave: (data: SoftGrnItemFormData) => void;
  onClose: () => void;
};

export function useSoftGrnItemEditModal({
  initialData,
  itemCategory,
  sketchFabrics,
  materials,
  products,
  materialWarehouses,
  productWarehouses,
  selectedExistingItemIds,
  onSave,
  onClose,
}: UseSoftGrnItemEditModalParams) {
  const GRN = LOCALE_KEYS.application.softGrn;
  const [localData, setLocalData] = useState<SoftGrnItemFormData>(initialData);
  const [hasUserModified, setHasUserModified] = useState(false);
  const [errors, setErrors] = useState<FieldErrors<SoftGrnItemFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<SoftGrnItemFormData>>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingConfirmAction, setPendingConfirmAction] =
    useState<PendingConfirmAction>(null);

  const items = isItemMaterialCategory(itemCategory) ? materials : products;
  const warehouses = isItemMaterialCategory(itemCategory)
    ? materialWarehouses
    : productWarehouses;
  const itemsLoading = false;
  const warehousesLoading = false;

  const itemOptions = useMemo<SelectOption<string>[]>(() => {
    const currentItemId =
      typeof localData.itemId === "string" ? localData.itemId : null;

    return items
      .filter(
        (it) =>
          it.id === currentItemId || !selectedExistingItemIds.includes(it.id),
      )
      .map((it) => ({ value: it.id, label: `${it.code} — ${it.name}` }));
  }, [items, localData.itemId, selectedExistingItemIds]);

  const warehouseOptions = useMemo<SelectOption<string>[]>(
    () => warehouses.map((w) => ({ value: w.id, label: w.name })),
    [warehouses],
  );

  const fabricOptions = useMemo<SelectOption<string>[]>(
    () => sketchFabrics.map((f) => ({ value: f.id, label: f.name })),
    [sketchFabrics],
  );

  const isCreateMode = localData.itemId === null;
  const isExistingMode = typeof localData.itemId === "string";

  const selectedItem = isExistingMode
    ? (itemOptions.find((o) => o.value === localData.itemId) ?? null)
    : null;

  const selectedWarehouse =
    warehouseOptions.find((o) => o.value === localData.warehouseId) ?? null;

  const selectedFabric =
    fabricOptions.find((o) => o.value === localData.fabricCategorySketchId) ??
    null;

  useEffect(() => {
    setLocalData(initialData);
    setErrors({});
    setTouched({});
    setHasUserModified(false);
  }, [initialData]);

  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  const hasMeaningfulItemData = useCallback((item: SoftGrnItemFormData) => {
    if (typeof item.itemId === "string") {
      return true;
    }

    return Boolean(
      item.code ||
      item.name ||
      item.skuCode ||
      item.warehouseId ||
      item.fabricCategorySketchId ||
      item.sketchId ||
      item.importedQuantity > 0 ||
      item.unitPrice > 0,
    );
  }, []);

  const runOrConfirm = useCallback(
    (action: () => void, shouldConfirm: boolean) => {
      if (!shouldConfirm) {
        action();
        return;
      }

      setPendingConfirmAction(() => action);
      setShowConfirm(true);
    },
    [],
  );

  const handleItemSelect = useCallback(
    (item: ItemTableDomain | null) => {
      setHasUserModified(true);
      if (item) {
        setLocalData((prev) => ({
          ...prev,
          itemId: item.id,
          code: item.code,
          name: item.name,
          skuCode: item.skuCode,
          warehouseId: item.warehouseId,
          importedQuantity: 0,
          unitPrice: 0,
        }));
      } else {
        setLocalData({ ...DEFAULT_SOFT_GRN_ITEM, itemCategory });
      }
    },
    [itemCategory],
  );

  const handleItemSelectChange = useCallback(
    (option: SelectOption<string> | null) => {
      const found = option
        ? (items.find((it) => it.id === option.value) ?? null)
        : null;

      if (found?.id === localData.itemId) {
        return;
      }

      runOrConfirm(
        () => handleItemSelect(found),
        hasUserModified && hasMeaningfulItemData(localData),
      );
    },
    [
      hasUserModified,
      items,
      handleItemSelect,
      hasMeaningfulItemData,
      localData,
      runOrConfirm,
    ],
  );

  const handleFabricChange = useCallback(
    (option: SelectOption<string> | null) => {
      setHasUserModified(true);
      setLocalData((prev) => ({
        ...prev,
        fabricCategorySketchId: option?.value,
      }));
    },
    [],
  );

  const handleWarehouseChange = useCallback(
    (option: SelectOption<string> | null) => {
      setHasUserModified(true);
      setLocalData((prev) => ({ ...prev, warehouseId: option?.value ?? "" }));
    },
    [],
  );

  const handleFieldChange = useCallback(
    (field: keyof SoftGrnItemFormData) =>
      (
        e: ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => {
        const value = e.target.value;
        setHasUserModified(true);
        setLocalData((prev) => ({
          ...prev,
          [field]:
            field === "importedQuantity" || field === "unitPrice"
              ? Number(value)
              : value,
        }));
      },
    [],
  );

  const validateItemByMode = useCallback(
    (item: SoftGrnItemFormData): FieldErrors<SoftGrnItemFormData> => {
      const nextErrors: FieldErrors<SoftGrnItemFormData> = {};
      const createMode = item.itemId === null;

      if (createMode) {
        Object.assign(nextErrors, validateFields(item, softGrnItemValidators));
      } else {
        if (!item.itemId?.trim()) {
          nextErrors.itemId = validationMessage.required(GRN.labels.items);
        }

        const importedQuantityError = softGrnItemValidators.importedQuantity?.(
          item.importedQuantity,
        );
        if (importedQuantityError) {
          nextErrors.importedQuantity = importedQuantityError;
        }

        const unitPriceError = softGrnItemValidators.unitPrice?.(
          item.unitPrice,
        );
        if (unitPriceError) {
          nextErrors.unitPrice = unitPriceError;
        }
      }

      if (
        isItemMaterialCategory(item.itemCategory) &&
        !item.fabricCategorySketchId
      ) {
        nextErrors.fabricCategorySketchId = validationMessage.required(
          GRN.labels.fabricCategorySketch,
        );
      }

      if (isItemTestCategory(item.itemCategory) && !createMode) {
        delete nextErrors.warehouseId;
      }

      return nextErrors;
    },
    [GRN.labels.fabricCategorySketch, GRN.labels.items],
  );

  const handleBlur = useCallback(
    (field: keyof SoftGrnItemFormData) => () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setLocalData((current) => {
        const nextErrors = validateItemByMode(current);
        setErrors(nextErrors);
        return current;
      });
    },
    [validateItemByMode],
  );

  const handleEnterCreateMode = useCallback(() => {
    runOrConfirm(
      () => {
        setHasUserModified(true);
        setLocalData((prev) => ({
          ...DEFAULT_SOFT_GRN_ITEM,
          itemId: null,
          itemCategory: prev.itemCategory,
          fabricCategorySketchId: prev.fabricCategorySketchId,
          importedQuantity: prev.importedQuantity,
          unitPrice: prev.unitPrice,
        }));
      },
      hasUserModified && hasMeaningfulItemData(localData),
    );
  }, [hasMeaningfulItemData, hasUserModified, localData, runOrConfirm]);

  const handleCancelCreate = useCallback(() => {
    runOrConfirm(
      () => {
        setHasUserModified(true);
        setLocalData((prev) => ({
          ...DEFAULT_SOFT_GRN_ITEM,
          itemCategory: prev.itemCategory,
          fabricCategorySketchId: prev.fabricCategorySketchId,
          importedQuantity: prev.importedQuantity,
          unitPrice: prev.unitPrice,
        }));
      },
      hasUserModified && hasMeaningfulItemData(localData),
    );
  }, [hasMeaningfulItemData, hasUserModified, localData, runOrConfirm]);

  const handleSave = useCallback(() => {
    const allTouched: FieldTouched<SoftGrnItemFormData> = {};
    (Object.keys(localData) as (keyof SoftGrnItemFormData)[]).forEach((k) => {
      (allTouched as Record<string, boolean>)[k] = true;
    });
    setTouched(allTouched);
    const nextErrors = validateItemByMode(localData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onSave(localData);
      onClose();
    }
  }, [localData, validateItemByMode, onSave, onClose]);

  const handleRequestClose = useCallback(() => {
    if (hasUserModified && isDirty) {
      setPendingConfirmAction(() => onClose);
      setShowConfirm(true);
    } else {
      onClose();
    }
  }, [hasUserModified, isDirty, onClose]);

  const handleConfirm = useCallback(() => {
    setShowConfirm(false);
    const nextAction = pendingConfirmAction;
    setPendingConfirmAction(null);
    nextAction?.();
  }, [pendingConfirmAction]);

  const handleCancelConfirm = useCallback(() => {
    setShowConfirm(false);
    setPendingConfirmAction(null);
  }, []);

  return {
    localData,
    errors,
    touched,
    showConfirm,
    setShowConfirm,
    handleConfirm,
    handleCancelConfirm,
    isCreateMode,
    isExistingMode,
    itemOptions,
    warehouseOptions,
    fabricOptions,
    selectedItem,
    selectedWarehouse,
    selectedFabric,
    itemsLoading,
    warehousesLoading,
    handleItemSelectChange,
    handleFabricChange,
    handleWarehouseChange,
    handleFieldChange,
    handleBlur,
    handleEnterCreateMode,
    handleCancelCreate,
    handleSave,
    handleRequestClose,
  };
}
