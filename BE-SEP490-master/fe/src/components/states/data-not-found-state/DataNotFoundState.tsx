import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type DataNotFoundStateProps = {
  message?: string;
};

export function DataNotFoundState({ message }: DataNotFoundStateProps) {
  return <div>{message ?? translateKey(LOCALE_KEYS.common.dataNotFound)}</div>;
}
