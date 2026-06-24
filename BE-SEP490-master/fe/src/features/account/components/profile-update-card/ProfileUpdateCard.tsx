import { useState, useEffect, useMemo, type ChangeEvent } from "react";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { LocationPickerFormField } from "@/components/composite/form/location-picker-form-field";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { ImageCaptureCard } from "@/components/composite/image-capture-card";
import { translateKey, Toast } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type UserDetailDomain } from "@/entities/user";
import { type UserUpdateProfileDto } from "@/entities/user";
import { useUpdateProfileMutation } from "@/features/account/hooks/profile";
import { useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";
import { PHONE_DIGITS_PATTERN, validateFields } from "@/utils";
import {
  validateUserName,
  validateFullName,
  validateCitizenId,
  validateEmail,
  validatePhone,
  validateAddress,
} from "@/features/system/utils/validation/userValidation";
import styles from "./ProfileUpdateCard.module.css";

type ProfileFormState = {
  userName: string;
  fullName: string;
  email: string;
  phone: string;
  citizenId: string;
  address: string;
};

type ProfileUpdateCardProps = {
  profile: UserDetailDomain | null;
  loading: boolean;
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

const profileValidators = {
  userName: validateUserName,
  fullName: validateFullName,
  email: validateEmail,
  phone: validatePhone,
  citizenId: validateCitizenId,
  address: validateAddress,
};

function domainToForm(profile: UserDetailDomain): ProfileFormState {
  return {
    userName: profile.userName,
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    citizenId: profile.citizenId,
    address: profile.address,
  };
}

export function ProfileUpdateCard({
  profile,
  loading,
  onDirtyChange,
}: ProfileUpdateCardProps) {
  const [form, setForm] = useState<ProfileFormState>({
    userName: "",
    fullName: "",
    email: "",
    phone: "",
    citizenId: "",
    address: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProfileFormState, string>>
  >({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ProfileFormState, boolean>>
  >({});
  const [apiError, setApiError] = useState<string | undefined>();

  const mutation = useUpdateProfileMutation();
  const {
    imageFile,
    imagePreviewUrl,
    hasNewImage,
    flowState,
    openImageInput,
    handleCapture,
    handleUpload,
    chooseCamera,
    chooseUpload,
    switchToCamera,
    switchToUpload,
    close: closeImageInput,
  } = useImageInputFlow();

  const initialForm = useMemo(
    () => (profile ? domainToForm(profile) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      profile?.userName,
      profile?.fullName,
      profile?.email,
      profile?.phone,
      profile?.citizenId,
      profile?.address,
    ],
  );

  const isDirty = useMemo(() => {
    if (hasNewImage) return true;
    if (!initialForm) return false;
    return (Object.keys(form) as (keyof ProfileFormState)[]).some(
      (k) => form[k] !== initialForm[k],
    );
  }, [form, initialForm, hasNewImage]);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    if (profile) {
      setForm(domainToForm(profile));
    }
  }, [profile]);

  const handleChange =
    (field: keyof ProfileFormState) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setApiError(undefined);
      const next = { ...form, [field]: e.target.value };
      setForm(next);
      if (touched[field]) {
        setErrors(validateFields(next, profileValidators));
      }
    };

  const handleBlur = (field: keyof ProfileFormState) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateFields(form, profileValidators));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateFields(form, profileValidators);
    setErrors(nextErrors);
    const allTouched = Object.fromEntries(
      Object.keys(form).map((k) => [k, true]),
    ) as Record<keyof ProfileFormState, boolean>;
    setTouched(allTouched);

    if (Object.keys(nextErrors).length > 0) return;

    setApiError(undefined);
    try {
      const dto: UserUpdateProfileDto = {
        userName: form.userName,
        fullName: form.fullName,
        citizenId: form.citizenId,
        email: form.email,
        phoneNumber: form.phone,
        address: form.address,
      };
      await mutation.mutateAsync({
        data: dto,
        file: imageFile,
      });
      Toast.success(translateKey(CK.updateSuccess));
    } catch {
      setApiError(translateKey(CK.unexpectedError));
    }
  };

  if (loading) return null;

  return (
    <>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}

        <SplitRow>
          <SplitLeft>
            <Card height={CARD_HEIGHT.full}>
              <DetailGrid>
                <FormField
                  id="userName"
                  label={translateKey(SYSTEM.user.labels.name)}
                  value={form.userName}
                  onChange={handleChange("userName")}
                  onBlur={handleBlur("userName")}
                  error={touched.userName ? errors.userName : undefined}
                  fullWidth
                  required
                />

                <FormField
                  id="fullName"
                  label={translateKey(SYSTEM.user.labels.fullName)}
                  value={form.fullName}
                  onChange={handleChange("fullName")}
                  onBlur={handleBlur("fullName")}
                  error={touched.fullName ? errors.fullName : undefined}
                  fullWidth
                  required
                />

                <FormField
                  id="email"
                  label={translateKey(CK.email)}
                  value={form.email}
                  onChange={handleChange("email")}
                  onBlur={handleBlur("email")}
                  error={touched.email ? errors.email : undefined}
                  span={2}
                  fullWidth
                  required
                />

                <FormField
                  id="phone"
                  label={translateKey(CK.phone)}
                  value={form.phone}
                  onChange={handleChange("phone")}
                  onBlur={handleBlur("phone")}
                  error={touched.phone ? errors.phone : undefined}
                  type="tel"
                  inputMode="numeric"
                  pattern={PHONE_DIGITS_PATTERN}
                  fullWidth
                  required
                />

                <FormField
                  id="citizenId"
                  label={translateKey(SYSTEM.user.labels.citizenId)}
                  value={form.citizenId}
                  onChange={handleChange("citizenId")}
                  onBlur={handleBlur("citizenId")}
                  error={touched.citizenId ? errors.citizenId : undefined}
                  fullWidth
                  required
                />

                <LocationPickerFormField
                  id="address"
                  label={translateKey(CK.address)}
                  value={form.address}
                  onChange={(value) => {
                    setApiError(undefined);
                    handleChange("address")({
                      target: { value },
                    } as ChangeEvent<HTMLInputElement>);
                  }}
                  onBlur={handleBlur("address")}
                  error={touched.address ? errors.address : undefined}
                  span={2}
                  required
                />
              </DetailGrid>
            </Card>
          </SplitLeft>

          {profile && (
            <SplitRight>
              <ImageCaptureCard
                src={imagePreviewUrl ?? profile.imageUrl ?? undefined}
                onTakePhoto={openImageInput}
              />
            </SplitRight>
          )}
        </SplitRow>

        <div className={styles.submitRow}>
          {isDirty && (
            <SubmitActionButton loading={mutation.isPending}>
              {translateKey(CK.save)}
            </SubmitActionButton>
          )}
        </div>
      </form>

      <ImageInputManager
        flowState={flowState}
        onClose={closeImageInput}
        onCapture={handleCapture}
        onUpload={handleUpload}
        onChooseCamera={chooseCamera}
        onChooseUpload={chooseUpload}
        onSwitchToUpload={switchToUpload}
        onSwitchToCamera={switchToCamera}
      />
    </>
  );
}
