package org.be.manager.rad.service.impl.sketch;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.service.interfaces.proposal.IProposalDomainService;
import org.be.manager.entity.Approval;
import org.be.manager.entity.Draft;
import org.be.manager.entity.FabricCategory;
import org.be.manager.entity.Proposal;
import org.be.manager.entity.TechnicalSketch;
import org.be.manager.entity.TechnicalSketchFabric;
import org.be.manager.entity.Users;
import org.be.manager.enums.DraftStatus;
import org.be.manager.enums.ObjectType;
import org.be.manager.enums.ProposalType;
import org.be.manager.enums.SketchStatus;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.rad.dto.request.sketch.CreateTechnicalSketchRequest;
import org.be.manager.rad.dto.request.sketch.TechnicalSketchFabricRequest;
import org.be.manager.rad.dto.request.sketch.UpdateTechnicalSketchRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchFabricResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTableDto;
import org.be.manager.rad.repository.DraftRepository;
import org.be.manager.rad.repository.TechnicalSketchFabricRepository;
import org.be.manager.rad.repository.TechnicalSketchRepository;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryDomainService;
import org.be.manager.exception.AppException;
import org.be.manager.rad.exception.RdErrorCode;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TechnicalSketchDomainService implements ITechnicalSketchDomainService {

    @Autowired
    private final DraftRepository draftRepository;

    @Autowired
    private final TechnicalSketchRepository technicalSketchRepository;

    @Autowired
    private final TechnicalSketchFabricRepository tsfRepository;

    @Autowired
    private final IFabricCategoryDomainService fabricCategoryDomainService;

    @Autowired
    private final IProposalDomainService proposalService;

    @Autowired
    private final ImageService imageService;

    @Override
    @Transactional
    public List<TechnicalSketchTableDto> getAllTechnical() {
        List<TechnicalSketch> sketches = technicalSketchRepository.listAllTechnicalSketch();
        return sketches.stream()
                .map(this::toTechnicalSketchTableDto)
                .toList();
    }

    @Override
    @Transactional
    public List<TechnicalSketchSummaryDto> getAllSketchSummaries() {
        return technicalSketchRepository.listAllTechnicalSketch().stream()
            .map(this::buildSketchSummary)
                .toList();
    }

    @Override
    public TechnicalSketchSummaryDto buildSketchSummary(TechnicalSketch technicalSketch) {
        TechnicalSketchSummaryDto summaryDto = new TechnicalSketchSummaryDto();
        if (technicalSketch == null) {
            summaryDto.setSketchId(null);
            summaryDto.setSketchName("");
            summaryDto.setSketchStatus(null);
            summaryDto.setType("");
            return summaryDto;
        }

        summaryDto.setSketchId(technicalSketch.getId());
        summaryDto.setSketchName(technicalSketch.getTechnicalSketchName());
        summaryDto.setSketchStatus(technicalSketch.getSketchStatus());
        summaryDto.setType(technicalSketch.getTechnicalSketchType());
        return summaryDto;
    }

    @Override
    @Transactional
    public TechnicalSketchDetailDto viewDetailTechnical(UUID technicalID) {
        TechnicalSketch technicalSketch = technicalSketchRepository.findFullById(technicalID)
                .orElseThrow(() -> new AppException(RdErrorCode.SKETCH_NOT_FOUND, "Bản vẽ kỹ thuật không tồn tại"));

        return toTechnicalSketchDetailDto(technicalSketch);
    }

    @Override
    @Transactional
    public CreateUpdateResponse createTechnicalBaseOnDraft(CreateTechnicalSketchRequest request, MultipartFile file) {
        Draft draft = draftRepository.findById(request.getDraftId())
                .orElseThrow(() -> new AppException(RdErrorCode.SKETCH_DRAFT_NOT_FOUND, "Không tồn tại Draft"));

        if (draft.getDraftStatus() != DraftStatus.APPROVED) {
            throw new AppException(RdErrorCode.SKETCH_DRAFT_NOT_APPROVED, "Draft phải APPROVED");
        }

        if (request.getFabrics() == null || request.getFabrics().isEmpty()) {
            throw new AppException(RdErrorCode.SKETCH_NO_MATERIALS, "Phải có ít nhất 1 nguyên vật liệu");
        }

        Users user = AuthenticationUtil.getCurrentUser();

        TechnicalSketch sketch = new TechnicalSketch();
        sketch.setDraft(draft);
        sketch.setTechnicalSketchName(request.getTechnicalSketchName());
        sketch.setTechnicalSketchType(request.getTechnicalSketchType());
        sketch.setQualify(request.getQualify());
        sketch.setNote(request.getNote());

        sketch.setSketchStatus(SketchStatus.SUBMITTED);
        sketch.setVersion(1);
        sketch.setCreateAt(LocalDate.now());
        sketch.setUpdateAt(LocalDate.now());
        sketch.setUser(user);

        TechnicalSketch savedSketch = technicalSketchRepository.save(sketch);
        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, savedSketch.getId().toString(), ObjectType.SKETCH);
        }

        List<TechnicalSketchFabric> sketchFabrics = new ArrayList<>();
        Set<String> uniqueCheck = new HashSet<>();

        for (TechnicalSketchFabricRequest fabricRequest : request.getFabrics()) {
            FabricCategory fabric = fabricCategoryDomainService.resolveFabric(fabricRequest);

            String key = fabric.getFabricCategoryName() + "_" + fabric.getMaterial();
            if (!uniqueCheck.add(key)) {
                throw new AppException(RdErrorCode.SKETCH_DUPLICATE_MATERIAL, "Trùng vật liệu: " + fabric.getFabricCategoryName());
            }

            if (fabricRequest.getQuantity() == null || fabricRequest.getQuantity() <= 0) {
                throw new AppException(RdErrorCode.SKETCH_MATERIAL_INVALID_QUANTITY, "Số lượng phải > 0");
            }

            TechnicalSketchFabric technicalSketchFabric = new TechnicalSketchFabric();

            technicalSketchFabric.setTechnicalSketch(savedSketch);
            technicalSketchFabric.setFabricCategory(fabric);
            technicalSketchFabric.setQuantity(fabricRequest.getQuantity());
            technicalSketchFabric.setUnit(fabricRequest.getUnit());
            technicalSketchFabric.setNote(fabricRequest.getNote());
            technicalSketchFabric.setQualify(fabricRequest.getQualify());

            sketchFabrics.add(technicalSketchFabric);
        }

        tsfRepository.saveAll(sketchFabrics);

        CreateProposalRequest proposalRequest = new CreateProposalRequest();
        proposalRequest.setTitle("Proposal for " + savedSketch.getTechnicalSketchName());
        proposalRequest.setProposalDescription(savedSketch.getNote());
        proposalRequest.setProposalType(ProposalType.SKETCH);

        Proposal proposal = proposalService.createProposalEntity(proposalRequest);
        proposal.setTechnicalSketch(savedSketch);
        savedSketch.setProposal(proposal);

        return new CreateUpdateResponse(savedSketch.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updateTechnical(UUID id, UpdateTechnicalSketchRequest request, MultipartFile file) {
        TechnicalSketch technicalSketch = technicalSketchRepository.findById(id)
                .orElseThrow(() -> new AppException(RdErrorCode.SKETCH_NOT_FOUND, "Bản vẽ kỹ thuật không tồn tại"));

        if (technicalSketch.getSketchStatus() != SketchStatus.REJECTED_BY_HOD) {
            throw new AppException(RdErrorCode.SKETCH_EDIT_NOT_ALLOWED, "Bạn không thể chỉnh sửa bản vẽ này");
        }

        if (request.getFabrics() == null || request.getFabrics().isEmpty()) {
            throw new AppException(RdErrorCode.SKETCH_NO_MATERIALS, "Phải có ít nhất 1 nguyên vật liệu");
        }

        technicalSketch.setTechnicalSketchName(request.getTechnicalSketchName());
        technicalSketch.setQualify(request.getQualify());
        technicalSketch.setNote(request.getNote());
        technicalSketch.setVersion(technicalSketch.getVersion() + 1);
        technicalSketch.setUpdateAt(LocalDate.now());
        technicalSketch.setSketchStatus(SketchStatus.SUBMITTED);

        tsfRepository.deleteAllByTechnicalSketchId(technicalSketch.getId());

        List<TechnicalSketchFabric> sketchFabrics = new ArrayList<>();
        Set<String> uniqueCheck = new HashSet<>();

        for (TechnicalSketchFabricRequest fabricRequest : request.getFabrics()) {
            FabricCategory fabric = fabricCategoryDomainService.resolveFabric(fabricRequest);

            String key = fabric.getFabricCategoryName() + "_" + fabric.getMaterial();
            if (!uniqueCheck.add(key)) {
                throw new AppException(RdErrorCode.SKETCH_DUPLICATE_MATERIAL, "Trùng vật liệu: " + fabric.getFabricCategoryName());
            }

            if (fabricRequest.getQuantity() == null || fabricRequest.getQuantity() <= 0) {
                throw new AppException(RdErrorCode.SKETCH_MATERIAL_INVALID_QUANTITY, "Số lượng phải > 0");
            }

            TechnicalSketchFabric technicalSketchFabric = new TechnicalSketchFabric();
            technicalSketchFabric.setTechnicalSketch(technicalSketch);
            technicalSketchFabric.setFabricCategory(fabric);
            technicalSketchFabric.setQuantity(fabricRequest.getQuantity());
            technicalSketchFabric.setUnit(fabricRequest.getUnit());
            technicalSketchFabric.setNote(fabricRequest.getNote());
            technicalSketchFabric.setQualify(fabricRequest.getQualify());

            sketchFabrics.add(technicalSketchFabric);
        }

        tsfRepository.saveAll(sketchFabrics);

        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, technicalSketch.getId().toString(), ObjectType.SKETCH);
        }

        Proposal proposal = technicalSketch.getProposal();
        if (proposal != null) {
            proposalService.updateAndResubmitProposal(
                    proposal.getId(),
                    "Proposal for " + technicalSketch.getTechnicalSketchName(),
                    technicalSketch.getNote());
        }

        technicalSketchRepository.save(technicalSketch);

        return new CreateUpdateResponse(technicalSketch.getId());
    }

    @Override
    public TechnicalSketchTableDto toTechnicalSketchTableDto(TechnicalSketch technicalSketch) {
        TechnicalSketchTableDto response = new TechnicalSketchTableDto();
        response.setId(technicalSketch.getId());
        response.setTechnicalSketchName(technicalSketch.getTechnicalSketchName());
        response.setTechnicalSketchType(technicalSketch.getTechnicalSketchType());
        response.setQualify(technicalSketch.getQualify());
        response.setNote(technicalSketch.getNote());
        response.setSketchStatus(technicalSketch.getSketchStatus());
        response.setVersionNo(technicalSketch.getVersion());
        response.setCreateAt(technicalSketch.getCreateAt());
        response.setUpdateAt(technicalSketch.getUpdateAt());
        response.setCreateBy(toUserResponse(technicalSketch.getUser()));
        if (technicalSketch.getDraft() != null) {
            response.setDraftId(technicalSketch.getDraft().getId());
            response.setDraftName(technicalSketch.getDraft().getDraftName());
        }

        Proposal proposal = technicalSketch.getProposal();
        setTechnicalApprovals(response, proposal);
        if (proposal != null) {
            response.setProposalId(proposal.getId());
        }

        if (technicalSketch.getTechnicalSketchFabrics() != null) {
            response.setFabricTechnicalSketches(technicalSketch.getTechnicalSketchFabrics().stream()
                    .filter(tsf -> tsf.getTechnicalSketch() != null)
                    .map(this::toFabricTechnicalSketchResponse)
                    .toList());
        }

        String imageUrl = imageService.getImageUrl(technicalSketch.getId().toString(), ObjectType.SKETCH);
        response.setImageUrl(imageUrl);
        response.setRecordCreated(technicalSketch.getRecords() != null && !technicalSketch.getRecords().isEmpty());

        return response;
    }

    @Override
    public TechnicalSketchDetailDto toTechnicalSketchDetailDto(TechnicalSketch technicalSketch) {
        TechnicalSketchDetailDto response = new TechnicalSketchDetailDto();
        response.setId(technicalSketch.getId());
        response.setTechnicalSketchName(technicalSketch.getTechnicalSketchName());
        response.setTechnicalSketchType(technicalSketch.getTechnicalSketchType());
        response.setQualify(technicalSketch.getQualify());
        response.setNote(technicalSketch.getNote());
        response.setSketchStatus(technicalSketch.getSketchStatus());
        response.setVersionNo(technicalSketch.getVersion());
        response.setCreateAt(technicalSketch.getCreateAt());
        response.setUpdateAt(technicalSketch.getUpdateAt());
        response.setCreateBy(toUserResponse(technicalSketch.getUser()));
        if (technicalSketch.getDraft() != null) {
            response.setDraftId(technicalSketch.getDraft().getId());
            response.setDraftName(technicalSketch.getDraft().getDraftName());
        }

        Proposal proposal = technicalSketch.getProposal();
        setTechnicalApprovals(response, proposal);
        if (proposal != null) {
            response.setProposalId(proposal.getId());
        }

        if (technicalSketch.getTechnicalSketchFabrics() != null) {
            response.setFabricTechnicalSketches(technicalSketch.getTechnicalSketchFabrics().stream()
                    .filter(tsf -> tsf.getTechnicalSketch() != null)
                    .map(this::toFabricTechnicalSketchResponse)
                    .toList());
        }

        String imageUrl = imageService.getImageUrl(technicalSketch.getId().toString(), ObjectType.SKETCH);
        response.setImageUrl(imageUrl);
        response.setRecordCreated(technicalSketch.getRecords() != null && !technicalSketch.getRecords().isEmpty());

        return response;
    }

    private TechnicalSketchFabricResponse toFabricTechnicalSketchResponse(TechnicalSketchFabric technicalSketchFabric) {
        TechnicalSketchFabricResponse response = new TechnicalSketchFabricResponse();

        response.setQuantity(technicalSketchFabric.getQuantity());
        response.setUnit(technicalSketchFabric.getUnit());
        response.setNote(technicalSketchFabric.getNote());
        response.setQualify(technicalSketchFabric.getQualify());

        FabricCategory fabricCategory = technicalSketchFabric.getFabricCategory();
        if (fabricCategory != null) {
            response.setFabricCategoryId(fabricCategory.getId());
            response.setFabricCategoryName(fabricCategory.getFabricCategoryName());
            response.setFabricCategoryCode(fabricCategory.getFabricCategoryCode());
            response.setMaterial(fabricCategory.getMaterial());
        }

        return response;
    }

    private void setTechnicalApprovals(TechnicalSketchTableDto response, Proposal proposal) {
        Set<Approval> approvals = getApprovals(proposal);
        if (approvals != null) {
            response.setApproval(approvals.stream()
                    .map(this::toApprovalResponse)
                    .collect(Collectors.toSet()));
        }
    }

    private void setTechnicalApprovals(TechnicalSketchDetailDto response, Proposal proposal) {
        Set<Approval> approvals = getApprovals(proposal);
        if (approvals != null) {
            response.setApproval(approvals.stream()
                    .map(this::toApprovalResponse)
                    .collect(Collectors.toSet()));
        }
    }

    private Set<Approval> getApprovals(Proposal proposal) {
        if (proposal == null || proposal.getApplication() == null) {
            return null;
        }

        return proposal.getApplication().getApprovals();
    }

    private ApprovalResponse toApprovalResponse(Approval approval) {
        ApprovalResponse response = new ApprovalResponse();
        response.setStepNo(approval.getStepNo());
        response.setApprovedAt(approval.getApprovedAt());
        response.setApprovalStatus(approval.getApprovalStatus());
        response.setComment(approval.getComment());
        response.setApprovedBy(toUserResponse(approval.getUser()));
        return response;
    }

    private UserResponse toUserResponse(Users user) {
        if (user == null) {
            return null;
        }

        UserResponse response = new UserResponse();
        response.setUserId(user.getId());
        response.setFullName(user.getFullName());
        return response;
    }
}
