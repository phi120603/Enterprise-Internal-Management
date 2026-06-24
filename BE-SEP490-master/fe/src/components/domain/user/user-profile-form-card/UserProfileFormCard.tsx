import { type ChangeEvent } from "react";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { LocationPickerFormField } from "@/components/composite/form/location-picker-form-field";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PHONE_DIGITS_PATTERN } from "@/utils";
import { USER_MAX_LENGTH } from "@/entities/user";

export type UserProfileFormFields = {
  userName: string;
  fullName: string;
  email: string;
  phone: string;
  citizenId: string;
  address: string;
};

type UserProfileFormCardProps = {
  form: UserProfileFormFields;
  errors: Partial<Record<keyof UserProfileFormFields, string>>;
  touched: Partial<Record<keyof UserProfileFormFields, boolean>>;
  onChange: (
    field: keyof UserProfileFormFields,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onBlur: (field: keyof UserProfileFormFields) => () => void;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function UserProfileFormCard({
  form,
  errors,
  touched,
  onChange,
  onBlur,
}: UserProfileFormCardProps) {
  return (
    <Card>
      <DetailGrid>
        <FormField
          id="userName"
          label={translateKey(SYSTEM.user.labels.name)}
          value={form.userName}
          onChange={onChange("userName")}
          onBlur={onBlur("userName")}
          error={touched.userName ? errors.userName : undefined}
          maxLength={USER_MAX_LENGTH.userName}
          fullWidth
          required
        />

        <FormField
          id="fullName"
          label={translateKey(SYSTEM.user.labels.fullName)}
          value={form.fullName}
          onChange={onChange("fullName")}
          onBlur={onBlur("fullName")}
          error={touched.fullName ? errors.fullName : undefined}
          maxLength={USER_MAX_LENGTH.fullName}
          fullWidth
          required
        />

        <FormField
          id="email"
          label={translateKey(CK.email)}
          value={form.email}
          onChange={onChange("email")}
          onBlur={onBlur("email")}
          error={touched.email ? errors.email : undefined}
          span={2}
          fullWidth
          required
        />

        <FormField
          id="phone"
          label={translateKey(CK.phone)}
          value={form.phone}
          onChange={onChange("phone")}
          onBlur={onBlur("phone")}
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
          onChange={onChange("citizenId")}
          onBlur={onBlur("citizenId")}
          error={touched.citizenId ? errors.citizenId : undefined}
          maxLength={USER_MAX_LENGTH.citizenId}
          fullWidth
          required
        />

        <LocationPickerFormField
          id="address"
          label={translateKey(SYSTEM.user.labels.address)}
          value={form.address}
          onChange={(value) => {
            onChange("address")({
              target: { value },
            } as ChangeEvent<HTMLInputElement>);
          }}
          onBlur={onBlur("address")}
          error={touched.address ? errors.address : undefined}
          span={2}
          required
        />
      </DetailGrid>
    </Card>
  );
}
