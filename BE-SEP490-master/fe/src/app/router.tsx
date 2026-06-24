import { lazy, type ComponentType } from "react";
import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { type RouteTitle } from "@/types";

import { RootLayout, AppLayout, AuthLayout } from "./layout";
import { ProtectedRoute } from "./guards";

import { ErrorPage, NotFoundPage, UnauthorizedPage } from "@/pages/shared";
import { ProposalDetailPage } from "@/pages/application";

type RouteConfig = {
  path: string;
  to?: (...args: any[]) => string;
  title?: RouteTitle;
};

function pageRoute(
  route: RouteConfig,
  element: React.ReactElement,
): RouteObject {
  return {
    path: route.path,
    element,
    handle: route.title ? { title: route.title } : undefined,
  };
}

type PageModule = Record<string, ComponentType<any>>;

function lazyPage<TModule extends PageModule>(
  importer: () => Promise<TModule>,
  exportName: keyof TModule,
) {
  return lazy(async () => {
    const module = await importer();

    return { default: module[exportName] };
  });
}

const mainPages = () => import("@/pages/main");
const authPages = () => import("@/pages/auth");
const profilePages = () => import("@/pages/profile");
const settingPages = () => import("@/pages/setting");
const devPages = () => import("@/pages/_dev");
const planningPages = () => import("@/pages/planning");
const rdPages = () => import("@/pages/rd");
const fabricListPageModule = () =>
  import("@/pages/tag/fabric/fabric-list-page/FabricListPage");
const fabricDetailPageModule = () =>
  import("@/pages/tag/fabric/fabric-detail-page/FabricDetailPage");
const createFabricPageModule = () =>
  import("@/pages/tag/fabric/create-fabric-page/CreateFabricPage");
const updateFabricPageModule = () =>
  import("@/pages/tag/fabric/update-fabric-page/UpdateFabricPage");
const fabricBulkCreatePageModule = () =>
  import("@/pages/tag/fabric/fabric-bulk-create-page/FabricBulkCreatePage");
const systemPages = () => import("@/pages/system");
const applicationPages = () => import("@/pages/application");

// Main/Auth/Dev
const HomePage = lazyPage(mainPages, "HomePage");
const ProfileDetailPage = lazyPage(profilePages, "ProfileDetailPage");
const NotificationListPage = lazyPage(profilePages, "NotificationListPage");
const SettingPage = lazyPage(settingPages, "SettingPage");
const LoginPage = lazyPage(authPages, "LoginPage");
const ForgotPasswordPage = lazyPage(authPages, "ForgotPasswordPage");
const ResetPasswordPage = lazyPage(authPages, "ResetPasswordPage");
const DevPage = lazyPage(devPages, "DevPage");
const DevErrorTriggerPage = lazyPage(devPages, "DevErrorTriggerPage");

// Planning
const PlanDetailPage = lazyPage(planningPages, "PlanDetailPage");
const CreatePlanPage = lazyPage(planningPages, "CreatePlanPage");
const ProjectListPage = lazyPage(planningPages, "ProjectListPage");
const ProjectDetailPage = lazyPage(planningPages, "ProjectDetailPage");
const CreateProjectPage = lazyPage(planningPages, "CreateProjectPage");
const UpdateProjectPage = lazyPage(planningPages, "UpdateProjectPage");

// RD
const CollectionListPage = lazyPage(rdPages, "CollectionListPage");
const CollectionDetailPage = lazyPage(rdPages, "CollectionDetailPage");
const CreateCollectionPage = lazyPage(rdPages, "CreateCollectionPage");
const UpdateCollectionPage = lazyPage(rdPages, "UpdateCollectionPage");
const CollectionBulkCreatePage = lazyPage(rdPages, "CollectionBulkCreatePage");
const DraftListPage = lazyPage(rdPages, "DraftListPage");
const DraftDetailPage = lazyPage(rdPages, "DraftDetailPage");
const CreateDraftPage = lazyPage(rdPages, "CreateDraftPage");
const UpdateDraftPage = lazyPage(rdPages, "UpdateDraftPage");
const DraftBulkCreatePage = lazyPage(rdPages, "DraftBulkCreatePage");
const SketchListPage = lazyPage(rdPages, "SketchListPage");
const SketchDetailPage = lazyPage(rdPages, "SketchDetailPage");
const CreateSketchPage = lazyPage(rdPages, "CreateSketchPage");
const SketchBulkCreatePage = lazyPage(rdPages, "SketchBulkCreatePage");
const UpdateSketchPage = lazyPage(rdPages, "UpdateSketchPage");

