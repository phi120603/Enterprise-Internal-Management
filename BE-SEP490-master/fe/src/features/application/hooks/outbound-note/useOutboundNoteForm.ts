import { useState, useEffect, useMemo, type ChangeEvent } from "react";
import { useGlobalModal } from "@/app/providers";
import {
  type OutboundNoteFormData,
  type OutboundNoteFormSavedData,
  type OutboundNoteItemRowFormData,
  type OutboundNoteCreateContextHardGrnDomain,
  type OutboundNoteCreateContextQcDomain,
  DEFAULT_OUTBOUND_NOTE_FORM,
  mapOutboundNoteFormToSavedData,
  mapOutboundNoteSavedFormToData,
} from "@/features/application/entities/outbound-note";
import {
  DATA_FORM_MODES,
  type DataFormMode,
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { getFormData, setFormData, validationMessage } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { translateKey } from "@/lib";
import { MESSAGES } from "@/data/constants/messages";
import { LOCALE_KEYS } from "@/locales";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import { type ItemCategory, type ItemTableDomain } from "@/entities/item";
import { type ItemCategoryDto } from "@/entities/item";
import { useOutboundNoteFormHardGrnDetail } from "@/features/application/hooks/hard-grn";
import { useOutboundNoteFormQcDetail } from "@/features/application/hooks/qc";
import { useOutboundNoteFormSketchDetail } from "@/hooks/domain";

const OBN = LOCALE_KEYS.application.outboundNote;
const CK = LOCALE_KEYS.common;

export const ITEM_CATEGORY_OPTIONS: SelectOption<ItemCategoryDto>[] = [
  {
    value: "MATERIAL",
    label: translateKey(OBN.labels.itemCategoryMaterial),
  },
  {
    value: "PRODUCT",
    label: translateKey(OBN.labels.itemCategoryProduct),
  },
  {
    value: "TEST_MATERIAL",
    label: translateKey(OBN.labels.itemCategoryTestMaterial),
  },
  {
    value: "TEST_PRODUCT",
    label: translateKey(OBN.labels.itemCategoryTestProduct),
  },
];

type UseOutboundNoteFormParams = {
  mode: DataFormMode;
  hardGrns: OutboundNoteCreateContextHardGrnDomain[];
  qcs: OutboundNoteCreateContextQcDomain[];
  products: ItemTableDomain[];
  sampleProducts: ItemTableDomain[];
  materials: ItemTableDomain[];
  sampleMaterials: ItemTableDomain[];
  contextLoading?: boolean;
  pending?: boolean;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
} & UseDataFormParams<OutboundNoteFormData>;

export function useOutboundNoteForm({
  mode,
  initialValues,
  onSubmit,
  hardGrns,
  qcs,
  products,
  sampleProducts,
  materials,
  sampleMaterials,
  contextLoading = false,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: UseOutboundNoteFormParams) {
  const { openConfirmModalAsync } = useGlobalModal();
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  const [form, setForm] = useState<OutboundNoteFormData>(() => {
    if (initialValues) {
      return initialValues;
    }

    if (isUpdateMode) {
      return DEFAULT_OUTBOUND_NOTE_FORM;
    }

    const saved = getFormData(LOCAL_STORAGE_KEYS.OUTBOUND_NOTE_FORM) as
      | OutboundNoteFormSavedData
      | undefined;
    if (saved) return mapOutboundNoteSavedFormToData(saved);
    return DEFAULT_OUTBOUND_NOTE_FORM;
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof OutboundNoteFormData, string>>
  >({});
  const [touched, setTouched] = useState<FieldTouched<OutboundNoteFormData>>(
    {},
  );
  const [itemErrors, setItemErrors] = useState<
    FieldErrors<OutboundNoteItemRowFormData>[]
  >([]);
  const [itemTouched, setItemTouched] = useState<
    FieldTouched<OutboundNoteItemRowFormData>[]
  >([]);
  const [isDirty, setIsDirty] = useState(false);
  const [pendingCategoryOption, setPendingCategoryOption] = useState<
    SelectOption<ItemCategoryDto> | null | undefined
  >(undefined);

  const showCategoryConfirm = pendingCategoryOption !== undefined;

  const confirmDiscardChanges = async () =>
    openConfirmModalAsync({
      title: MESSAGES.navigation.leaveWarningTitle,
      message: MESSAGES.navigation.leaveWarningMessage,
      confirmLabel: MESSAGES.navigation.leaveAction,
      cancelLabel: MESSAGES.system.cancel,
    });

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    if (!isUpdateMode || !initialValues) {
      return;
    }

    setForm(initialValues);
    setErrors({});
    setTouched({});
    setItemErrors([]);
    setItemTouched([]);
    setIsDirty(false);
    setPendingCategoryOption(undefined);
  }, [initialValues, isUpdateMode]);

  const hardGrnsLoading = contextLoading;
  const qcsLoading = contextLoading;

  const isMaterialCategory = form.itemCategory === "MATERIAL";
  const isTestMaterialCategory = form.itemCategory === "TEST_MATERIAL";
  const isProductCategory = form.itemCategory === "PRODUCT";
  const isTestProductCategory = form.itemCategory === "TEST_PRODUCT";
  const isProductLikeCategory = isProductCategory || isTestProductCategory;

  const hardGrnOptions = useMemo<SelectOption<string>[]>(
    () => hardGrns.map((h) => ({ value: h.id, label: h.title })),
    [hardGrns],
  );

  const qcOptions = useMemo<SelectOption<string>[]>(
    () => qcs.map((q) => ({ value: q.id, label: q.title })),
    [qcs],
  );

  const {
    hardGrn: hardGrnDetail,
    loading: hardGrnDetailLoading,
    fetching: hardGrnDetailFetching,
  } = useOutboundNoteFormHardGrnDetail({
    id: isMaterialCategory ? form.hardGrnId || "" : "",
    mode,
  });

  const {
    qc: qcDetail,
    loading: qcDetailLoading,
    fetching: qcDetailFetching,
  } = useOutboundNoteFormQcDetail({
    id: isTestMaterialCategory ? form.qcId || "" : "",
    mode,
  });

  const sketchId = isMaterialCategory
    ? (hardGrnDetail?.qc.softGrn.record.sketch.id ?? "")
    : isTestMaterialCategory
      ? (qcDetail?.softGrn.record.sketch.id ?? "")
      : "";

  const {
    response: sketchResponse,
    loading: sketchDetailLoading,
    fetching: sketchDetailFetching,
  } = useOutboundNoteFormSketchDetail({ id: sketchId, mode });
  const sketchDetail = sketchResponse?.sketch ?? null;

  const hasSketchSource =
    (isMaterialCategory && !!form.hardGrnId) ||
    (isTestMaterialCategory && !!form.qcId);

  const sourceLoading = isMaterialCategory
    ? hardGrnDetailLoading || hardGrnDetailFetching
    : isTestMaterialCategory
      ? qcDetailLoading || qcDetailFetching
      : false;

  const sketchLoading =
    hasSketchSource &&
    !sketchDetail &&
    (sourceLoading || sketchDetailLoading || sketchDetailFetching);

  const sketchUi = useMemo(
    () => (sketchDetail ? mapSketchDetailDomainToUi(sketchDetail) : null),
    [sketchDetail],
  );

  // Items list filtered by category — only fetch when a category is selected
  const itemCategoryFilter: ItemCategory | undefined = isProductLikeCategory
    ? isTestProductCategory
      ? "testProduct"
      : "product"
    : isMaterialCategory || isTestMaterialCategory
      ? isTestMaterialCategory
        ? "testMaterial"
        : "material"
      : undefined;

  const allItems = useMemo(() => {
    if (itemCategoryFilter === "product") return products;
    if (itemCategoryFilter === "testProduct") return sampleProducts;
    if (itemCategoryFilter === "material") return materials;
    if (itemCategoryFilter === "testMaterial") return sampleMaterials;
    return [];
  }, [
    itemCategoryFilter,
    products,
    sampleProducts,
    materials,
    sampleMaterials,
  ]);
  const itemsLoading = contextLoading;

  // ── Helpers ──────────────────────────────────────────────────────────────

  function getItemAvailableQuantity(itemId: string): number {
    if (!itemId) return 0;

    const currentItem = allItems.find((it) => it.id === itemId);
    if (!currentItem) return 0;

    return isTestMaterialCategory || isTestProductCategory
      ? currentItem.sampleQuantity
      : currentItem.quantity;
  }

  function getPreloadSourceQuantity(item: {
    importedQuantity: number;
    passedQuantity: number;
  }): number {
    const importedQty = Math.max(item.importedQuantity || 0, 0);
    const passedQty = Math.max(item.passedQuantity || 0, 0);

    if (passedQty > 0) {
      return Math.min(importedQty, passedQty);
    }

    return importedQty;
  }

  function getPreloadExportedQuantity(
    item: { importedQuantity: number; passedQuantity: number },
    availableQty: number,
  ): number {
    return Math.min(getPreloadSourceQuantity(item), Math.max(availableQty, 0));
  }

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  function persist(next: OutboundNoteFormData) {
    if (isUpdateMode) {
      return;
    }

    setFormData(
      LOCAL_STORAGE_KEYS.OUTBOUND_NOTE_FORM,
      mapOutboundNoteFormToSavedData(next),
    );
  }

  function validateItemRow(item: OutboundNoteItemRowFormData) {
    const err: FieldErrors<OutboundNoteItemRowFormData> = {};

    if (!item.itemId) {
      err.itemId = validationMessage.required(OBN.labels.items);
    }

    const currentQty = getItemAvailableQuantity(item.itemId);

    if (!item.exportedQuantity || item.exportedQuantity <= 0) {
      err.exportedQuantity = translateKey(OBN.errors.invalidData);
    } else if (item.exportedQuantity > currentQty) {
      err.exportedQuantity = translateKey(OBN.errors.invalidData);
    }

    return err;
  }

  // ── Field handlers ────────────────────────────────────────────────────────

  function handleFieldChange(field: keyof OutboundNoteFormData) {
    return (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      const next = { ...form, [field]: e.target.value };
      setForm(next);
      persist(next);
    };
  }

  function handleBlur(field: keyof OutboundNoteFormData) {
    return () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const next = { ...prev };
        if (field === "title") {
          next.title = form.title.trim()
            ? undefined
            : translateKey(OBN.errors.invalidTitle);
        }
        return next;
      });
    };
  }

  function handleNoteChange(value: string) {
    if (apiError) onClearApiError?.();
    markDirty();
    const next = { ...form, note: value };
    setForm(next);
    persist(next);
  }

  // ── Category change (with confirmation) ──────────────────────────────────

  function applyCategoryChange(option: SelectOption<ItemCategoryDto> | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    const category = option?.value ?? "";
    const next: OutboundNoteFormData = {
      ...form,
      itemCategory: category,
      hardGrnId: "",
      qcId: "",
      items: [],
    };
    setForm(next);
    setItemErrors([]);
    setItemTouched([]);
    persist(next);
  }

  function handleCategoryChange(option: SelectOption<ItemCategoryDto> | null) {
    if (isUpdateMode) {
      return;
    }

    const nextItemCategory = option?.value ?? "";

    if (nextItemCategory === form.itemCategory) {
      return;
    }

    if (!form.itemCategory) {
      applyCategoryChange(option);
      return;
    }

    if (form.items.length === 0 && isDirty) {
      void (async () => {
        const confirmed = await confirmDiscardChanges();
        if (!confirmed) {
          return;
        }

        applyCategoryChange(option);
      })();

      return;
    }

    if (form.items.length > 0) {
      setPendingCategoryOption(option ?? null);
      return;
    }
    applyCategoryChange(option);
  }

  function handleConfirmCategoryChange() {
    const opt = pendingCategoryOption;
    setPendingCategoryOption(undefined);
    applyCategoryChange(opt ?? null);
  }

  function handleCancelCategoryChange() {
    setPendingCategoryOption(undefined);
  }

  // ── Hard GRN change ───────────────────────────────────────────────────────

  function handleHardGrnChange(option: SelectOption<string> | null) {
    if (isUpdateMode) {
      return;
    }

    const nextHardGrnId = option?.value ?? "";

    if (nextHardGrnId === form.hardGrnId) {
      return;
    }

    if (!form.hardGrnId) {
      if (apiError) onClearApiError?.();
      markDirty();
      setErrors((prev) => ({ ...prev, hardGrnId: undefined }));
      const next: OutboundNoteFormData = {
        ...form,
        hardGrnId: nextHardGrnId,
        qcId: "",
        items: [],
      };
      setForm(next);
      setItemErrors([]);
      setItemTouched([]);
      persist(next);
      return;
    }

    if (isDirty || form.items.length > 0) {
      void (async () => {
        const confirmed = await confirmDiscardChanges();
        if (!confirmed) {
          return;
        }

        if (apiError) onClearApiError?.();
        markDirty();
        setErrors((prev) => ({ ...prev, hardGrnId: undefined }));
        const next: OutboundNoteFormData = {
          ...form,
          hardGrnId: nextHardGrnId,
          qcId: "",
          items: [],
        };
        setForm(next);
        setItemErrors([]);
        setItemTouched([]);
        persist(next);
      })();

      return;
    }

    if (apiError) onClearApiError?.();
    markDirty();
    setErrors((prev) => ({ ...prev, hardGrnId: undefined }));
    const next: OutboundNoteFormData = {
      ...form,
      hardGrnId: option?.value ?? "",
      qcId: "",
      items: [],
    };
    setForm(next);
    setItemErrors([]);
    setItemTouched([]);
    persist(next);
  }

  function handleQcChange(option: SelectOption<string> | null) {
    if (isUpdateMode) {
      return;
    }

    const nextQcId = option?.value ?? "";

    if (nextQcId === form.qcId) {
      return;
    }

    if (!form.qcId) {
      if (apiError) onClearApiError?.();
      markDirty();
      setErrors((prev) => ({ ...prev, qcId: undefined }));
      const next: OutboundNoteFormData = {
        ...form,
        qcId: nextQcId,
        hardGrnId: "",
        items: [],
      };
      setForm(next);
      setItemErrors([]);
      setItemTouched([]);
      persist(next);
      return;
    }

    if (isDirty || form.items.length > 0) {
      void (async () => {
        const confirmed = await confirmDiscardChanges();
        if (!confirmed) {
          return;
        }

        if (apiError) onClearApiError?.();
        markDirty();
        setErrors((prev) => ({ ...prev, qcId: undefined }));
        const next: OutboundNoteFormData = {
          ...form,
          qcId: nextQcId,
          hardGrnId: "",
          items: [],
        };
        setForm(next);
        setItemErrors([]);
        setItemTouched([]);
        persist(next);
      })();

      return;
    }

    if (apiError) onClearApiError?.();
    markDirty();
    setErrors((prev) => ({ ...prev, qcId: undefined }));
    const next: OutboundNoteFormData = {
      ...form,
      qcId: option?.value ?? "",
      hardGrnId: "",
      items: [],
    };
    setForm(next);
    setItemErrors([]);
    setItemTouched([]);
    persist(next);
  }

  useEffect(() => {
    if (isUpdateMode || !isMaterialCategory || !hardGrnDetail) {
      return;
    }

    const prefilledItems = (hardGrnDetail.items ?? [])
      .filter((item) => !!item.itemId && getPreloadSourceQuantity(item) >= 1)
      .map((item) => {
        const itemId = item.itemId ?? "";
        const currentItem = allItems.find((it) => it.id === itemId);
        const availableQty =
          isTestMaterialCategory || isTestProductCategory
            ? (currentItem?.sampleQuantity ?? 0)
            : (currentItem?.quantity ?? 0);

        return {
          itemId,
          exportedQuantity: getPreloadExportedQuantity(item, availableQty),
        };
      })
      .filter((item) => item.exportedQuantity > 0);

    setForm((prev) => ({ ...prev, items: prefilledItems }));
    setItemErrors(prefilledItems.map(() => ({})));
    setItemTouched(prefilledItems.map(() => ({})));
  }, [
    allItems,
    hardGrnDetail,
    isMaterialCategory,
    isTestMaterialCategory,
    isTestProductCategory,
    isUpdateMode,
  ]);

  useEffect(() => {
    if (isUpdateMode || !isTestMaterialCategory || !qcDetail) {
      return;
    }

    const prefilledItems = (qcDetail.items ?? [])
      .filter((item) => !!item.itemId && getPreloadSourceQuantity(item) >= 1)
      .map((item) => {
        const itemId = item.itemId ?? "";
        const currentItem = allItems.find((it) => it.id === itemId);
        const availableQty =
          isTestMaterialCategory || isTestProductCategory
            ? (currentItem?.sampleQuantity ?? 0)
            : (currentItem?.quantity ?? 0);

        return {
          itemId,
          exportedQuantity: getPreloadExportedQuantity(item, availableQty),
        };
      })
      .filter((item) => item.exportedQuantity > 0);

    setForm((prev) => ({ ...prev, items: prefilledItems }));
    setItemErrors(prefilledItems.map(() => ({})));
    setItemTouched(prefilledItems.map(() => ({})));
  }, [
    allItems,
    isTestMaterialCategory,
    isTestProductCategory,
    isUpdateMode,
    qcDetail,
  ]);

  // ── Item row handlers ─────────────────────────────────────────────────────

  function handleItemSelect(index: number, item: ItemTableDomain | null) {
    markDirty();
    const nextItems = form.items.map((row, i) =>
      i === index
        ? {
            ...row,
            itemId: item?.id ?? "",
            exportedQuantity: 0,
          }
        : row,
    );
    const next = { ...form, items: nextItems };
    setForm(next);
    setItemErrors((prev) => {
      const nextErrors = [...prev];
      nextErrors[index] = validateItemRow(nextItems[index]);
      return nextErrors;
    });
    persist(next);
  }

  function handleItemFieldChange(
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) {
    return (e: ChangeEvent<HTMLInputElement>) => {
      markDirty();
      let value = Number(e.target.value);
      if (field === "exportedQuantity") {
        const maxQty = getItemAvailableQuantity(
          form.items[index]?.itemId ?? "",
        );
        value = Math.min(Math.max(value, 0), maxQty);
      }
      const nextItems = form.items.map((row, i) =>
        i === index ? { ...row, [field]: value } : row,
      );
      const next = { ...form, items: nextItems };
      setForm(next);
      setItemErrors((prev) => {
        const nextErrors = [...prev];
        nextErrors[index] = validateItemRow(nextItems[index]);
        return nextErrors;
      });
      persist(next);
    };
  }

  function handleItemBlur(
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ): () => void {
    return () => {
      setItemTouched((prev) => {
        const next = [...prev];
        next[index] = { ...next[index], [field]: true };
        return next;
      });
    };
  }

  function handleItemUpdate(index: number, data: OutboundNoteItemRowFormData) {
    if (apiError) onClearApiError?.();
    markDirty();

    const maxQty = getItemAvailableQuantity(data.itemId);
    const sanitizedRow = {
      ...data,
      exportedQuantity: Math.min(
        Math.max(data.exportedQuantity || 0, 0),
        maxQty,
      ),
    };

    const nextItems = form.items.map((row, i) =>
      i === index ? sanitizedRow : row,
    );
    const next = { ...form, items: nextItems };

    setForm(next);
    setItemErrors((prev) => {
      const nextErrors = [...prev];
      nextErrors[index] = validateItemRow(sanitizedRow);
      return nextErrors;
    });
    setItemTouched((prev) => {
      const nextTouched = [...prev];
      nextTouched[index] = { itemId: true, exportedQuantity: true };
      return nextTouched;
    });
    persist(next);
  }

  function handleAddItem() {
    markDirty();
    const next = {
      ...form,
      items: [...form.items, { itemId: "", exportedQuantity: 0 }],
    };
    setForm(next);
    setItemErrors((prev) => [...prev, {}]);
    setItemTouched((prev) => [...prev, {}]);
    persist(next);
  }

  function handleRemoveItem(index: number) {
    markDirty();
    const nextItems = form.items.filter((_, i) => i !== index);
    const next = { ...form, items: nextItems };
    setForm(next);
    setItemErrors((prev) => prev.filter((_, i) => i !== index));
    setItemTouched((prev) => prev.filter((_, i) => i !== index));
    persist(next);
  }

  // ── Validation & submit ───────────────────────────────────────────────────

  function validateForm(): boolean {
    const nextErrors: Partial<Record<keyof OutboundNoteFormData, string>> = {};

    if (!form.title.trim()) {
      nextErrors.title = translateKey(OBN.errors.invalidTitle);
    }

    if (form.itemCategory === "MATERIAL") {
      if (!form.hardGrnId) {
        nextErrors.hardGrnId = validationMessage.required(OBN.labels.hardGrn);
      }
    }

    if (form.itemCategory === "TEST_MATERIAL") {
      if (!form.qcId) {
        nextErrors.qcId = validationMessage.required(OBN.labels.qc);
      }
    }

    if (!form.itemCategory) {
      nextErrors.itemCategory = validationMessage.required(
        OBN.labels.itemCategory,
      );
    }

    if (form.items.length === 0) {
      nextErrors.items = translateKey(OBN.errors.invalidItems);
    }

    const nextItemErrors: FieldErrors<OutboundNoteItemRowFormData>[] =
      form.items.map((item) => validateItemRow(item));

    const hasItemErrors = nextItemErrors.some(
      (err) => Object.keys(err).length > 0,
    );

    setErrors(nextErrors);
    setItemErrors(nextItemErrors);
    setTouched({
      title: true,
      hardGrnId: true,
      qcId: true,
      itemCategory: true,
      items: true,
      note: false,
    });
    setItemTouched(
      form.items.map(() => ({ itemId: true, exportedQuantity: true })),
    );

    return Object.keys(nextErrors).length === 0 && !hasItemErrors;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit(form);
  }

  // ── Derived state ─────────────────────────────────────────────────────────

  const canAddItems =
    isProductLikeCategory ||
    (isMaterialCategory && !!form.hardGrnId) ||
    (isTestMaterialCategory && !!form.qcId);

  const selectedCategory = (ITEM_CATEGORY_OPTIONS.find(
    (o) => o.value === form.itemCategory,
  ) ?? null) as SelectOption<ItemCategoryDto> | null;

  const selectedHardGrn =
    hardGrnOptions.find((o) => o.value === form.hardGrnId) ?? null;

  const selectedQc = qcOptions.find((o) => o.value === form.qcId) ?? null;

  return {
    // form state
    form,
    errors,
    touched,
    itemErrors,
    itemTouched,
    isDirty,
    // remote data
    allItems,
    itemsLoading,
    hardGrnOptions,
    hardGrnsLoading,
    qcOptions,
    qcsLoading,
    sketchLoading,
    sketchUi,
    // derived
    canAddItems,
    selectedCategory,
    selectedHardGrn,
    selectedQc,
    isUpdateMode,
    // category confirm modal
    showCategoryConfirm,
    handleConfirmCategoryChange,
    handleCancelCategoryChange,
    // handlers
    handleFieldChange,
    handleBlur,
    handleNoteChange,
    handleCategoryChange,
    handleHardGrnChange,
    handleQcChange,
    handleItemSelect,
    handleItemFieldChange,
    handleItemBlur,
    handleItemUpdate,
    handleAddItem,
    handleRemoveItem,
    handleSubmit,
    // loading
    pending,
    CK,
    OBN,
  };
}
