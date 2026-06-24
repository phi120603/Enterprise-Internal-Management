import { useState } from "react";
import {
  type InvoiceFormData,
  type InvoiceFormSavedData,
  DEFAULT_INVOICE_FORM,
  mapInvoiceFormToSavedData,
  mapInvoiceSavedFormToData,
} from "../../entities/invoice";
import {
  focusFirstError,
  getFormData,
  setFormData,
  validateFields,
} from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { invoiceValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseInvoiceFormParams = UseDataFormParams<InvoiceFormData>;

export function useInvoiceForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseInvoiceFormParams) {
  const [form, setForm] = useState<InvoiceFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.INVOICE_FORM) as
        | InvoiceFormSavedData
        | undefined;
      if (saved) return mapInvoiceSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_INVOICE_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<InvoiceFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<InvoiceFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: InvoiceFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.INVOICE_FORM,
        mapInvoiceFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    InvoiceFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof InvoiceFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, invoiceValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof InvoiceFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, invoiceValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, invoiceValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<InvoiceFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof InvoiceFormData] = true;
    });
    setTouched(nextTouched);

    // stop if field errors exist
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    // run form-level validation
    // const formError = validateInvoiceForm(form);
    // if (formError) {
    //   setFormError(formError);
    //   return;
    // }

    // no validation issues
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
    handleSubmit,
  };
}
