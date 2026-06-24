import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { APP_CONFIG } from "@/data/config/app.config";
import { useAuth } from "@/app/providers/AuthProvider";
import { profileService } from "../../services/profile.service";
import { type ProfilePerms, type UserDetailDomain } from "@/entities/user";

type ProfileQueryData = { profile: UserDetailDomain; perms: ProfilePerms };

export function useMyProfile() {
  const { user } = useAuth();

  const query = useQuery<ProfileQueryData>({
    queryKey: [...QUERY_KEYS.account.myProfile, user?.id ?? "anonymous"],
    queryFn: profileService.getMyProfile,
    enabled: !!user?.id,
    refetchInterval: APP_CONFIG.api.profilePollingIntervalMs,
  });

  return {
    profile: query.data?.profile ?? null,
    perms: query.data?.perms ?? null,
    loading: query.isPending,
    error: query.error,
    refetch: query.refetch,
  };
}