// TAG
const FabricListPage = lazyPage(fabricListPageModule, "FabricListPage");
const FabricDetailPage = lazyPage(fabricDetailPageModule, "FabricDetailPage");
const CreateFabricPage = lazyPage(createFabricPageModule, "CreateFabricPage");
const UpdateFabricPage = lazyPage(updateFabricPageModule, "UpdateFabricPage");
const FabricBulkCreatePage = lazyPage(
  fabricBulkCreatePageModule,
  "FabricBulkCreatePage",
);

// Inventory — tách chunk theo trang để không tải cả kho + hàng khi chỉ vào một màn
const WarehouseListPage = lazyPage(
  () => import("@/pages/inventory/warehouse/warehouse-list-page"),
  "WarehouseListPage",
);
const WarehouseDetailPage = lazyPage(
  () => import("@/pages/inventory/warehouse/warehouse-detail-page"),
  "WarehouseDetailPage",
);
const CreateWarehousePage = lazyPage(
  () => import("@/pages/inventory/warehouse/create-warehouse-page"),
  "CreateWarehousePage",
);
const UpdateWarehousePage = lazyPage(
  () => import("@/pages/inventory/warehouse/update-warehouse-page"),
  "UpdateWarehousePage",
);
const ItemListPage = lazyPage(
  () => import("@/pages/inventory/item/item-list-page"),
  "ItemListPage",
);
const ItemDetailPage = lazyPage(
  () => import("@/pages/inventory/item/item-detail-page"),
  "ItemDetailPage",
);
const UpdateItemPage = lazyPage(
  () => import("@/pages/inventory/item/update-item-page"),
  "UpdateItemPage",
);

// Accounting (temporarily disabled)
// const accountingPages = () => import("@/pages/accounting");
// const InvoiceListPage = lazyPage(accountingPages, "InvoiceListPage");
// const InvoiceDetailPage = lazyPage(accountingPages, "InvoiceDetailPage");
// const CreateInvoicePage = lazyPage(accountingPages, "CreateInvoicePage");
// const UpdateInvoicePage = lazyPage(accountingPages, "UpdateInvoicePage");
// const UncListPage = lazyPage(accountingPages, "UncListPage");
// const UncDetailPage = lazyPage(accountingPages, "UncDetailPage");
// const CreateUncPage = lazyPage(accountingPages, "CreateUncPage");
// const UpdateUncPage = lazyPage(accountingPages, "UpdateUncPage");

// System
const UserListPage = lazyPage(systemPages, "UserListPage");
const UserDetailPage = lazyPage(systemPages, "UserDetailPage");
const CreateUserPage = lazyPage(systemPages, "CreateUserPage");
const UpdateUserPage = lazyPage(systemPages, "UpdateUserPage");
const DepartmentListPage = lazyPage(systemPages, "DepartmentListPage");
const DepartmentDetailPage = lazyPage(systemPages, "DepartmentDetailPage");
const UpdateDepartmentPage = lazyPage(systemPages, "UpdateDepartmentPage");
const CreateDepartmentPage = lazyPage(systemPages, "CreateDepartmentPage");

// VENDOR
const VendorListPage = lazyPage(systemPages, "VendorListPage");
const VendorDetailPage = lazyPage(systemPages, "VendorDetailPage");
const CreateVendorPage = lazyPage(systemPages, "CreateVendorPage");
const UpdateVendorPage = lazyPage(systemPages, "UpdateVendorPage");
const PermListPage = lazyPage(systemPages, "PermListPage");

