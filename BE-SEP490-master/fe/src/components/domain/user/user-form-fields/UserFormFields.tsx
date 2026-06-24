import styles from "./UserFormFields.module.css";
import { type ChangeEvent } from "react";
import { type UserFormData, USER_MAX_LENGTH } from "@/entities/user";
import { USER_STATUS, type UserStatus } from "@/entities/user/user.model";
import { USER_UI_STATUS } from "@/entities/user/user.ui";
import { type FieldErrors, type FieldTouched, DATA_FORM_MODES } from "@/types";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { LocationPickerFormField } from "@/components/composite/form/location-picker-form-field";
import { PasswordInput } from "@/components/composite/form/password-input/PasswordInput";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { ImageCaptureCard } from "@/components/composite/image-capture-card";
import { type SelectOption } from "@/components/composite/select-field";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PHONE_DIGITS_PATTERN } from "@/utils";
import { type PasswordFormFields } from "@/features/system/hooks/user/useCreateUserForm";

type PasswordErrors = Partial<Record<keyof PasswordFormFields, string>>;
type PasswordTouched = Partial<Record<keyof PasswordFormFields, boolean>>;

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;
const AK = LOCALE_KEYS.auth;

type UserStatusOption = SelectOption<UserStatus>;

const USER_STATUS_OPTIONS: UserStatusOption[] = [
  { value: USER_STATUS.active, label: USER_UI_STATUS.active },
  { value: USER_STATUS.disabled, label: USER_UI_STATUS.disabled },
];

