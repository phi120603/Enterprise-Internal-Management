import { API_ROUTES } from "@/data/config/routing/api-routes";
import { apiClient } from "@/lib/apiClient";
import {
  type ProfileDtoResponse,
  type ProfilePerms,
  type UserDetailDomain,
  type UserUpdateProfileDto,
  mapUserDetailDtoToDomain,
} from "@/entities/user";

export const profileService = {
  async getMyProfile(): Promise<{
    profile: UserDetailDomain;
    perms: ProfilePerms;
  }> {
    const res = await apiClient.get<ProfileDtoResponse>(API_ROUTES.profile.me);
    return {
      profile: mapUserDetailDtoToDomain(res.data.profile),
      perms: res.data.perms,
    };
  },

  async updateMyProfile(
    data: UserUpdateProfileDto,
    file?: Blob | null,
  ): Promise<void> {
    const formData = new FormData();
    formData.append(
      "data",
      new Blob([JSON.stringify(data)], { type: "application/json" }),
    );
    if (file) {
      formData.append(
        "file",
        file instanceof File
          ? file
          : new File([file], "photo.jpg", { type: "image/jpeg" }),
      );
    }

    await apiClient.put(API_ROUTES.profile.updateMe, formData, {
      headers: { "Content-Type": null },
    });
  },
};