const ApplicationListPage = lazyPage(applicationPages, "ApplicationListPage");
const ProposalListPage = lazyPage(applicationPages, "ProposalListPage");
const QcListPage = lazyPage(applicationPages, "QcListPage");
const QcDetailPage = lazyPage(applicationPages, "QcDetailPage");
const CreateQcPage = lazyPage(applicationPages, "CreateQcPage");
const UpdateQcPage = lazyPage(applicationPages, "UpdateQcPage");
const HardGrnListPage = lazyPage(applicationPages, "HardGrnListPage");
const HardGrnDetailPage = lazyPage(applicationPages, "HardGrnDetailPage");
const CreateHardGrnPage = lazyPage(applicationPages, "CreateHardGrnPage");
const UpdateHardGrnPage = lazyPage(applicationPages, "UpdateHardGrnPage");
const ReplacementOrderListPage = lazyPage(
  applicationPages,
  "ReplacementOrderListPage",
);
const ReplacementOrderDetailPage = lazyPage(
  applicationPages,
  "ReplacementOrderDetailPage",
);
const CreateReplacementOrderPage = lazyPage(
  applicationPages,
  "CreateReplacementOrderPage",
);
const UpdateReplacementOrderPage = lazyPage(
  applicationPages,
  "UpdateReplacementOrderPage",
);
const RecordListPage = lazyPage(applicationPages, "RecordListPage");
const RecordDetailPage = lazyPage(applicationPages, "RecordDetailPage");
const CreateRecordPage = lazyPage(applicationPages, "CreateRecordPage");
const SoftGrnListPage = lazyPage(applicationPages, "SoftGrnListPage");
const SoftGrnDetailPage = lazyPage(applicationPages, "SoftGrnDetailPage");
const CreateSoftGrnPage = lazyPage(applicationPages, "CreateSoftGrnPage");
const UpdateSoftGrnPage = lazyPage(applicationPages, "UpdateSoftGrnPage");
const OutboundNoteListPage = lazyPage(applicationPages, "OutboundNoteListPage");
const OutboundNoteDetailPage = lazyPage(
  applicationPages,
  "OutboundNoteDetailPage",
);
const CreateOutboundNotePage = lazyPage(
  applicationPages,
  "CreateOutboundNotePage",
);
const UpdateOutboundNotePage = lazyPage(
  applicationPages,
  "UpdateOutboundNotePage",
);

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      // AUTH
      {
        element: <AuthLayout />,
        children: [
          pageRoute(ROUTES.login, <LoginPage />),
          pageRoute(ROUTES.forgotPassword, <ForgotPasswordPage />),
          pageRoute(ROUTES.resetPassword, <ResetPasswordPage />),
        ],
      },

      {
        path: ROUTES.unauthorized.path,
        element: <UnauthorizedPage />,
      },

      // APP (PROTECTED)
      {
        element: (
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        ),
        errorElement: <ErrorPage />,
        children: [
          pageRoute(ROUTES.home, <HomePage />),
          pageRoute(ROUTES.profile, <ProfileDetailPage />),
          pageRoute(ROUTES.notifications, <NotificationListPage />),
          pageRoute(ROUTES.setting, <SettingPage />),
          pageRoute(ROUTES.dev, <DevPage />),
          pageRoute(
            { path: "/dev/error-trigger/:kind" },
            <DevErrorTriggerPage />,
          ),

          // PLANNING
          pageRoute(
            ROUTES.planning.root,
            <Navigate to={ROUTES.planning.projects.path} replace />,
          ),
          pageRoute(ROUTES.planning.planDetail, <PlanDetailPage />),
          pageRoute(ROUTES.planning.createPlan, <CreatePlanPage />),
          pageRoute(ROUTES.planning.projects, <ProjectListPage />),
          pageRoute(ROUTES.planning.projectDetail, <ProjectDetailPage />),
          pageRoute(ROUTES.planning.createProject, <CreateProjectPage />),
          pageRoute(ROUTES.planning.updateProject, <UpdateProjectPage />),

          // RD
          pageRoute(
            ROUTES.rd.root,
            <Navigate to={ROUTES.rd.collections.path} replace />,
          ),
          pageRoute(ROUTES.rd.collections, <CollectionListPage />),
          pageRoute(ROUTES.rd.collectionDetail, <CollectionDetailPage />),
          pageRoute(ROUTES.rd.createCollection, <CreateCollectionPage />),
          pageRoute(
            ROUTES.rd.bulkCreateCollection,
            <CollectionBulkCreatePage />,
          ),
          pageRoute(ROUTES.rd.updateCollection, <UpdateCollectionPage />),
          pageRoute(ROUTES.rd.drafts, <DraftListPage />),
          pageRoute(ROUTES.rd.draftDetail, <DraftDetailPage />),
          pageRoute(ROUTES.rd.createDraft, <CreateDraftPage />),
          pageRoute(ROUTES.rd.bulkCreateDraft, <DraftBulkCreatePage />),
          pageRoute(ROUTES.rd.updateDraft, <UpdateDraftPage />),
          pageRoute(ROUTES.rd.sketches, <SketchListPage />),
          pageRoute(ROUTES.rd.sketchDetail, <SketchDetailPage />),
          pageRoute(ROUTES.rd.createSketch, <CreateSketchPage />),
          pageRoute(ROUTES.rd.bulkCreateSketch, <SketchBulkCreatePage />),
          pageRoute(ROUTES.rd.updateSketch, <UpdateSketchPage />),

          // FABRIC CATEGORY
          pageRoute(ROUTES.fabricCategory.fabrics, <FabricListPage />),
          pageRoute(ROUTES.fabricCategory.fabricDetail, <FabricDetailPage />),
          pageRoute(ROUTES.fabricCategory.createFabric, <CreateFabricPage />),
          pageRoute(ROUTES.fabricCategory.updateFabric, <UpdateFabricPage />),
          pageRoute(
            ROUTES.fabricCategory.bulkCreateFabric,
            <FabricBulkCreatePage />,
          ),

          // INVENTORY
          pageRoute(
            ROUTES.inventory.root,
            <Navigate to={ROUTES.inventory.warehouses.path} replace />,
          ),
          pageRoute(ROUTES.inventory.warehouses, <WarehouseListPage />),
          pageRoute(ROUTES.inventory.warehouseDetail, <WarehouseDetailPage />),
          pageRoute(ROUTES.inventory.createWarehouse, <CreateWarehousePage />),
          pageRoute(ROUTES.inventory.updateWarehouse, <UpdateWarehousePage />),
          pageRoute(ROUTES.inventory.items, <ItemListPage />),
          pageRoute(ROUTES.inventory.itemDetail, <ItemDetailPage />),
          pageRoute(ROUTES.inventory.updateItem, <UpdateItemPage />),
          pageRoute(ROUTES.application.softGrns, <SoftGrnListPage />),
          pageRoute(ROUTES.application.softGrnDetail, <SoftGrnDetailPage />),
          pageRoute(ROUTES.application.createSoftGrn, <CreateSoftGrnPage />),
          pageRoute(ROUTES.application.updateSoftGrn, <UpdateSoftGrnPage />),
          pageRoute(ROUTES.application.qcs, <QcListPage />),
          pageRoute(ROUTES.application.qcDetail, <QcDetailPage />),
          pageRoute(ROUTES.application.createQc, <CreateQcPage />),
          pageRoute(ROUTES.application.updateQc, <UpdateQcPage />),
          pageRoute(ROUTES.application.hardGrns, <HardGrnListPage />),
          pageRoute(ROUTES.application.hardGrnDetail, <HardGrnDetailPage />),
          pageRoute(ROUTES.application.createHardGrn, <CreateHardGrnPage />),
          pageRoute(ROUTES.application.updateHardGrn, <UpdateHardGrnPage />),
          pageRoute(
            ROUTES.application.replacementOrders,
            <ReplacementOrderListPage />,
          ),
          pageRoute(
            ROUTES.application.replacementOrderDetail,
            <ReplacementOrderDetailPage />,
          ),
          pageRoute(
            ROUTES.application.createReplacementOrder,
            <CreateReplacementOrderPage />,
          ),
          pageRoute(
            ROUTES.application.updateReplacementOrder,
            <UpdateReplacementOrderPage />,
          ),
          pageRoute(ROUTES.application.outboundNotes, <OutboundNoteListPage />),
          pageRoute(
            ROUTES.application.outboundNoteDetail,
            <OutboundNoteDetailPage />,
          ),
          pageRoute(
            ROUTES.application.createOutboundNote,
            <CreateOutboundNotePage />,
          ),
          pageRoute(
            ROUTES.application.updateOutboundNote,
            <UpdateOutboundNotePage />,
          ),

          // ACCOUNTING (temporarily disabled)
          // accountingRoute(
          //   ROUTES.accounting.root,
          //   <Navigate to={ROUTES.accounting.invoices.path} replace />,
          // ),
          // accountingRoute(ROUTES.accounting.invoices, <InvoiceListPage />),
          // accountingRoute(
          //   ROUTES.accounting.invoiceDetail,
          //   <InvoiceDetailPage />,
          // ),
          // accountingRoute(
          //   ROUTES.accounting.createInvoice,
          //   <CreateInvoicePage />,
          // ),
          // accountingRoute(
          //   ROUTES.accounting.updateInvoice,
          //   <UpdateInvoicePage />,
          // ),
          // accountingRoute(ROUTES.accounting.uncs, <UncListPage />),
          // accountingRoute(ROUTES.accounting.uncDetail, <UncDetailPage />),
          // accountingRoute(ROUTES.accounting.createUnc, <CreateUncPage />),
          // accountingRoute(ROUTES.accounting.updateUnc, <UpdateUncPage />),

          // SYSTEM
          pageRoute(
            ROUTES.system.root,
            <Navigate to={ROUTES.system.employees.path} replace />,
          ),
          pageRoute(ROUTES.system.employees, <UserListPage />),
          pageRoute(ROUTES.system.employeeDetail, <UserDetailPage />),
          pageRoute(ROUTES.system.createEmployee, <CreateUserPage />),
          pageRoute(ROUTES.system.updateEmployee, <UpdateUserPage />),
          pageRoute(ROUTES.system.departments, <DepartmentListPage />),
          pageRoute(ROUTES.system.departmentDetail, <DepartmentDetailPage />),
          pageRoute(ROUTES.system.updateDepartment, <UpdateDepartmentPage />),
          pageRoute(ROUTES.system.createDepartment, <CreateDepartmentPage />),
          pageRoute(ROUTES.system.vendors, <VendorListPage />),
          pageRoute(ROUTES.system.vendorDetail, <VendorDetailPage />),
          pageRoute(ROUTES.system.createVendor, <CreateVendorPage />),
          pageRoute(ROUTES.system.updateVendor, <UpdateVendorPage />),
          pageRoute(ROUTES.system.permissions, <PermListPage />),

          // APPLICATION
          pageRoute(
            ROUTES.application.root,
            <Navigate to={ROUTES.application.applications.path} replace />,
          ),
          pageRoute(ROUTES.application.applications, <ApplicationListPage />),
          pageRoute(ROUTES.application.proposals, <ProposalListPage />),
          pageRoute(ROUTES.application.proposalDetail, <ProposalDetailPage />),

          // RECORD (unified)
          pageRoute(ROUTES.application.records, <RecordListPage />),
          pageRoute(ROUTES.application.recordDetail, <RecordDetailPage />),
          pageRoute(ROUTES.application.createRecord, <CreateRecordPage />),

          pageRoute(ROUTES.notFound, <NotFoundPage />),
        ],
      },

      pageRoute(ROUTES.notFound, <NotFoundPage />),
    ],
  },
]);
