import "react-router-dom";

declare module "react-router-dom" {
  interface UIMatch {
    handle?: {
      title?: string;
    };
  }
}
