import { TOAST_POSITION } from "@/data/constants/ui/toast";

export const APP_CONFIG = {
  appDefaultName: "CYM Group",

  ui: {
    loading: {
      // Show the loading overlay if a route change takes longer than this threshold (in milliseconds). Setting this to 0 will show the overlay immediately on route changes.
      showDelayMs: 100,

      // Minimum time the overlay stays visible once shown. 0 = hide as soon as the lazy chunk is ready (faster perceived navigation).
      mainMinVisibleMs: 0,
    },

    loadingBar: {
      // Progress behavior
      startPercent: 25,
      maxBeforeComplete: 90,

      // Animation speed
      tickIntervalMs: 200,
      incrementMin: 2,
      incrementMax: 8,

      // Visibility timing
      minVisibleMs: 300,
    },

    richTextarea: {
      // When true, the formatting toolbar is hidden and the value is always returned as plain text (HTML tags stripped).
      plainText: false,

      // When true, spell checking is disabled in the editor.
      disableSpellcheck: true,
    },

    fabric: {
      // Number of decimal places to display for fabric quantities in the UI.
      quantityDecimalPlaces: 3,
    },

    date: {
      // Central switch to keep calendar/date UI consistent across machines.
      forceVietnameseLocale: true,

      // Locale tag used for browser date-input hints and formatting helpers.
      localeTag: "vi-VN",

      // First day of week used in shared DayPicker components.
      weekStartsOn: 1,
    },

    number: {
      // Number of decimal places to display for percentage values in the UI.s
      roundToDecimalPlaces: 2,
    },

    toast: {
      // Duration in milliseconds before a toast auto-closes. Set to false to disable auto-close.
      autoCloseDurationMs: 10000,

      // Position of the toast container on screen.
      position: TOAST_POSITION.bottomRight,

      // Pause the auto-close timer when the user hovers over a toast.
      pauseOnHover: true,

      // Allow toasts to be dismissed by dragging.
      draggable: true,

      // Show the most recently triggered toast on top.
      newestOnTop: true,
    },

    accordion: {
      // Default open state for the sample section in inventory item detail.
      itemDetailSampleDefaultOpen: false,

      // Default open state for sketch section on application record detail page.
      recordDetailSketchDefaultOpen: false,

      // Default open state for sketch section on create record page.
      recordCreateSketchDefaultOpen: false,

      // Default open state for sketch section on application soft-GRN detail page.
      softGrnDetailSketchDefaultOpen: false,

      // Default open state for sketch section on create soft-GRN page.
      softGrnCreateSketchDefaultOpen: false,

      // Default open state for sketch section on update soft-GRN page.
      softGrnUpdateSketchDefaultOpen: false,

      // Default open state for sketch section on outbound note form (create/update).
      outboundNoteFormSketchDefaultOpen: false,
    },
  },

  api: {
    // API_ROUTES already includes the /api prefix, so the client base URL stays empty.
    baseUrl: import.meta.env.VITE_API_BASE_URL || "",

    // How often (in milliseconds) the notification dropdown polls for new unread notifications.
    // 30 000 (30s) is a safe default — lower values increase server load proportionally to the number of online users.
    notificationPollingIntervalMs: 30_000,

    // How often (in milliseconds) the /me profile endpoint is re-fetched.
    // Keeps sidebar permission checks and user data fresh without hammering the server.
    profilePollingIntervalMs: 5 * 60 * 1000,

    // Maximum number of notifications shown in the dropdown. Matches the default page size of the notification list page
    // so that dropdown items are always navigable via the redirect+focus flow.
    notificationDropdownMaxItems: 10,
  },

  features: {
    // These flags are intended to be controlled directly in source so app behavior is explicit.
    useMock: false,

    // `useReactQueryDevtools` can be enabled to assist with debugging React Query state during development.
    useReactQueryDevtools: false,

    // `useAutoApplyFilters` and `useAutoApplySorts` can be used to control whether filters and sorts are applied immediately as the user changes them, or if they require an explicit action (like clicking an "Apply" button).
    useAutoApplyFilters: false,
    useAutoApplySorts: false,

    // `enableGlobalForbiddenHandling` can be used to toggle global handling of 403 Forbidden responses from the API, which might involve showing a specific message or redirecting the user. This is useful for development and can be disabled if you want to handle forbidden responses on a case-by-case basis in your components.
    enableGlobalForbiddenHandling: true,

    // When true, the frontend fetches the full list from the backend and handles filtering, sorting, and
    // pagination itself (slow for large datasets). When false, params are sent to the API and only one page
    // is returned with `total` for pagination (see PageListResponse on the backend).
    clientSideQuery: true,
  },

  query: {
    // These capabilities flags can be used to enable or disable certain query features across the app, such as pagination, filters, and sorts. This allows for flexible configuration of how data fetching and state management behave in different environments or stages of development.
    capabilities: {
      pagination: true,
      filters: true,
      sorts: true,
    },
  },

  map: {
    // Default map center coordinates (Hanoi, Vietnam)
    defaultCenter: { lat: 21.0285, lng: 105.8542 },
    defaultZoom: 13,
  },

  home: {
    // Maximum number of items shown in each home-page carousel (drafts, sketches, items).
    carouselLatestMax: 7,
    // Maximum number of applications shown in each home-page mini-list (latest & pending review).
    latestMax: 7,
  },

  imageUpload: {
    // Accepted MIME types for image file uploads. Change this list to restrict or extend supported formats.
    acceptedMimeTypes: ["image/jpeg", "image/png", "image/gif", "image/webp"],

    // Maximum allowed file size in bytes. Default: 5 MB (5 * 1024 * 1024).
    maxFileSizeBytes: 5 * 1024 * 1024,
  },

  prototype: {
    // When true, all bulk create buttons (AddBulkDataButton) are hidden across every list page.
    // Useful for prototype/demo environments where bulk creation workflows are not yet exposed.
    hideBulkCreate: true,
    // When true, the create warehouse button is hidden on the warehouse list page.
    hideCreateWarehouse: true,
    // When true, the edit (update) button is hidden on the warehouse detail page.
    hideUpdateWarehouse: false,
  },
} as const;
