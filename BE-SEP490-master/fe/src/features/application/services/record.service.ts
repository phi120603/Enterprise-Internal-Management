import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type RecordCreateContextDomain,
  type RecordCreateContextDtoResponse,
  type RecordTableResponseDomain,
  type RecordDetailResponseDomain,
  type RecordFilters,
  type RecordFormData,
  mapRecordCreateContextDtoToDomain,
  mapRecordFormDataToCreateDto,
  type RecordTableDtoResponse,
  mapRecordTableDtoResponseToDomain,
  type RecordDetailDtoResponse,
  mapRecordDetailDtoResponseToDomain,
  type RecordExportDomain,
  mapRecordExportDtoToDomain,
} from "../entities/record";
import {
  type OutboundNoteDetailDtoResponse,
  type OutboundNoteDetailResponseDomain,
  mapOutboundNoteDetailDtoResponseToDomain,
} from "../entities/outbound-note";
import {
  type SketchDetailDtoResponse,
  type SketchDetailResponseDomain,
  mapSketchDetailResponseDtoToDomain,
} from "@/entities/sketch";
import {
  type VendorDetailDtoResponse,
  type VendorDetailResponseDomain,
  mapVendorDetailDtoResponseToDomain,
} from "@/entities/vendor";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { buildRecordQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const recordService = {
  async getRecordCreateContext(): Promise<RecordCreateContextDomain> {
    const res = await apiClient.get<RecordCreateContextDtoResponse>(
      API_ROUTES.application.createRecord,
    );

    return mapRecordCreateContextDtoToDomain(res.data);
  },

  async getRecords(
    params?: TableQuery<RecordFilters>,
  ): Promise<RecordTableResponseDomain> {
    const res = await apiClient.get<RecordTableDtoResponse>(
      API_ROUTES.application.records,
      {
        params: buildRecordQuery(params ?? {}),
      },
    );

    return mapRecordTableDtoResponseToDomain(res.data);
  },

  async getRecordsExport(
    params?: TableQuery<RecordFilters>,
  ): Promise<RecordExportDomain[]> {
    const res = await apiClient.get<RecordTableDtoResponse>(
      API_ROUTES.application.records,
      {
        params: buildRecordQuery(params ?? {}),
      },
    );

    return res.data.recordList.map(mapRecordExportDtoToDomain);
  },

  async getRecordById(id: string): Promise<RecordDetailResponseDomain> {
    const res = await apiClient.get<RecordDetailDtoResponse>(
      API_ROUTES.application.recordDetail(id),
    );
    return mapRecordDetailDtoResponseToDomain(res.data);
  },

  async getRecordByApplicationId(
    applicationId: string,
  ): Promise<RecordDetailResponseDomain> {
    const res = await apiClient.get<RecordDetailDtoResponse>(
      API_ROUTES.application.recordDetailByApplicationId(applicationId),
    );
    return mapRecordDetailDtoResponseToDomain(res.data);
  },

  async createRecord(
    data: RecordFormData,
    file?: File | Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapRecordFormDataToCreateDto(data);
    const formData = new FormData();
    formData.append(
      "data",
      new Blob([JSON.stringify(dto)], { type: "application/json" }),
    );
    if (file) {
      formData.append(
        "file",
        file instanceof File
          ? file
          : new File([file], "photo.jpg", { type: "image/jpeg" }),
      );
    }

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.application.createRecord,
      formData,
      { headers: { "Content-Type": null } },
    );

    return { id: res.data.id };
  },

  async approveRecord(
    id: string,
    data: ApproveApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveRecord(id),
      data,
    );

    return res.data.id;
  },

  async rejectRecord(id: string, data: RejectApplicationDto): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectRecord(id),
      data,
    );

    return res.data.id;
  },

  async getCreateRecordOutboundNoteDetail(
    id: string,
  ): Promise<OutboundNoteDetailResponseDomain> {
    const res = await apiClient.get<OutboundNoteDetailDtoResponse>(
      API_ROUTES.application.createRecordFormOutboundNoteDetail(id),
    );
    return mapOutboundNoteDetailDtoResponseToDomain(res.data);
  },

  async getCreateRecordSketchDetail(
    id: string,
  ): Promise<SketchDetailResponseDomain> {
    const res = await apiClient.get<SketchDetailDtoResponse>(
      API_ROUTES.application.createRecordFormSketchDetail(id),
    );

    return mapSketchDetailResponseDtoToDomain(res.data);
  },

  async getCreateRecordVendorDetail(
    id: string,
  ): Promise<VendorDetailResponseDomain> {
    const res = await apiClient.get<VendorDetailDtoResponse>(
      API_ROUTES.application.createRecordFormVendorDetail(id),
    );

    return mapVendorDetailDtoResponseToDomain(res.data);
  },
};
