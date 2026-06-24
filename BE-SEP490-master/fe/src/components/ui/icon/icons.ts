import Profile from "@/assets/icons/navbar/profile.svg?react";
import DarkTheme from "@/assets/icons/navbar/dark-theme.svg?react";
import LightTheme from "@/assets/icons/navbar/light-theme.svg?react";
import Setting from "@/assets/icons/navbar/setting.svg?react";
import Logout from "@/assets/icons/navbar/logout.svg?react";
import Notification from "@/assets/icons/generic/notification.svg?react";
import Home from "@/assets/icons/sidebar/home.svg?react";
import RD from "@/assets/icons/sidebar/rd.svg?react";
import Inventory from "@/assets/icons/sidebar/inventory.svg?react";
import Accounting from "@/assets/icons/sidebar/accounting.svg?react";
import Sale from "@/assets/icons/sidebar/sale.svg?react";
import System from "@/assets/icons/sidebar/system.svg?react";
import HOD from "@/assets/icons/sidebar/hod.svg?react";
import BOD from "@/assets/icons/sidebar/bod.svg?react";
import Application from "@/assets/icons/sidebar/application.svg?react";
import Plan from "@/assets/icons/sidebar/plan.svg?react";
import Contract from "@/assets/icons/sidebar/contract.svg?react";
import SidebarArrow from "@/assets/icons/sidebar/sidebar_arrow.svg?react";
import ShowPassword from "@/assets/icons/auth/show_password.svg?react";
import HidePassword from "@/assets/icons/auth/hide_password.svg?react";
import Search from "@/assets/icons/generic/search.svg?react";
import FilterOn from "@/assets/icons/generic/filter_on.svg?react";
import FilterOff from "@/assets/icons/generic/filter_off.svg?react";
import SortOn from "@/assets/icons/generic/sort_on.svg?react";
import SortOff from "@/assets/icons/generic/sort_off.svg?react";
import NavigateBack from "@/assets/icons/generic/navigate_back.svg?react";
import Close from "@/assets/icons/generic/close.svg?react";
import Download from "@/assets/icons/generic/download.svg?react";
import Upload from "@/assets/icons/generic/upload.svg?react";
import ErrorFile from "@/assets/icons/generic/error_file.svg?react";
import Add from "@/assets/icons/generic/add.svg?react";
import ListAdd from "@/assets/icons/generic/list_add.svg?react";
import Edit from "@/assets/icons/generic/edit.svg?react";
import ContentCopy from "@/assets/icons/generic/content_copy.svg?react";
import Help from "@/assets/icons/generic/help.svg?react";
import Camera from "@/assets/icons/generic/camera.svg?react";
import GoFirst from "@/assets/icons/generic/go_first.svg?react";
import GoLast from "@/assets/icons/generic/go_last.svg?react";
import GoNext from "@/assets/icons/generic/go_next.svg?react";
import GoBefore from "@/assets/icons/generic/go_before.svg?react";
import DragIndicator from "@/assets/icons/generic/drag_indicator.svg?react";
import Checkmark from "@/assets/icons/generic/checkmark.svg?react";
import OrderedList from "@/assets/icons/generic/ordered_list.svg?react";
import UnorderedList from "@/assets/icons/generic/unordered_list.svg?react";
import ScrollTop from "@/assets/icons/generic/scroll_top.svg?react";
import ScrollBottom from "@/assets/icons/generic/scroll_bottom.svg?react";
import Menu from "@/assets/icons/generic/menu.svg?react";
import More from "@/assets/icons/generic/more.svg?react";
import LocationPin from "@/assets/icons/generic/location_pin.svg?react";
import Map from "@/assets/icons/generic/map.svg?react";
import UploadImage from "@/assets/icons/generic/upload_image.svg?react";
import Contents from "@/assets/icons/generic/contents.svg?react";
import Link from "@/assets/icons/generic/link.svg?react";
import CarouselForward from "@/assets/icons/components/carousel_forward.svg?react";
import CarouselBack from "@/assets/icons/components/carousel_back.svg?react";
import Vi from "@/assets/icons/language/vi.svg?react";
import En from "@/assets/icons/language/en.svg?react";
import { type ComponentType, type SVGProps } from "react";

export type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;

export const ICONS = {
  sidebarArrow: SidebarArrow,
  home: Home,
  rd: RD,
  inventory: Inventory,
  accounting: Accounting,
  sale: Sale,
  system: System,
  hod: HOD,
  bod: BOD,
  application: Application,
  plan: Plan,
  contract: Contract,
  notification: Notification,
  profile: Profile,
  darkTheme: DarkTheme,
  lightTheme: LightTheme,
  setting: Setting,
  logout: Logout,
  showPassword: ShowPassword,
  hidePassword: HidePassword,
  search: Search,
  filterOn: FilterOn,
  filterOff: FilterOff,
  sortOn: SortOn,
  sortOff: SortOff,
  navigateBack: NavigateBack,
  close: Close,
  download: Download,
  upload: Upload,
  errorFile: ErrorFile,
  add: Add,
  listAdd: ListAdd,
  edit: Edit,
  contentCopy: ContentCopy,
  help: Help,
  camera: Camera,
  goFirst: GoFirst,
  goLast: GoLast,
  goNext: GoNext,
  goBefore: GoBefore,
  dragIndicator: DragIndicator,
  checkmark: Checkmark,
  orderedList: OrderedList,
  unorderedList: UnorderedList,
  scrollTop: ScrollTop,
  scrollBottom: ScrollBottom,
  menu: Menu,
  more: More,
  locationPin: LocationPin,
  map: Map,
  uploadImage: UploadImage,
  contents: Contents,
  link: Link,
  carouselForward: CarouselForward,
  carouselBack: CarouselBack,
  vi: Vi,
  en: En,
} as const;

// export key constants
export const ICON_KEYS = {
  sidebarArrow: "sidebarArrow",
  home: "home",
  rd: "rd",
  inventory: "inventory",
  accounting: "accounting",
  sale: "sale",
  system: "system",
  hod: "hod",
  bod: "bod",
  application: "application",
  plan: "plan",
  contract: "contract",
  notification: "notification",
  profile: "profile",
  darkTheme: "darkTheme",
  lightTheme: "lightTheme",
  setting: "setting",
  logout: "logout",
  showPassword: "showPassword",
  hidePassword: "hidePassword",
  search: "search",
  filterOn: "filterOn",
  filterOff: "filterOff",
  sortOn: "sortOn",
  sortOff: "sortOff",
  navigateBack: "navigateBack",
  close: "close",
  download: "download",
  upload: "upload",
  errorFile: "errorFile",
  add: "add",
  listAdd: "listAdd",
  edit: "edit",
  contentCopy: "contentCopy",
  help: "help",
  camera: "camera",
  goFirst: "goFirst",
  goLast: "goLast",
  goNext: "goNext",
  goBefore: "goBefore",
  dragIndicator: "dragIndicator",
  checkmark: "checkmark",
  orderedList: "orderedList",
  unorderedList: "unorderedList",
  scrollTop: "scrollTop",
  scrollBottom: "scrollBottom",
  menu: "menu",
  more: "more",
  locationPin: "locationPin",
  map: "map",
  uploadImage: "uploadImage",
  contents: "contents",
  link: "link",
  carouselForward: "carouselForward",
  carouselBack: "carouselBack",
  vi: "vi",
  en: "en",
} as const;

export type IconKey = keyof typeof ICON_KEYS;
