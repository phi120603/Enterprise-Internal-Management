import styles from "./UserForm.module.css";
import { useUserForm } from "../../../hooks/user";
import { type UserFormData } from "@/entities/user";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { type SelectOption } from "@/components/composite/select-field";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { USER_STATUS, type UserStatus } from "@/entities/user/user.model";
import { USER_UI_STATUS } from "@/entities/user/user.ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";
import {
  useCreateUserForm,
  type CreateUserFormExtras,
} from "../../../hooks/user/useCreateUserForm";
import { UserFormFields } from "@/components/domain/user";
import { validationMessage, getFormData, setFormData } from "@/utils";
import { LOCALE_KEYS } from "@/locales";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type DepartmentOption = SelectOption<string>;
type RoleOption = SelectOption<string>;
type UserStatusOption = SelectOption<UserStatus>;

type UserFormProps = Omit<DataFormProps<UserFormData>, "onSubmit"> & {
  onSubmit: (data: UserFormData, extras?: CreateUserFormExtras) => void;
  departmentOptions: DepartmentOption[];
  roleOptions: RoleOption[];
  locked?: boolean;
  lockedDepartment?: DepartmentOption;
  lockedRole?: RoleOption;
  /** When true, the role field is always shown as a locked/disabled value. */
  roleLocked?: boolean;
  /** Existing user image URL shown in update mode. */
  imageUrl?: string;
  /** Alt text for the image preview card. */
  imageAlt?: string;
  statusLocked?: boolean;
  statusLockMessage?: string;
  statusWarning?: string;
  onDirtyChange?: (isDirty: boolean) => void;
};

const USER_STATUS_OPTIONS: UserStatusOption[] = [
  { value: USER_STATUS.active, label: USER_UI_STATUS.active },
  { value: USER_STATUS.disabled, label: USER_UI_STATUS.disabled },
];

