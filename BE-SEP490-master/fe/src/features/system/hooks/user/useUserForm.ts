import { useRef, useState } from "react";
import {
  type UserFormData,
  type UserFormSavedData,
  DEFAULT_USER_FORM,
  mapUserFormToSavedData,
  mapUserSavedFormToData,
} from "@/entities/user";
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
  DATA_FORM_MODES,
} from "@/types";
import { userValidators, userUpdateValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseUserFormParams = UseDataFormParams<UserFormData>;

export function useUserForm({
  initialValues,
  onSubmit,
  persist = false,
  mode,
}: UseUserFormParams & { mode?: string }) {
  const validators =
    mode === DATA_FORM_MODES.update ? userUpdateValidators : userValidators;
  const [form, setForm] = useState<UserFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.USER_FORM) as
        | UserFormSavedData
        | undefined;
      if (saved) return mapUserSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_USER_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<UserFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<UserFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();
  const formRef = useRef(form);

  // Keep a synchronous snapshot so submit-time validation cannot read stale form state.
  formRef.current = form;

  const updateForm = (nextForm: UserFormData) => {
    formRef.current = nextForm;
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.USER_FORM,
        mapUserFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    UserFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof UserFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, validators);
        setErrors(nextErrors);
      }
    };

  const handleDepartmentRolesChange = (
    roles: UserFormData["departmentRoles"],
  ) => {
    const nextForm = { ...formRef.current, departmentRoles: roles };
    formRef.current = nextForm;
    setForm(nextForm);

    if (touched.departmentRoles) {
      const nextErrors = validateFields(nextForm, validators);
      setErrors(nextErrors);
    }
  };

  const handleBlur = (key: keyof UserFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(formRef.current, validators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(formRef.current);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const currentForm = formRef.current;
    const nextErrors = validateFields(currentForm, validators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<UserFormData> = {};
    Object.keys(currentForm).forEach((k) => {
      nextTouched[k as keyof UserFormData] = true;
    });
    setTouched(nextTouched);

    // stop if field errors exist
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    // run form-level validation
    // const formError = validateUserForm(form);
    // if (formError) {
    //   setFormError(formError);
    //   return;
    // }

    // no validation issues
    setFormError(undefined);

    onSubmit(currentForm);
  };

  return {
    form,
    errors,
    touched,
    formError,
    submit,
    handleChange,
    handleDepartmentRolesChange,
    handleBlur,
    handleSubmit,
  };
}
