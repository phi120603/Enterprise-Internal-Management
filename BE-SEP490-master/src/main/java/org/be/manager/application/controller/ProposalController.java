package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.proposal.ProposalDetailResponse;
import org.be.manager.application.dto.response.proposal.ProposalTableResponse;
import org.be.manager.application.service.interfaces.proposal.IProposalService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Application.APPLICATION)
@RequiredArgsConstructor
public class ProposalController {

    private final IProposalService proposalService;

    @GetMapping(ApiConstant.Application.ALL_PROPOSAL)
    public ResponseEntity<BaseResponse<ProposalTableResponse>> allProposal() {
        return ResponseEntity.ok(BaseResponse.success(proposalService.allProposal()));
    }

    @GetMapping(ApiConstant.Application.PROPOSAL_DETAIL_BY_ID)
    public ResponseEntity<BaseResponse<ProposalDetailResponse>> viewDetailProposal(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(proposalService.viewDetailProposal(id)));
    }

    @GetMapping(ApiConstant.Application.PROPOSAL_BY_APP_ID)
    public ResponseEntity<BaseResponse<ProposalDetailResponse>> viewDetailProposalByApplicationId(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(proposalService.viewDetailProposalByApplicationId(id)));
    }

    @PostMapping(ApiConstant.Application.PROPOSAL_REL)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createProposal(
            @Valid @RequestBody CreateProposalRequest proposalRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(proposalService.createProposal(proposalRequest)));
    }

    @PutMapping(ApiConstant.Application.PROPOSAL_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveProposal(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(proposalService.approveProposal(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Application.PROPOSAL_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectProposal(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(proposalService.rejectProposal(id, request.getComment())));
    }
}
