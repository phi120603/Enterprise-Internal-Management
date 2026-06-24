import { type UIMatch } from "react-router-dom";

export type RouteTitle = string | ((match: UIMatch) => string);

export type RouteHandle = {
  title?: RouteTitle;
};
