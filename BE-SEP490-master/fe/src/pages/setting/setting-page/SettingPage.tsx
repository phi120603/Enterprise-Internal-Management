import { useAppSetting } from "@/features/account/hooks/setting";
import { useMyProfile } from "@/features/account/hooks";
import {
  ProfileUpdateCard,
  ChangePasswordCard,
} from "@/features/account/components";
import {
  SelectFormField,
  SELECT_FORM_FIELD_LABEL_LAYOUTS,
} from "@/components/composite/form/select-form-field";
import { LOCALE_KEYS } from "@/locales";
import { translateKey, type Locale } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { useNavigationBlocker } from "@/hooks/ui";
import { useSettingLabelLeft } from "@/hooks/ui";
import { useState, useCallback, useRef } from "react";
import { SettingSaveButton } from "./setting-save-button";
import styles from "./SettingPage.module.css";

const LOCALE_OPTIONS = [
  { value: "en" as Locale, label: "English" },
  { value: "vi" as Locale, label: "Tiếng Việt" },
];

const SK = LOCALE_KEYS.setting;

export function SettingPage() {
  const appSetting = useAppSetting();
  const isLabelLeft = useSettingLabelLeft();
  const { profile, loading: profileLoading } = useMyProfile();
  const [profileDirty, setProfileDirty] = useState(false);
  const [passwordDirty, setPasswordDirty] = useState(false);
  const isSavingAppSettingRef = useRef(false);

  const handleProfileDirtyChange = useCallback(
    (dirty: boolean) => setProfileDirty(dirty),
    [],
  );
  const handlePasswordDirtyChange = useCallback(
    (dirty: boolean) => setPasswordDirty(dirty),
    [],
  );

  const handleAppSettingSave = useCallback(() => {
    isSavingAppSettingRef.current = true;
    appSetting.save();
  }, [appSetting]);

  useNavigationBlocker({
    when: () =>
      (!isSavingAppSettingRef.current && appSetting.isDirty) ||
      profileDirty ||
      passwordDirty,
  });

  const selectedOption =
    LOCALE_OPTIONS.find((opt) => opt.value === appSetting.draft.locale) ?? null;

  return (
    <section className={styles.page}>
      <PageTitle
        title={translateKey(SK.title)}
        backText={MESSAGES.navigation.backToOverview}
        backHref={ROUTES.home.path}
      />

      <Card title={translateKey(SK.appSectionTitle)} className={styles.card}>
        <Divider />

        <SelectFormField
          id="language"
          label={translateKey(SK.language)}
          subText={translateKey(SK.languageSubText)}
          labelLayout={
            isLabelLeft
              ? SELECT_FORM_FIELD_LABEL_LAYOUTS.left
              : SELECT_FORM_FIELD_LABEL_LAYOUTS.above
          }
          labelClassName={isLabelLeft ? styles.fieldLabel : undefined}
          options={LOCALE_OPTIONS}
          value={selectedOption}
          onChange={(opt) => {
            if (opt)
              appSetting.updateField(
                "locale",
                (opt as (typeof LOCALE_OPTIONS)[number]).value,
              );
          }}
        />

        {appSetting.isDirty && (
          <div className={styles.actions}>
            <SettingSaveButton onClick={handleAppSettingSave} />
          </div>
        )}
      </Card>

      <Card
        title={translateKey(SK.accountSectionTitle)}
        className={styles.card}
      >
        <Divider />
        <ProfileUpdateCard
          profile={profile}
          loading={profileLoading}
          onDirtyChange={handleProfileDirtyChange}
        />
        <Divider />
        <ChangePasswordCard onDirtyChange={handlePasswordDirtyChange} />
      </Card>
    </section>
  );
}
