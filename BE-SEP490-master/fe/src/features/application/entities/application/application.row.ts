import {
  APPLICATION_UI_STATUS,
  APPLICATION_UI_TYPE,
  type ApplicationUiStatus,
  type ApplicationUiType,
} from "./application.ui";

export type ApplicationRow = {
  title: string;
  creator: string;
  type: ApplicationUiType;
  status: ApplicationUiStatus;
  createdAt: string;
};

export const EMPTY_APPLICATION_ROW: ApplicationRow = {
  title: "",
  creator: "",
  type: APPLICATION_UI_TYPE.proposal,
  status: APPLICATION_UI_STATUS.pending,
  createdAt: "",
};

export const APPLICATION_ROW_FIELDS: (keyof ApplicationRow)[] = [
  "title",
  "creator",
  "type",
  "status",
  "createdAt",
];
