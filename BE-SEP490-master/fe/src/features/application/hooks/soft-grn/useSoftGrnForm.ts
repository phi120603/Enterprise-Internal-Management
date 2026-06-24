import { useEffect, useMemo, useState } from "react";
import { useGlobalModal } from "@/app/providers";
import { MESSAGES } from "@/data/constants/messages";
import {
  DEFAULT_SOFT_GRN_FORM,
  DEFAULT_SOFT_GRN_ITEM,
  type SoftGrnFormData,
  type SoftGrnItemFormData,
  isSoftGrnItemFieldReadonly,
} from "../../entities/soft-grn";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { focusFirstError, validateFields, validationMessage } from "@/utils";
import {
  softGrnValidators,
  softGrnItemValidators,
  validateSoftGrnPair,
} from "../../utils";
import {
  type ItemTableDomain,
  type ItemCategory,
  isItemMaterialCategory,
  isItemTestCategory,
} from "@/entities/item";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type UseSoftGrnFormParams = UseDataFormParams<SoftGrnFormData>;

type SourceValidationOptions = {
  skipValidation?: boolean;
};

type RecordSelectOptions = {
  skipDiscardConfirm?: boolean;
};

type SoftGrnRecordSelect = {
  id: string;
  itemCategory?: ItemCategory;
};

function runSoftGrnValidation(
  formData: SoftGrnFormData,
): FieldErrors<SoftGrnFormData> {
  return {
    ...validateFields(formData, softGrnValidators),
    ...validateSoftGrnPair(formData),
  };
}

