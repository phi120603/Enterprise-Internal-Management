import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type SketchBulkCreateDto,
  type SketchCreateContextDomain,
  type SketchCreateContextDtoResponse,
  type SketchUpdateContextDomain,
  type SketchUpdateContextDtoResponse,
  type SketchFilters,
  type SketchFormData,
  mapSketchCreateContextDtoToDomain,
  mapSketchFormToCreateDto,
  mapSketchFormToUpdateDto,
  type SketchTableDtoResponse,
  mapSketchTableResponseDtoToDomain,
  mapSketchDetailResponseDtoToDomain,
  mapSketchUpdateContextDtoToDomain,
  type SketchDetailDtoResponse,
  type SketchTableResponseDomain,
  type SketchDetailResponseDomain,
  type SketchExportDomain,
  type SketchExportDto,
  mapSketchExportDtoToDomain,
} from "@/entities/sketch";
import {
  type CollectionCreateContextDomain,
  type CollectionCreateContextDtoResponse,
  type CollectionUpdateContextDtoResponse,
  type CollectionTableResponseDomain,
  type CollectionDetailDomain,
  type CollectionDetailResponseDomain,
  type CollectionFilters,
  type CollectionFormData,
  mapCollectionFormToCreateDto,
  mapCollectionFormToUpdateDto,
  type CollectionTableDtoResponse,
  mapCollectionTableResponseDtoToDomain,
  type CollectionDetailDtoResponse,
  mapCollectionDetailResponseDtoToDomain,
  mapCollectionCreateContextDtoToDomain,
  mapCollectionUpdateContextDtoToDomain,
  type CollectionExportDomain,
  type CollectionExportDto,
  mapCollectionExportDtoToDomain,
  type CollectionBulkCreateDto,
} from "@/entities/collection";
import {
  type DraftBulkCreateDto,
  type DraftTableResponseDomain,
  type DraftDetailResponseDomain,
  type DraftCreateContextDomain,
  type DraftDetailDomain,
  type DraftFilters,
  type DraftFormData,
  mapDraftFormToCreateDto,
  mapDraftFormToUpdateDto,
  type DraftTableDtoResponse,
  mapDraftTableResponseDtoToDomain,
  type DraftDetailDtoResponse,
  mapDraftDetailResponseDtoToDomain,
  type DraftCreateContextDtoResponse,
  type DraftUpdateContextDtoResponse,
  mapDraftCreateContextDtoToDomain,
  mapDraftUpdateContextDtoToDomain,
  type DraftExportDomain,
  type DraftExportDto,
  mapDraftExportDtoToDomain,
} from "@/entities/draft";
import {
  buildCollectionQuery,
  buildDraftQuery,
  buildSketchQuery,
} from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const rdService = {
  async getCollections(
    params?: TableQuery<CollectionFilters>,
  ): Promise<CollectionTableResponseDomain> {
    const res = await apiClient.get<CollectionTableDtoResponse>(
      API_ROUTES.rd.collections,
      {
        params: buildCollectionQuery(params ?? {}),
      },
    );

    return mapCollectionTableResponseDtoToDomain(res.data);
  },

  async getCollectionsExport(
    params?: TableQuery<CollectionFilters>,
  ): Promise<CollectionExportDomain[]> {
    const res = await apiClient.get<CollectionExportDto[]>(
      API_ROUTES.rd.collections,
      {
        params: buildCollectionQuery(params ?? {}),
      },
    );

    return res.data.map(mapCollectionExportDtoToDomain);
  },

  async getCollectionById(id: string): Promise<CollectionDetailResponseDomain> {
    const res = await apiClient.get<CollectionDetailDtoResponse>(
      API_ROUTES.rd.collectionDetail(id),
    );
    return mapCollectionDetailResponseDtoToDomain(res.data);
  },

  async getCollectionCreateContext(): Promise<CollectionCreateContextDomain> {
    const res = await apiClient.get<CollectionCreateContextDtoResponse>(
      API_ROUTES.rd.createCollection,
    );

    return mapCollectionCreateContextDtoToDomain(res.data);
  },

  async getCollectionUpdateContext(
    id: string,
  ): Promise<CollectionDetailDomain> {
    const res = await apiClient.get<CollectionUpdateContextDtoResponse>(
      API_ROUTES.rd.updateCollection(id),
    );

    return mapCollectionUpdateContextDtoToDomain(res.data);
  },

  async createCollection(data: CollectionFormData): Promise<{ id: string }> {
    const dto = mapCollectionFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.rd.createCollection,
      dto,
    );

    return { id: res.data.id };
  },

  async bulkCreateCollection(
    data: CollectionBulkCreateDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.rd.bulkCreateCollection,
      data,
    );

    return { id: res.data.id };
  },

  async updateCollection(
    id: string,
    data: CollectionFormData,
  ): Promise<{ id: string }> {
    const dto = mapCollectionFormToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.rd.updateCollection(id),
      dto,
    );

    return { id: res.data.id };
  },

  async getDrafts(
    params?: TableQuery<DraftFilters>,
  ): Promise<DraftTableResponseDomain> {
    const res = await apiClient.get<DraftTableDtoResponse>(
      API_ROUTES.rd.drafts,
      {
        params: buildDraftQuery(params ?? {}),
      },
    );

    return mapDraftTableResponseDtoToDomain(res.data);
  },

  async getDraftsExport(
    params?: TableQuery<DraftFilters>,
  ): Promise<DraftExportDomain[]> {
    const res = await apiClient.get<DraftExportDto[]>(API_ROUTES.rd.drafts, {
      params: buildDraftQuery(params ?? {}),
    });

    return res.data.map(mapDraftExportDtoToDomain);
  },

  async getDraftById(id: string): Promise<DraftDetailResponseDomain> {
    const res = await apiClient.get<DraftDetailDtoResponse>(
      API_ROUTES.rd.draftDetail(id),
    );

    return mapDraftDetailResponseDtoToDomain(res.data);
  },

  async getDraftCreateContext(): Promise<DraftCreateContextDomain> {
    const res = await apiClient.get<DraftCreateContextDtoResponse>(
      API_ROUTES.rd.createDraft,
    );

    return mapDraftCreateContextDtoToDomain(res.data);
  },

  async getDraftUpdateContext(id: string): Promise<DraftDetailDomain> {
    const res = await apiClient.get<DraftUpdateContextDtoResponse>(
      API_ROUTES.rd.updateDraft(id),
    );

    return mapDraftUpdateContextDtoToDomain(res.data);
  },

  async createDraft(
    data: DraftFormData,
    file?: File | Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapDraftFormToCreateDto(data);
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
      API_ROUTES.rd.createDraft,
      formData,
      { headers: { "Content-Type": null } },
    );

    return { id: res.data.id };
  },

  async bulkCreateDraft(data: DraftBulkCreateDto): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.rd.createDraft,
      data,
    );

    return { id: res.data.id };
  },

  async updateDraft(
    id: string,
    data: DraftFormData,
    file?: File | Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapDraftFormToUpdateDto(data);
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

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.rd.updateDraft(id),
      formData,
      { headers: { "Content-Type": null } },
    );

    return { id: res.data.id };
  },

  async getSketches(
    params?: TableQuery<SketchFilters>,
  ): Promise<SketchTableResponseDomain> {
    const res = await apiClient.get<SketchTableDtoResponse>(
      API_ROUTES.rd.sketches,
      {
        params: buildSketchQuery(params ?? {}),
      },
    );

    return mapSketchTableResponseDtoToDomain(res.data);
  },

  async getSketchesExport(
    params?: TableQuery<SketchFilters>,
  ): Promise<SketchExportDomain[]> {
    const res = await apiClient.get<SketchExportDto[]>(API_ROUTES.rd.sketches, {
      params: buildSketchQuery(params ?? {}),
    });

    return res.data.map(mapSketchExportDtoToDomain);
  },

  async getSketchById(id: string): Promise<SketchDetailResponseDomain> {
    const res = await apiClient.get<SketchDetailDtoResponse>(
      API_ROUTES.rd.sketchDetail(id),
    );
    return mapSketchDetailResponseDtoToDomain(res.data);
  },

  async getOutboundNoteFormSketchDetail(
    id: string,
  ): Promise<SketchDetailResponseDomain> {
    const res = await apiClient.get<SketchDetailDtoResponse>(
      API_ROUTES.application.createOutboundNoteFormSketchDetail(id),
    );
    return mapSketchDetailResponseDtoToDomain(res.data);
  },

  async getUpdateOutboundNoteFormSketchDetail(
    id: string,
  ): Promise<SketchDetailResponseDomain> {
    const res = await apiClient.get<SketchDetailDtoResponse>(
      API_ROUTES.application.updateOutboundNoteFormSketchDetail(id),
    );
    return mapSketchDetailResponseDtoToDomain(res.data);
  },

  async getSketchCreateContext(): Promise<SketchCreateContextDomain> {
    const res = await apiClient.get<SketchCreateContextDtoResponse>(
      API_ROUTES.rd.createSketch,
    );

    return mapSketchCreateContextDtoToDomain(res.data);
  },

  async getSketchUpdateContext(id: string): Promise<SketchUpdateContextDomain> {
    const res = await apiClient.get<SketchUpdateContextDtoResponse>(
      API_ROUTES.rd.updateSketch(id),
    );

    return mapSketchUpdateContextDtoToDomain(res.data);
  },

  async createSketch(
    data: SketchFormData,
    file?: File | Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapSketchFormToCreateDto(data);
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
      API_ROUTES.rd.createSketch,
      formData,
      { headers: { "Content-Type": null } },
    );

    return { id: res.data.id };
  },

  async bulkCreateSketch(data: SketchBulkCreateDto): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.rd.bulkCreateSketch,
      data,
    );

    return { id: res.data.id };
  },

  async updateSketch(
    id: string,
    data: SketchFormData,
    file?: File | Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapSketchFormToUpdateDto(data);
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

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.rd.updateSketch(id),
      formData,
      { headers: { "Content-Type": null } },
    );

    return { id: res.data.id };
  },
};
