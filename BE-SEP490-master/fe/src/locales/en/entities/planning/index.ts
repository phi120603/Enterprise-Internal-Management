import { plan } from "./plan";
import { phase } from "./phase";
import { project } from "./project";
import { task } from "./task";
import { execution } from "./execution";

export const planning = {
  plan,
  phase,
  project,
  task,
  execution,
} as const;