export function useSoftGrnForm({
  initialValues,
  onSubmit,
}: UseSoftGrnFormParams) {
  const { openConfirmModalAsync } = useGlobalModal();
  const [form, setForm] = useState<SoftGrnFormData>(
    initialValues ?? DEFAULT_SOFT_GRN_FORM,
  );
  const [hasUserModified, setHasUserModified] = useState(false);
  const [lockedItemCategory, setLockedItemCategory] =
    useState<ItemCategory>("material");

  const [errors, setErrors] = useState<FieldErrors<SoftGrnFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<SoftGrnFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [itemErrors, setItemErrors] = useState<
    FieldErrors<SoftGrnItemFormData>[]
  >([]);
  const [itemTouched, setItemTouched] = useState<
    FieldTouched<SoftGrnItemFormData>[]
  >([]);

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
      setHasUserModified(false);
    }
  }, [initialValues]);

  const isMeaningfulItemData = (item: SoftGrnItemFormData) => {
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
  };

  const isDirty = useMemo(() => {
    if (initialValues) {
      return JSON.stringify(form) !== JSON.stringify(initialValues);
    }

    return (
      hasUserModified &&
      Boolean(
        form.title || form.items.some((item) => isMeaningfulItemData(item)),
      )
    );
  }, [form, hasUserModified, initialValues]);

  const confirmDiscardChanges = async () =>
    openConfirmModalAsync({
      title: MESSAGES.navigation.leaveWarningTitle,
      message: MESSAGES.navigation.leaveWarningMessage,
      confirmLabel: MESSAGES.navigation.leaveAction,
      cancelLabel: MESSAGES.system.cancel,
    });

  const handleChange =
    (key: keyof Omit<SoftGrnFormData, "items">) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      setHasUserModified(true);
      setForm((prev) => ({ ...prev, [key]: value }));

      if (touched[key]) {
        const nextErrors = runSoftGrnValidation(form);
        setErrors(nextErrors);
      }
    };

  const setReplacementOrderId = (
    nextReplacementOrderId: string,
    options: SourceValidationOptions = {},
  ) => {
    setForm((prev) => {
      const nextForm = {
        ...prev,
        replacementOrderId: nextReplacementOrderId,
      };

      if (
        !options.skipValidation &&
        (touched.replacementOrderId || touched.recordId)
      ) {
        setErrors(runSoftGrnValidation(nextForm));
      } else {
        setErrors((prevErrors) => ({
          ...prevErrors,
          recordId: undefined,
          replacementOrderId: undefined,
        }));
      }

      return nextForm;
    });
  };

  const setRecordId = (
    nextRecordId: string,
    nextItemCategory?: ItemCategory,
    options: SourceValidationOptions = {},
  ) => {
    setForm((prev) => {
      const nextForm = { ...prev, recordId: nextRecordId };

      if (
        !options.skipValidation &&
        (touched.recordId || touched.replacementOrderId)
      ) {
        setErrors(runSoftGrnValidation(nextForm));
      } else {
        setErrors((prevErrors) => ({
          ...prevErrors,
          recordId: undefined,
          replacementOrderId: undefined,
        }));
      }

      return nextForm;
    });

    if (nextItemCategory) {
      setLockedItemCategory(nextItemCategory);
    }
  };

  const handleBlur = (key: keyof Omit<SoftGrnFormData, "items">) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const nextErrors = runSoftGrnValidation(form);
    setErrors(nextErrors);
  };

  /** Select a record and lock item category */
  const handleRecordSelect = async (
    record: SoftGrnRecordSelect | null,
    options: RecordSelectOptions = {},
  ) => {
    const nextRecordId = record?.id ?? "";
    if (nextRecordId === form.recordId) {
      return;
    }

    if (isDirty && !options.skipDiscardConfirm) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    const nextItemCategory: ItemCategory = record?.itemCategory ?? "material";

    setLockedItemCategory(nextItemCategory);
    setForm((prev) => ({
      ...prev,
      recordId: record?.id ?? "",
      items: [],
    }));
    setItemErrors([]);
    setItemTouched([]);

    if (touched.recordId || touched.replacementOrderId) {
      const nextErrors = runSoftGrnValidation({
        ...form,
        recordId: record?.id ?? "",
      });
      setErrors(nextErrors);
    }
  };

  /** Add a new empty item slot */
  const addItem = () => {
    setHasUserModified(true);
    setForm((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { ...DEFAULT_SOFT_GRN_ITEM, itemCategory: lockedItemCategory },
      ],
    }));
    setItemErrors((prev) => [...prev, {}]);
    setItemTouched((prev) => [...prev, {}]);
    setFormError(undefined);
    setErrors((prev) => ({ ...prev, items: undefined }));
  };

  /** Remove an item at the given index */
  const removeItem = async (index: number) => {
    if (isMeaningfulItemData(form.items[index])) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    setHasUserModified(true);
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
    setItemErrors((prev) => prev.filter((_, i) => i !== index));
    setItemTouched((prev) => prev.filter((_, i) => i !== index));
  };

  /** Switch item at index to "create new" mode */
  const enterItemCreateMode = async (index: number) => {
    if (isMeaningfulItemData(form.items[index])) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    setHasUserModified(true);
    setForm((prev) => {
      const items = [...prev.items];
      items[index] = {
        ...DEFAULT_SOFT_GRN_ITEM,
        itemId: null,
        itemCategory: lockedItemCategory,
      };
      return { ...prev, items };
    });
  };

  /** Select an existing item — prefill fields, lock them */
  const handleItemSelect = async (
    index: number,
    item: ItemTableDomain | null,
  ) => {
    const currentItem = form.items[index];
    const nextItemId = item?.id;

    if (currentItem.itemId === nextItemId) {
      return;
    }

    if (isMeaningfulItemData(currentItem)) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    setHasUserModified(true);
    setForm((prev) => {
      const items = [...prev.items];
      if (item) {
        items[index] = {
          ...items[index],
          itemId: item.id,
          code: item.code,
          name: item.name,
          skuCode: item.skuCode,
          warehouseId: item.warehouseId,
          importedQuantity: 0,
          unitPrice: 0,
        };
      } else {
        items[index] = {
          ...DEFAULT_SOFT_GRN_ITEM,
          itemCategory: lockedItemCategory,
        };
      }
      return { ...prev, items };
    });
  };

  /** Replace an item at the given index with updated data (from edit modal) */
  const updateItem = (index: number, data: SoftGrnItemFormData) => {
    setHasUserModified(true);
    setForm((prev) => {
      const items = [...prev.items];
      items[index] = data;
      return { ...prev, items };
    });
    setItemErrors((prev) => {
      const next = [...prev];
      next[index] = {};
      return next;
    });
    setItemTouched((prev) => {
      const next = [...prev];
      next[index] = {};
      return next;
    });
  };

  /** Replace whole item list (used by external source like replacement order). */
  const setItems = (items: SoftGrnItemFormData[]) => {
    setForm((prev) => ({ ...prev, items }));
    setItemErrors(items.map(() => ({})));
    setItemTouched(items.map(() => ({})));
    setFormError(undefined);
    setErrors((prev) => ({ ...prev, items: undefined }));
  };

  /** Reset an item slot back to empty */
  const resetItem = async (index: number) => {
    if (isMeaningfulItemData(form.items[index])) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    setHasUserModified(true);
    setForm((prev) => {
      const items = [...prev.items];
      items[index] = {
        ...DEFAULT_SOFT_GRN_ITEM,
        itemCategory: lockedItemCategory,
      };
      return { ...prev, items };
    });
    setItemErrors((prev) => {
      const next = [...prev];
      next[index] = {};
      return next;
    });
    setItemTouched((prev) => {
      const next = [...prev];
      next[index] = {};
      return next;
    });
  };

  const validateItemByMode = (
    item: SoftGrnItemFormData,
  ): FieldErrors<SoftGrnItemFormData> => {
    const errors: FieldErrors<SoftGrnItemFormData> = {};
    const isCreateMode = item.itemId === null;
    const isReplacementOrderSource = Boolean(form.replacementOrderId?.trim());

    if (isReplacementOrderSource) {
      const importedQuantityError = softGrnItemValidators.importedQuantity?.(
        item.importedQuantity,
      );
      if (importedQuantityError) {
        errors.importedQuantity = importedQuantityError;
      }

      if (
        isItemMaterialCategory(item.itemCategory) &&
        !item.fabricCategorySketchId
      ) {
        errors.fabricCategorySketchId = validationMessage.required(
          LOCALE_KEYS.application.softGrn.labels.fabricCategorySketch,
        );
      }

      return errors;
    }

    if (isCreateMode) {
      Object.assign(errors, validateFields(item, softGrnItemValidators));
    } else {
      if (!item.itemId?.trim()) {
        errors.itemId = validationMessage.required(
          LOCALE_KEYS.application.softGrn.labels.items,
        );
      }

      const importedQuantityError = softGrnItemValidators.importedQuantity?.(
        item.importedQuantity,
      );
      if (importedQuantityError) {
        errors.importedQuantity = importedQuantityError;
      }

      const unitPriceError = softGrnItemValidators.unitPrice?.(item.unitPrice);
      if (unitPriceError) {
        errors.unitPrice = unitPriceError;
      }
    }

    if (
      isItemMaterialCategory(item.itemCategory) &&
      !item.fabricCategorySketchId
    ) {
      errors.fabricCategorySketchId = validationMessage.required(
        LOCALE_KEYS.application.softGrn.labels.fabricCategorySketch,
      );
    }

    if (isItemTestCategory(item.itemCategory) && !isCreateMode) {
      delete errors.warehouseId;
    }

    return errors;
  };

  /** Update a single field on an item */
  const handleItemFieldChange =
    (index: number, field: keyof SoftGrnItemFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      // Prevent editing readonly fields for existing items
      if (isSoftGrnItemFieldReadonly(form.items[index].itemId, field)) {
        return;
      }

      const value = e.target.value;
      setHasUserModified(true);
      setForm((prev) => {
        const items = [...prev.items];
        items[index] = {
          ...items[index],
          [field]:
            field === "importedQuantity" || field === "unitPrice"
              ? Number(value)
              : value,
        };
        return { ...prev, items };
      });

      if (itemTouched[index]?.[field]) {
        const nextItem = {
          ...form.items[index],
          [field]:
            field === "importedQuantity" || field === "unitPrice"
              ? Number(value)
              : value,
        };
        const nextErrors = validateItemByMode(nextItem);

        setItemErrors((prev) => {
          const next = [...prev];
          next[index] = nextErrors;
          return next;
        });
      }
    };

  /** Blur handler for a specific field in an item */
  const handleItemBlur =
    (index: number, field: keyof SoftGrnItemFormData) => () => {
      setItemTouched((prev) => {
        const next = [...prev];
        next[index] = { ...next[index], [field]: true };
        return next;
      });
      const nextErrors = validateItemByMode(form.items[index]);

      setItemErrors((prev) => {
        const next = [...prev];
        next[index] = nextErrors;
        return next;
      });
    };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = runSoftGrnValidation(form);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<SoftGrnFormData> = {};
    (Object.keys(form) as (keyof SoftGrnFormData)[]).forEach((k) => {
      (nextTouched as Record<string, boolean>)[k] = true;
    });
    setTouched(nextTouched);

    const allItemErrors = form.items.map(validateItemByMode);
    setItemErrors(allItemErrors);

    const allItemTouched = form.items.map((item) => {
      const t: FieldTouched<SoftGrnItemFormData> = {};
      (Object.keys(item) as (keyof SoftGrnItemFormData)[]).forEach((k) => {
        (t as Record<string, boolean>)[k] = true;
      });
      return t;
    });
    setItemTouched(allItemTouched);

    const hasItemErrors = allItemErrors.some((e) => Object.keys(e).length > 0);
    const useReplacementOrderSource = Boolean(form.replacementOrderId?.trim());
    const hasNoItems = form.items.length === 0;

    if (
      Object.keys(nextErrors).length > 0 ||
      hasItemErrors ||
      (!useReplacementOrderSource && hasNoItems)
    ) {
      if (!useReplacementOrderSource && hasNoItems) {
        setFormError(
          translateKey(LOCALE_KEYS.application.softGrn.errors.invalidItems),
        );
      }
      focusFirstError(nextErrors);
      return;
    }

    setFormError(undefined);
    onSubmit(form);
  };

  return {
    form,
    errors,
    touched,
    formError,
    lockedItemCategory,
    itemErrors,
    itemTouched,
    handleChange,
    handleBlur,
    setRecordId,
    setReplacementOrderId,
    handleRecordSelect,
    addItem,
    removeItem,
    setItems,
    updateItem,
    enterItemCreateMode,
    handleItemSelect,
    resetItem,
    handleItemFieldChange,
    handleItemBlur,
    handleSubmit,
    isDirty,
    setLockedItemCategory,
  };
}
