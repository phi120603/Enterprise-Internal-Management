import { NavigateBack } from "../../composite/navigate-back";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type InvalidIdStateProps = {
  backHref: string;
  backText?: string;
  message?: string;
};

export function InvalidIdState({
  backHref,
  backText = translateKey(LOCALE_KEYS.common.backAction),
  message = translateKey(LOCALE_KEYS.common.invalidId),
}: InvalidIdStateProps) {
  return (
    <>
      <div>{message}</div>
      <NavigateBack backHref={backHref} backText={backText} />
    </>
  );
}
