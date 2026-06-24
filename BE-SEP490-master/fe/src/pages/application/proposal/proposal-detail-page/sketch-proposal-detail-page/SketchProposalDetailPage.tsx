import { DataState } from "@/components/states/DataState";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import { SketchProposalDetail } from "@/features/application/components/proposal";
import { type ProposalDetailDomain } from "@/features/application/entities/proposal";
import { useProposalReview } from "@/features/application/hooks/proposal";
import { type SketchDetailDomain } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type SketchProposalDetailPageProps = {
  proposal: ProposalDetailDomain;
  sketch: SketchDetailDomain | null;
  canReview: boolean;
  needReview: boolean;
  currentStep?: number;
  onReviewSuccess: () => Promise<void>;
};

const PRO = LOCALE_KEYS.application.proposal;

export function SketchProposalDetailPage({
  proposal,
  sketch,
  canReview,
  needReview,
  currentStep,
  onReviewSuccess,
}: SketchProposalDetailPageProps) {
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
        isEmpty={!sketch}
        emptyMessage={translateKey(PRO.errors.sketchNotFound)}
      >
        {sketch ? (
          <SketchProposalDetail
            sketch={sketch}
            approvals={proposal.application.approvals}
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
