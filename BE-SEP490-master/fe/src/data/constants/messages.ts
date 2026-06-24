import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const mt = (key: string) => translateKey(key);

const K = LOCALE_KEYS.messages;

export const MESSAGES = {
  auth: {
    get noPermission() {
      return mt(K.auth.noPermission);
    },
    get loginRequiredTitle() {
      return mt(K.auth.loginRequiredTitle);
    },
    get loginRequired() {
      return mt(K.auth.loginRequired);
    },
    get sessionExpired() {
      return mt(K.auth.sessionExpired);
    },
    get logoutConfirmTitle() {
      return mt(K.auth.logoutConfirmTitle);
    },
    get logoutConfirmMessage() {
      return mt(K.auth.logoutConfirmMessage);
    },
    get logoutAction() {
      return mt(K.auth.logoutAction);
    },
  },

  system: {
    get backToHome() {
      return mt(K.system.backToHome);
    },
    get reloadPage() {
      return mt(K.system.reloadPage);
    },
    get dismiss() {
      return mt(K.system.dismiss);
    },
    get cancel() {
      return mt(K.system.cancel);
    },
    get confirm() {
      return mt(K.system.confirm);
    },
    get deleteAction() {
      return mt(K.system.deleteAction);
    },

    unauthorized: {
      get heading() {
        return mt(K.system.unauthorized.heading);
      },
      get description() {
        return mt(K.system.unauthorized.description);
      },
    },

    forbidden: {
      get heading() {
        return mt(K.system.forbidden.heading);
      },
      get description() {
        return mt(K.system.forbidden.description);
      },
    },

    notFound: {
      get heading() {
        return mt(K.system.notFound.heading);
      },
      get description() {
        return mt(K.system.notFound.description);
      },
    },

    serverError: {
      get heading() {
        return mt(K.system.serverError.heading);
      },
      get description() {
        return mt(K.system.serverError.description);
      },
    },
  },

  navigation: {
    get backToOverview() {
      return mt(K.navigation.backToOverview);
    },
    get backToLogin() {
      return mt(K.navigation.backToLogin);
    },
    get leaveWarningTitle() {
      return mt(K.navigation.leaveWarningTitle);
    },
    get leaveWarningMessage() {
      return mt(K.navigation.leaveWarningMessage);
    },
    get leaveAction() {
      return mt(K.navigation.leaveAction);
    },

    backToList: {
      get sketch() {
        return mt(K.navigation.backToList.sketch);
      },
      get draft() {
        return mt(K.navigation.backToList.draft);
      },
      get home() {
        return mt(K.navigation.backToList.home);
      },
      get collection() {
        return mt(K.navigation.backToList.collection);
      },
      get fabric() {
        return mt(K.navigation.backToList.fabric);
      },
      get record() {
        return mt(K.navigation.backToList.record);
      },
      get user() {
        return mt(K.navigation.backToList.user);
      },
      get department() {
        return mt(K.navigation.backToList.department);
      },
      get unc() {
        return mt(K.navigation.backToList.unc);
      },
      get invoice() {
        return mt(K.navigation.backToList.invoice);
      },
      get plan() {
        return mt(K.navigation.backToList.plan);
      },
      get project() {
        return mt(K.navigation.backToList.project);
      },
      get application() {
        return mt(K.navigation.backToList.application);
      },
      get proposal() {
        return mt(K.navigation.backToList.proposal);
      },
      get qc() {
        return mt(K.navigation.backToList.qc);
      },
      get hardGrn() {
        return mt(K.navigation.backToList.hardGrn);
      },
      get replacementOrder() {
        return mt(K.navigation.backToList.replacementOrder);
      },
      get vendor() {
        return mt(K.navigation.backToList.vendor);
      },
      get warehouse() {
        return mt(K.navigation.backToList.warehouse);
      },
      get item() {
        return mt(K.navigation.backToList.item);
      },
      get softGrn() {
        return mt(K.navigation.backToList.softGrn);
      },
      get outboundNote() {
        return mt(K.navigation.backToList.outboundNote);
      },
    },

    backToDetail: {
      get proposal() {
        return mt(K.navigation.backToDetail.proposal);
      },
      get sketch() {
        return mt(K.navigation.backToDetail.sketch);
      },
      get record() {
        return mt(K.navigation.backToDetail.record);
      },
      get softGrn() {
        return mt(K.navigation.backToDetail.softGrn);
      },
      get draft() {
        return mt(K.navigation.backToDetail.draft);
      },
      get collection() {
        return mt(K.navigation.backToDetail.collection);
      },
      get fabric() {
        return mt(K.navigation.backToDetail.fabric);
      },
      get user() {
        return mt(K.navigation.backToDetail.user);
      },
      get department() {
        return mt(K.navigation.backToDetail.department);
      },
      get unc() {
        return mt(K.navigation.backToDetail.unc);
      },
      get invoice() {
        return mt(K.navigation.backToDetail.invoice);
      },
      get plan() {
        return mt(K.navigation.backToDetail.plan);
      },
      get project() {
        return mt(K.navigation.backToDetail.project);
      },
      get replacementOrder() {
        return mt(K.navigation.backToDetail.replacementOrder);
      },
      get vendor() {
        return mt(K.navigation.backToDetail.vendor);
      },
      get warehouse() {
        return mt(K.navigation.backToDetail.warehouse);
      },
      get item() {
        return mt(K.navigation.backToDetail.item);
      },
      get outboundNote() {
        return mt(K.navigation.backToDetail.outboundNote);
      },
    },
    backToCreate: {
      get record() {
        return mt(K.navigation.backToCreate.record);
      },
      get softGrn() {
        return mt(K.navigation.backToCreate.softGrn);
      },
    },
    backToUpdate: {
      get softGrn() {
        return mt(K.navigation.backToUpdate.softGrn);
      },
    },
  },
} as const;
