import { DataState } from "@/components/states/DataState";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import { DraftProposalDetail } from "@/features/application/components/proposal";
import { type ProposalDetailDomain } from "@/features/application/entities/proposal";
import { useProposalReview } from "@/features/application/hooks/proposal";
import { type DraftDetailDomain } from "@/entities/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type DraftProposalDetailPageProps = {
  proposal: ProposalDetailDomain;
  draft: DraftDetailDomain | null;
  canCreateTechnicalSketch: boolean;
  canViewSketchDetail: boolean;
  canReview: boolean;
  needReview: boolean;
  currentStep?: number;
  onReviewSuccess: () => Promise<void>;
};

const PRO = LOCALE_KEYS.application.proposal;

export function DraftProposalDetailPage({
  proposal,
  draft,
  canCreateTechnicalSketch,
  canViewSketchDetail,
  canReview,
  needReview,
  currentStep,
  onReviewSuccess,
}: DraftProposalDetailPageProps) {
  const review = useProposalReview({
    proposalId: proposal.id,
    fallbackErrorMessage: translateKey(PRO.errors.loadDetailFailed),
    onSuccess: onReviewSuccess,
  });

  return (
    <>
      {review.reloading && <LoadingState mode={LOADING_MODE.appArea} />}
      <DataState
        loading={false}
        error={false}
        errorMessage={undefined}
        isEmpty={!draft}
        emptyMessage={translateKey(PRO.errors.draftNotFound)}
      >
        {draft ? (
          <DraftProposalDetail
            draft={draft}
            proposalId={proposal.id}
            canCreateTechnicalSketch={canCreateTechnicalSketch}
            canViewSketchDetail={canViewSketchDetail}
            canReview={canReview}
            needReview={needReview}
            currentStep={currentStep}
            {...review}
          />
        ) : null}
      </DataState>
    </>
  );
}
