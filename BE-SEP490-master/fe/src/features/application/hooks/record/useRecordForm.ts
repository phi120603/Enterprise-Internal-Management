import { useEffect, useMemo, useState } from "react";
import { useGlobalModal } from "@/app/providers";
import { MESSAGES } from "@/data/constants/messages";
import {
  DEFAULT_RECORD_FORM,
  DEFAULT_RECORD_VENDOR,
  type RecordCreateContextVendorDomain,
  type RecordFormData,
  type RecordVendorFormData,
} from "../../entities/record";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { focusFirstError, validateFields, validationMessage } from "@/utils";
import { LOCALE_KEYS } from "@/locales";
import { recordValidators } from "../../utils";
import { vendorFormFieldValidators } from "@/utils/domain/validation";
import { VENDOR_TYPE } from "@/entities/vendor";
import { type ItemCategory, isItemProductCategory } from "@/entities/item";
import { useRecordCreateOutboundNoteDetail } from "./useRecordCreateOutboundNoteDetail";
import { useRecordCreateSketchDetail } from "./useRecordCreateSketchDetail";

type UseRecordFormParams = UseDataFormParams<RecordFormData>;
const RECORD = LOCALE_KEYS.application.record;

export function useRecordForm({
  initialValues,
  onSubmit,
}: UseRecordFormParams) {
  const { openConfirmModalAsync } = useGlobalModal();
  const [form, setForm] = useState<RecordFormData>(
    initialValues ?? DEFAULT_RECORD_FORM,
  );

  const [errors, setErrors] = useState<FieldErrors<RecordFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<RecordFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [vendorFieldErrors, setVendorFieldErrors] = useState<
    FieldErrors<RecordVendorFormData>
  >({});
  const [vendorFieldTouched, setVendorFieldTouched] = useState<
    FieldTouched<RecordVendorFormData>
  >({});

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
    }
  }, [initialValues]);

  const isDirty = useMemo(() => {
    const baseline = initialValues ?? DEFAULT_RECORD_FORM;
    return JSON.stringify(form) !== JSON.stringify(baseline);
  }, [form, initialValues]);

  const { sketch: outboundNoteSketch, loading: outboundNoteDetailLoading } =
    useRecordCreateOutboundNoteDetail(form.outboundNoteId);

  const selectedSketchId = form.technicalSketchId;
  const {
    sketch: selectedSketchDetail,
    sketchPerms: selectedSketchPerms,
    loading: selectedSketchDetailLoading,
  } = useRecordCreateSketchDetail({ sketchId: selectedSketchId });

  // Auto-populate technicalSketchId when the outbound note detail resolves
  useEffect(() => {
    if (outboundNoteSketch?.id) {
      setForm((prev) => ({
        ...prev,
        technicalSketchId: outboundNoteSketch.id,
      }));
    }
  }, [outboundNoteSketch?.id]);

  const isVendorMeaningful = (vendor: RecordVendorFormData) => {
    if (typeof vendor.id === "string") {
      return true;
    }

    if (vendor.id === null) {
      return Boolean(
        vendor.name || vendor.address || vendor.description || vendor.phone,
      );
    }

    return false;
  };

  const confirmDiscardChanges = async () =>
    openConfirmModalAsync({
      title: MESSAGES.navigation.leaveWarningTitle,
      message: MESSAGES.navigation.leaveWarningMessage,
      confirmLabel: MESSAGES.navigation.leaveAction,
      cancelLabel: MESSAGES.system.cancel,
    });

  const validateRecordForm = (values: RecordFormData) => {
    const nextErrors = validateFields(values, recordValidators);
    const hasOutboundNote =
      typeof values.outboundNoteId === "string" &&
      values.outboundNoteId.trim().length > 0;

    if (isItemProductCategory(values.itemCategory) && !hasOutboundNote) {
      nextErrors.outboundNoteId = validationMessage.required(
        RECORD.labels.outboundNote,
      );
    }

    return nextErrors;
  };

  const handleChange =
    (key: keyof RecordFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;

      setForm((prev) => ({
        ...prev,
        [key]: value,
      }));

      if (touched[key]) {
        const nextErrors = validateRecordForm({
          ...form,
          [key]: value,
        });
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof RecordFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateRecordForm(form);
    setErrors(nextErrors);
  };

  /** Select an existing vendor from the dropdown */
  const handleVendorSelect = async (
    vendor: RecordCreateContextVendorDomain | null,
  ) => {
    const currentVendor = form.vendor;
    const isSwitchingFromCreateMode = currentVendor.id === null;
    if (isSwitchingFromCreateMode && isVendorMeaningful(currentVendor)) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    const nextVendor = vendor
      ? {
          id: vendor.id,
          name: vendor.name,
          address: "",
          description: "",
          phone: "",
          status: "active" as const,
          type: vendor.type,
        }
      : DEFAULT_RECORD_VENDOR;

    const nextForm = { ...form, vendor: nextVendor };
    setForm(nextForm);

    if (touched.vendor) {
      const nextErrors = validateRecordForm(nextForm);
      setErrors(nextErrors);
    }
  };

  const handleItemCategorySelect = async (itemCategory: ItemCategory) => {
    if (itemCategory === form.itemCategory) {
      return;
    }

    if (isVendorMeaningful(form.vendor)) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    const nextForm = {
      ...form,
      itemCategory,
      outboundNoteId: null,
      technicalSketchId: "",
      vendor: DEFAULT_RECORD_VENDOR,
    };

    setForm(nextForm);
    setVendorFieldErrors({});
    setVendorFieldTouched({});

    const nextErrors = validateRecordForm(nextForm);
    setErrors(nextErrors);
  };

  const handleOutboundNoteSelect = (outboundNoteId: string | null) => {
    const nextForm = {
      ...form,
      outboundNoteId,
      technicalSketchId: "",
    };

    setForm(nextForm);

    if (touched.outboundNoteId || touched.technicalSketchId) {
      const nextErrors = validateRecordForm(nextForm);
      setErrors(nextErrors);
    }

    setTouched((prev) => ({
      ...prev,
      outboundNoteId: true,
    }));
  };

  const handleVendorFieldBlur = (field: keyof RecordVendorFormData) => () => {
    setVendorFieldTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateFields(form.vendor, vendorFormFieldValidators);
    setVendorFieldErrors(nextErrors);
  };

  /** Switch to "create new vendor" mode */
  const enterVendorCreateMode = async (itemCategory: ItemCategory) => {
    if (form.vendor.id === null) {
      return;
    }

    if (isVendorMeaningful(form.vendor)) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    const vendorType = isItemProductCategory(itemCategory)
      ? VENDOR_TYPE.subcontractor
      : VENDOR_TYPE.supplier;

    setForm((prev) => ({
      ...prev,
      vendor: {
        id: null,
        name: "",
        address: "",
        description: "",
        phone: "",
        status: "active" as const,
        type: vendorType,
      },
    }));
  };

  /** Reset vendor back to empty (no selection) */
  const resetVendor = async () => {
    if (isVendorMeaningful(form.vendor)) {
      const confirmed = await confirmDiscardChanges();
      if (!confirmed) {
        return;
      }
    }

    const nextForm = { ...form, vendor: DEFAULT_RECORD_VENDOR };
    setForm(nextForm);
    setVendorFieldErrors({});
    setVendorFieldTouched({});

    if (touched.vendor) {
      const nextErrors = validateRecordForm(nextForm);
      setErrors(nextErrors);
    }
  };

  /** Update a single field in the inline vendor create form */
  const handleVendorFieldChange =
    (field: keyof RecordVendorFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;

      setForm((prev) => ({
        ...prev,
        vendor: {
          ...prev.vendor,
          [field]: value,
        },
      }));

      if (touched.vendor) {
        const nextErrors = validateRecordForm(
          {
            ...form,
            vendor: { ...form.vendor, [field]: value },
          },
        );
        setErrors(nextErrors);
      }

      if (vendorFieldTouched[field]) {
        const nextVendorErrors = validateFields(
          { ...form.vendor, [field]: value },
          vendorFormFieldValidators,
        );
        setVendorFieldErrors(nextVendorErrors);
      }
    };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateRecordForm(form);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<RecordFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof RecordFormData] = true;
    });
    setTouched(nextTouched);

    // Also validate vendor fields if in create mode
    if (form.vendor.id === null) {
      const nextVendorFieldErrors = validateFields(
        form.vendor,
        vendorFormFieldValidators,
      );
      setVendorFieldErrors(nextVendorFieldErrors);

      const nextVendorFieldTouched: FieldTouched<RecordVendorFormData> = {};
      Object.keys(form.vendor).forEach((k) => {
        nextVendorFieldTouched[k as keyof RecordVendorFormData] = true;
      });
      setVendorFieldTouched(nextVendorFieldTouched);
    }

    if (Object.keys(nextErrors).length > 0) {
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
    submit,
    handleChange,
    handleBlur,
    handleItemCategorySelect,
    handleOutboundNoteSelect,
    handleVendorSelect,
    enterVendorCreateMode,
    resetVendor,
    handleVendorFieldChange,
    handleVendorFieldBlur,
    vendorFieldErrors,
    vendorFieldTouched,
    handleSubmit,
    isDirty,
    outboundNoteSketch,
    outboundNoteDetailLoading,
    selectedSketchDetail,
    selectedSketchPerms,
    selectedSketchDetailLoading,
  };
}
