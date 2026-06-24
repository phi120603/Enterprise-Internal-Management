import { useMutation, useQueryClient } from "@tanstack/react-query";
import { profileService } from "../../services/profile.service";
import { type UserUpdateProfileDto } from "@/entities/user";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      data,
      file,
    }: {
      data: UserUpdateProfileDto;
      file?: Blob | null;
    }) => profileService.updateMyProfile(data, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.myProfile });
    },
  });
}