export function UserForm({
  mode = DATA_FORM_MODES.create,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  departmentOptions,
  roleOptions,
  locked = false,
  lockedDepartment,
  lockedRole,
  roleLocked = false,
  imageUrl,
  imageAlt,
  statusLocked = false,
  statusLockMessage,
  statusWarning,
  onDirtyChange,
}: UserFormProps) {
  const isCreateMode = mode === DATA_FORM_MODES.create;
  const persist = isCreateMode;

  const {
    pwdForm,
    pwdErrors,
    pwdTouched,
    handlePwdChange,
    handlePwdBlur,
    imageInputFlow,
    handleCapture,
    handleUpload,
    validateCreateFields,
    handleUserFormSubmit,
  } = useCreateUserForm({
    onSubmit: (data, extras) => onSubmit(data, extras),
    onClearApiError,
  });

  const handleFormSubmit = (data: UserFormData) => {
    if (isCreateMode) {
      handleUserFormSubmit(data);
      return;
    }
    onSubmit(data, { file: imageInputFlow.imageFile });
  };

  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleDepartmentRolesChange,
    handleBlur,
    handleSubmit,
  } = useUserForm({ initialValues, onSubmit: handleFormSubmit, persist, mode });

  const [pendingDeptId, setPendingDeptId] = useState<string>(() => {
    if (initialValues?.departmentRoles[0]?.departmentId)
      return initialValues.departmentRoles[0].departmentId;
    if (locked && lockedDepartment) return lockedDepartment.value;
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.USER_FORM_PENDING_DEPT) as
        | string
        | undefined;
      if (saved) return saved;
    }
    return "";
  });
  const [pendingRoleId, setPendingRoleId] = useState<string>(() => {
    if (initialValues?.departmentRoles[0]?.roleId)
      return initialValues.departmentRoles[0].roleId;
    if ((roleLocked || locked) && lockedRole) return lockedRole.value;
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.USER_FORM_PENDING_ROLE) as
        | string
        | undefined;
      if (saved) return saved;
    }
    return "";
  });

  useEffect(() => {
    const primary = initialValues?.departmentRoles[0];
    // Only update when initialValues provides actual data, or when locked values change.
    // Don't wipe state when initialValues is undefined (would clear localStorage-restored values).
    if (!primary && !locked) return;
    setPendingDeptId(
      primary?.departmentId ??
        (locked && lockedDepartment ? lockedDepartment.value : ""),
    );
    setPendingRoleId(
      primary?.roleId ??
        ((roleLocked || locked) && lockedRole ? lockedRole.value : ""),
    );
  }, [initialValues, locked, lockedDepartment, roleLocked, lockedRole]);

  useEffect(() => {
    if (!persist) return;
    setFormData(LOCAL_STORAGE_KEYS.USER_FORM_PENDING_DEPT, pendingDeptId);
  }, [persist, pendingDeptId]);

  useEffect(() => {
    if (!persist) return;
    setFormData(LOCAL_STORAGE_KEYS.USER_FORM_PENDING_ROLE, pendingRoleId);
  }, [persist, pendingRoleId]);

  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [deptTouched, setDeptTouched] = useState(false);
  const [roleTouched, setRoleTouched] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const isRoleLocked = roleLocked || locked;

  useEffect(() => {
    if (mode !== DATA_FORM_MODES.create) return;

    const departmentId =
      locked && lockedDepartment ? lockedDepartment.value : pendingDeptId;
    const roleId = isRoleLocked
      ? (lockedRole?.value ?? pendingRoleId)
      : pendingRoleId;

    if (!departmentId || !roleId) return;

    const primary = form.departmentRoles[0];
    if (primary?.departmentId === departmentId && primary?.roleId === roleId) {
      return;
    }

    handleDepartmentRolesChange([
      { departmentId, roleId, departmentName: "", roleName: "" },
    ]);
  }, [
    mode,
    locked,
    lockedDepartment,
    pendingDeptId,
    isRoleLocked,
    lockedRole,
    pendingRoleId,
    form.departmentRoles,
  ]);

  const displayError = apiError ?? formError;
  const displayedImageUrl = imageInputFlow.imagePreviewUrl ?? imageUrl;
  const departmentError =
    (submitAttempted || deptTouched) && !pendingDeptId
      ? validationMessage.required(LOCALE_KEYS.system.user.labels.department)
      : undefined;
  const roleError =
    (submitAttempted || roleTouched) && !pendingRoleId
      ? validationMessage.required(LOCALE_KEYS.system.user.labels.role)
      : undefined;

  const selectedDepartment =
    locked && lockedDepartment
      ? lockedDepartment
      : (departmentOptions.find((o) => o.value === pendingDeptId) ?? null);
  const selectedRole =
    isRoleLocked && lockedRole
      ? lockedRole
      : (roleOptions.find((o) => o.value === pendingRoleId) ?? null);
  const selectedStatus =
    USER_STATUS_OPTIONS.find((o) => o.value === form.userStatus) ?? null;

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  const handleFieldChange =
    (field: keyof UserFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  const handleFormElementSubmit = (e?: SyntheticEvent<HTMLFormElement>) => {
    setSubmitAttempted(true);
    if (isCreateMode) validateCreateFields();
    handleSubmit(e);
  };

  function handleDepartmentChange(option: DepartmentOption | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    const newDeptId = option?.value ?? "";
    const effectiveRoleId = isRoleLocked
      ? (lockedRole?.value ?? pendingRoleId)
      : pendingRoleId;
    setPendingDeptId(newDeptId);
    handleDepartmentRolesChange(
      newDeptId && effectiveRoleId
        ? [
            {
              departmentId: newDeptId,
              roleId: effectiveRoleId,
              departmentName: "",
              roleName: "",
            },
          ]
        : [],
    );
  }

  function handleRoleChange(option: RoleOption | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    const newRoleId = option?.value ?? "";
    setPendingRoleId(newRoleId);
    handleDepartmentRolesChange(
      pendingDeptId && newRoleId
        ? [
            {
              departmentId: pendingDeptId,
              roleId: newRoleId,
              departmentName: "",
              roleName: "",
            },
          ]
        : [],
    );
  }

  function handleStatusChange(option: UserStatusOption | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange("userStatus")({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}
      {statusWarning && (
        <Alert variant={ALERT_VARIANTS.warning}>{statusWarning}</Alert>
      )}

      <form
        onSubmit={handleFormElementSubmit}
        className={styles.form}
        noValidate
      >
        <UserFormFields
          values={form}
          errors={errors}
          touched={touched}
          onChange={handleFieldChange}
          onBlur={handleBlur}
          submitAttempted={submitAttempted}
          displayedImageUrl={displayedImageUrl}
          imageAlt={imageAlt}
          onTakePhoto={imageInputFlow.openImageInput}
          departmentOptions={departmentOptions}
          roleOptions={roleOptions}
          selectedDepartment={selectedDepartment}
          selectedRole={selectedRole}
          locked={locked}
          isRoleLocked={isRoleLocked}
          departmentError={departmentError}
          roleError={roleError}
          onDepartmentChange={handleDepartmentChange}
          onDepartmentBlur={() => setDeptTouched(true)}
          onRoleBlur={() => setRoleTouched(true)}
          onRoleChange={handleRoleChange}
          mode={mode}
          pwdForm={pwdForm}
          pwdErrors={pwdErrors}
          pwdTouched={pwdTouched}
          onPwdChange={handlePwdChange}
          onPwdBlur={handlePwdBlur}
          selectedStatus={selectedStatus}
          onStatusChange={handleStatusChange}
          statusLocked={statusLocked}
          statusLockMessage={statusLockMessage}
          pending={pending}
        />
      </form>

      <ImageInputManager
        flowState={imageInputFlow.flowState}
        onClose={imageInputFlow.close}
        onCapture={handleCapture}
        onUpload={handleUpload}
        onChooseCamera={imageInputFlow.chooseCamera}
        onChooseUpload={imageInputFlow.chooseUpload}
        onSwitchToUpload={imageInputFlow.switchToUpload}
        onSwitchToCamera={imageInputFlow.switchToCamera}
      />
    </>
  );
}
