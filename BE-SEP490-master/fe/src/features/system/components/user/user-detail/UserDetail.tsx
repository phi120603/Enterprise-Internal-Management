import { type UserDetailUi } from "@/entities/user";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { UserInfoCard } from "@/components/domain/user/user-info-card";
import { UserDeptCard } from "@/components/domain/user/user-dept-card";
import { UserImageCard } from "@/components/domain/user/user-image-card";

type UserDetailProps = {
  userUi: UserDetailUi;
};

export function UserDetail({ userUi }: UserDetailProps) {
  return (
    <>
      <SplitRow>
        <SplitLeft>
          <UserInfoCard userUi={userUi} />
        </SplitLeft>

        <SplitRight>
          <UserImageCard userUi={userUi} />
        </SplitRight>
      </SplitRow>

      <SplitRow>
        <SplitLeft>
          <UserDeptCard userUi={userUi} />
        </SplitLeft>
      </SplitRow>
    </>
  );
}
