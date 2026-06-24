import { auth } from "./auth";
import { common } from "./common";
import { setting } from "./setting";
import { account } from "./entities/account";
import { planning } from "./entities/planning";
import { accounting } from "./entities/accounting";
import { application } from "./entities/application";
import { bod } from "./entities/bod";
import { system } from "./entities/system";
import { inventory } from "./entities/inventory";
import { rd } from "./entities/rd";
import { tag } from "./entities/tag";
import { messages } from "./messages";
import { routes } from "./routes";
import { sidebar } from "./sidebar";
import { sort } from "./sort";

export const en = {
  account,
  planning,
  accounting,
  application,
  bod,
  auth,
  common,
  system,
  inventory,
  messages,
  rd,
  sidebar,
  routes,
  sort,
  tag,
  setting,
} as const;