export type UserFormFieldsProps = {
  /** Core form state */
  values: UserFormData;
  errors: FieldErrors<UserFormData>;
  touched: FieldTouched<UserFormData>;
  onChange: (
    field: keyof UserFormData,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onBlur: (field: keyof UserFormData) => () => void;
  submitAttempted?: boolean;

  /** Image section */
  displayedImageUrl?: string;
  imageAlt?: string;
  onTakePhoto?: () => void;

  /** Department / role selection */
  departmentOptions: SelectOption<string>[];
  roleOptions: SelectOption<string>[];
  selectedDepartment: SelectOption<string> | null;
  selectedRole: SelectOption<string> | null;
  locked?: boolean;
  isRoleLocked?: boolean;
  departmentError?: string;
  roleError?: string;
  onDepartmentChange: (option: SelectOption<string> | null) => void;
  onDepartmentBlur?: () => void;
  onRoleChange: (option: SelectOption<string> | null) => void;
  onRoleBlur?: () => void;

  /** Mode */
  mode?: string;

  /** Password fields (create mode only) */
  pwdForm?: PasswordFormFields;
  pwdErrors?: PasswordErrors;
  pwdTouched?: PasswordTouched;
  onPwdChange?: (
    field: keyof PasswordFormFields,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onPwdBlur?: (field: keyof PasswordFormFields) => () => void;

  /** Status field (update mode only) */
  selectedStatus: UserStatusOption | null;
  onStatusChange: (option: UserStatusOption | null) => void;
  statusLocked?: boolean;
  statusLockMessage?: string;

  /** Submit button */
  pending?: boolean;
};

const USER_NAME_FIELD = "userName" as const;
const FULL_NAME_FIELD = "fullName" as const;
const CITIZEN_ID_FIELD = "citizenId" as const;
const EMAIL_FIELD = "email" as const;
const PHONE_FIELD = "phone" as const;
const ADDRESS_FIELD = "address" as const;
const DEPARTMENT_ROLES_FIELD = "departmentRoles" as const;
const USER_STATUS_FIELD = "userStatus" as const;

export function UserFormFields({
  values,
  errors,
  touched,
  onChange,
  onBlur,
  submitAttempted = false,
  displayedImageUrl,
  imageAlt,
  onTakePhoto,
  departmentOptions,
  roleOptions,
  selectedDepartment,
  selectedRole,
  locked = false,
  isRoleLocked = false,
  departmentError,
  roleError,
  onDepartmentChange,
  onDepartmentBlur,
  onRoleChange,
  onRoleBlur,
  mode,
  pwdForm,
  pwdErrors,
  pwdTouched,
  onPwdChange,
  onPwdBlur,
  selectedStatus,
  onStatusChange,
  statusLocked = false,
  statusLockMessage,
  pending = false,
}: UserFormFieldsProps) {
  const isCreateMode = mode === DATA_FORM_MODES.create;
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  return (
    <>
      <SplitRow>
        <SplitLeft>
          <Card>
            <DetailGrid>
              <FormField
                id={USER_NAME_FIELD}
                label={translateKey(SYSTEM.user.labels.name)}
                value={values.userName}
                onChange={onChange(USER_NAME_FIELD)}
                onBlur={onBlur(USER_NAME_FIELD)}
                error={
                  submitAttempted || touched.userName
                    ? errors.userName
                    : undefined
                }
                maxLength={USER_MAX_LENGTH.userName}
                fullWidth
                required
              />

              <FormField
                id={FULL_NAME_FIELD}
                label={translateKey(SYSTEM.user.labels.fullName)}
                value={values.fullName}
                onChange={onChange(FULL_NAME_FIELD)}
                onBlur={onBlur(FULL_NAME_FIELD)}
                error={
                  submitAttempted || touched.fullName
                    ? errors.fullName
                    : undefined
                }
                maxLength={USER_MAX_LENGTH.fullName}
                fullWidth
                required
              />

              <FormField
                id={EMAIL_FIELD}
                label={translateKey(CK.email)}
                value={values.email}
                onChange={onChange(EMAIL_FIELD)}
                onBlur={onBlur(EMAIL_FIELD)}
                error={
                  submitAttempted || touched.email ? errors.email : undefined
                }
                maxLength={USER_MAX_LENGTH.email}
                span={2}
                fullWidth
                required
              />

              <FormField
                id={PHONE_FIELD}
                label={translateKey(CK.phone)}
                value={values.phone}
                onChange={onChange(PHONE_FIELD)}
                onBlur={onBlur(PHONE_FIELD)}
                error={
                  submitAttempted || touched.phone ? errors.phone : undefined
                }
                type="tel"
                inputMode="numeric"
                pattern={PHONE_DIGITS_PATTERN}
                maxLength={USER_MAX_LENGTH.phone}
                fullWidth
                required
              />

              <FormField
                id={CITIZEN_ID_FIELD}
                label={translateKey(SYSTEM.user.labels.citizenId)}
                value={values.citizenId}
                onChange={onChange(CITIZEN_ID_FIELD)}
                onBlur={onBlur(CITIZEN_ID_FIELD)}
                error={
                  submitAttempted || touched.citizenId
                    ? errors.citizenId
                    : undefined
                }
                maxLength={USER_MAX_LENGTH.citizenId}
                fullWidth
                required
              />

              <LocationPickerFormField
                id={ADDRESS_FIELD}
                label={translateKey(CK.address)}
                value={values.address}
                onChange={(value) =>
                  onChange(ADDRESS_FIELD)({
                    target: { value },
                  } as ChangeEvent<HTMLInputElement>)
                }
                onBlur={onBlur(ADDRESS_FIELD)}
                error={
                  submitAttempted || touched.address
                    ? errors.address
                    : undefined
                }
                span={2}
                required
              />
            </DetailGrid>
          </Card>
        </SplitLeft>
        <SplitRight>
          <ImageCaptureCard
            src={displayedImageUrl}
            alt={imageAlt}
            onTakePhoto={onTakePhoto}
          />
        </SplitRight>
      </SplitRow>

      <SplitRow>
        <SplitLeft>
          <Card>
            <DetailGrid>
              <SelectFormField<string>
                id="departmentId"
                label={translateKey(SYSTEM.user.labels.department)}
                options={departmentOptions}
                value={selectedDepartment}
                onChange={locked ? undefined : onDepartmentChange}
                error={departmentError}
                selectProps={{
                  onBlur: onDepartmentBlur ?? onBlur(DEPARTMENT_ROLES_FIELD),
                  placeholder: translateKey(
                    SYSTEM.user.labels.selectDepartmentPlaceholder,
                  ),
                  noOptionsMessage: () =>
                    translateKey(SYSTEM.user.labels.noDepartmentOptions),
                  isDisabled: locked,
                }}
                fullWidth
                required
              />

              <SelectFormField<string>
                id="roleId"
                label={translateKey(SYSTEM.user.labels.role)}
                options={roleOptions}
                value={selectedRole}
                onChange={isRoleLocked ? undefined : onRoleChange}
                error={roleError}
                selectProps={{
                  onBlur: onRoleBlur ?? onBlur(DEPARTMENT_ROLES_FIELD),
                  placeholder: translateKey(
                    SYSTEM.user.labels.selectRolePlaceholder,
                  ),
                  noOptionsMessage: () =>
                    translateKey(SYSTEM.user.labels.noRoleOptions),
                  isDisabled: isRoleLocked,
                }}
                fullWidth
                required
              />
            </DetailGrid>
          </Card>
        </SplitLeft>
      </SplitRow>

      {isCreateMode && pwdForm && onPwdChange && onPwdBlur && (
        <SplitRow>
          <SplitLeft>
            <Card>
              <DetailGrid>
                <FormField
                  id="password"
                  label={translateKey(AK.passwordLabel)}
                  placeholder={translateKey(AK.passwordPlaceholder)}
                  value={pwdForm.password}
                  onChange={onPwdChange("password")}
                  onBlur={onPwdBlur("password")}
                  error={
                    submitAttempted || pwdTouched?.password
                      ? pwdErrors?.password
                      : undefined
                  }
                  inputComponent={PasswordInput}
                  autoComplete="new-password"
                  fullWidth
                  required
                />

                <FormField
                  id="confirmPassword"
                  label={translateKey(AK.confirmPasswordLabel)}
                  placeholder={translateKey(AK.confirmPasswordPlaceholder)}
                  value={pwdForm.confirmPassword}
                  onChange={onPwdChange("confirmPassword")}
                  onBlur={onPwdBlur("confirmPassword")}
                  error={
                    submitAttempted || pwdTouched?.confirmPassword
                      ? pwdErrors?.confirmPassword
                      : undefined
                  }
                  inputComponent={PasswordInput}
                  autoComplete="new-password"
                  fullWidth
                  required
                />
              </DetailGrid>
            </Card>
          </SplitLeft>
        </SplitRow>
      )}

      {isUpdateMode && (
        <SplitRow>
          <SplitLeft>
            <Card>
              <DetailGrid>
                <SelectFormField<UserStatus>
                  id={USER_STATUS_FIELD}
                  label={translateKey(SYSTEM.user.labels.status)}
                  options={USER_STATUS_OPTIONS}
                  value={selectedStatus}
                  onChange={onStatusChange}
                  error={
                    submitAttempted || touched.userStatus
                      ? errors.userStatus
                      : undefined
                  }
                  selectProps={{
                    onBlur: onBlur(USER_STATUS_FIELD),
                    isDisabled: statusLocked,
                  }}
                  fullWidth
                  required
                />
                {statusLockMessage && (
                  <Alert variant={ALERT_VARIANTS.warning}>
                    {statusLockMessage}
                  </Alert>
                )}
              </DetailGrid>
            </Card>
          </SplitLeft>
        </SplitRow>
      )}

      <SplitRow>
        <SplitLeft>
          <div className={styles.submitSection}>
            <SubmitActionButton loading={pending}>
              {translateKey(CK.save)}
            </SubmitActionButton>
          </div>
        </SplitLeft>
      </SplitRow>
    </>
  );
}
