import { type ItemOutboundUi } from "@/entities/item-outbound";
import { ITEM_CATEGORY_UI, type ItemCategoryUi } from "@/entities/item";
import { type ApplicationUi, type ApplicationUiStatus } from "../application";

export type OutboundNoteCreatedByUi = {
  id: string;
  fullName: string;
};

export type OutboundNoteVendorUi = {
  id: string;
  name: string;
};

export type OutboundNoteSketchUi = {
  id: string;
  name: string;
};

export type OutboundNoteRecordUi = {
  id: string;
  title: string;
  itemCategory: ItemCategoryUi;
  sketch: OutboundNoteSketchUi;
  vendor: OutboundNoteVendorUi;
};

export type OutboundNoteSoftGrnUi = {
  id: string;
  title: string;
  record: OutboundNoteRecordUi;
};

export type OutboundNoteQcUi = {
  id: string;
  title: string;
  softGrn: OutboundNoteSoftGrnUi;
};

export type OutboundNoteHardGrnUi = {
  id: string;
  title: string;
  qc: OutboundNoteQcUi;
};

export type OutboundNoteItemUi = ItemOutboundUi;

export { ITEM_CATEGORY_UI, type ItemCategoryUi };

type OutboundNoteBaseUi = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: OutboundNoteCreatedByUi;
  hardGrn?: OutboundNoteHardGrnUi;
  qc?: OutboundNoteQcUi;
  note: string;
  itemCategory: ItemCategoryUi;
  application: ApplicationUi;
};

export type OutboundNoteBaseTableUi = OutboundNoteBaseUi & {
  creatorName: string;
  status: ApplicationUiStatus;
  approvalStep?: number;
};

export type OutboundNoteBaseDetailUi = OutboundNoteBaseUi & {
  items: OutboundNoteItemUi[];
};
