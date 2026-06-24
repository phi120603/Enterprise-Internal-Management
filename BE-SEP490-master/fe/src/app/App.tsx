import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { AppProviders } from "./providers";
import { LOADING_MODE, LoadingState } from "@/components/states/loading-state";

export function App() {
  return (
    <AppProviders>
      <Suspense fallback={<LoadingState mode={LOADING_MODE.fullScreen} />}>
        <RouterProvider router={router} />
      </Suspense>
    </AppProviders>
  );
}
