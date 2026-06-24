import { type PlanTableUi } from "../plan";
import {
  type ProjectDetailPermsDomain,
  type ProjectTablePermsDomain,
} from "./project.model";

type ProjectBaseUi = {
  id: string;
  name: string;
  createdTime: string;
  description: string;
};

export type ProjectTableUi = ProjectBaseUi & {
  planCount: string;
};

export type ProjectDetailUi = ProjectBaseUi & {
  plans: PlanTableUi[];
};

export type ProjectTableResponseUi = {
  projectList: ProjectTableUi[];
  perms: ProjectTablePermsDomain;
};

export type ProjectDetailResponseUi = {
  project: ProjectDetailUi;
  perms: ProjectDetailPermsDomain;
};
