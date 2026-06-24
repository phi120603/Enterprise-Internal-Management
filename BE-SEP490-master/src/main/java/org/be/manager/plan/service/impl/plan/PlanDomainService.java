package org.be.manager.plan.service.impl.plan;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.entity.Drawing;
import org.be.manager.entity.Plan;
import org.be.manager.entity.PlanPhase;
import org.be.manager.entity.Project;
import org.be.manager.entity.Users;
import org.be.manager.enums.PlanStatus;
import org.be.manager.enums.PlanType;
import org.be.manager.plan.dto.request.plan.CreatePlanRequest;
import org.be.manager.plan.dto.request.plan.UpdatePlanRequest;
import org.be.manager.plan.dto.response.plan.PlanDetailDto;
import org.be.manager.plan.dto.response.plan.PlanPhaseResponse;
import org.be.manager.plan.dto.response.plan.PlanDrawingResponse;
import org.be.manager.plan.dto.response.plan.PlanProjectResponse;
import org.be.manager.plan.dto.response.plan.PlanTableDto;
import org.be.manager.plan.dto.response.plan.PlanSummaryDto;
import org.be.manager.rad.dto.response.MaterialPlanResponse;
import org.be.manager.rad.repository.TechnicalSketchFabricRepository;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.plan.repository.PlanPhaseRepository;
import org.be.manager.plan.repository.PlanRepository;
import org.be.manager.plan.repository.ProjectRepository;
import org.be.manager.plan.service.EVMCalculating;
import org.be.manager.plan.service.interfaces.plan.IPlanDomainService;
import org.be.manager.exception.AppException;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PlanDomainService implements IPlanDomainService {

    @Autowired
    private final PlanRepository planRepository;

    @Autowired
    private final ProjectRepository projectRepository;

    @Autowired
    private final PlanPhaseRepository planPhaseRepository;

    @Autowired
    private final TechnicalSketchFabricRepository technicalSketchFabricRepository;

    @Autowired
    private final EVMCalculating evmCalculating;

    @Override
    @Transactional
    public List<PlanTableDto> allPlan() {
        List<Plan> plans = planRepository.findAll();
        return plans.stream().map(this::toPlanTableDto).toList();
    }

    @Override
    @Transactional
    public List<PlanSummaryDto> getDesignPlansForCollectionCreate() {
        return planRepository.findAll().stream()
                .filter(plan -> plan.getPlanType() == PlanType.DESIGN)
                .map(this::toPlanSummaryDto)
                .toList();
    }

    @Override
    @Transactional
    public PlanSummaryDto getFirstDoneDesignPlanByProject(UUID projectId) {
        return planRepository.findFirstDonePlanByProjectAndType(projectId, PlanType.DESIGN, PlanStatus.DONE)
                .map(this::toPlanSummaryDto)
                .orElse(null);
    }

    @Override
    @Transactional
    public PlanDetailDto getFirstDoneDesignPlanDetailByProject(UUID projectId) {
        return planRepository.findFirstDonePlanByProjectAndType(projectId, PlanType.DESIGN, PlanStatus.DONE)
                .map(plan -> getPlanDetail(plan.getId()))
                .orElse(null);
    }

    private PlanTableDto toPlanTableDto(Plan plan) {
        PlanTableDto res = new PlanTableDto();
        res.setId(plan.getId());
        res.setPlanName(plan.getPlanName());
        res.setPlanStatus(plan.getPlanStatus());
        res.setPlanType(plan.getPlanType());
        res.setDesignPlanId(plan.getDesignPlan() != null ? plan.getDesignPlan().getId() : null);
        res.setPlanDescription(plan.getPlanDescription());
        res.setProgress(plan.getProgress());
        res.setSpi(plan.getSpi());
        res.setEv(plan.getEv());
        res.setPv(plan.getPv());
        res.setPvAtDate(plan.getPvAtDate());
        res.setCreatedTime(plan.getCreatedTime());
        res.setUpdatedTime(plan.getUpdatedTime());
        res.setStartDate(plan.getStartDate());
        res.setDueDate(plan.getDueDate());
        res.setBudget(plan.getBudget());

        if (plan.getDesignPlan() != null) {
            res.setDesignPlanId(plan.getDesignPlan().getId());
        }

        if (plan.getUser() != null) {
            UserResponse userResponse = new UserResponse();
            userResponse.setUserId(plan.getUser().getId());
            userResponse.setFullName(plan.getUser().getFullName());
            res.setCreator(userResponse);
        }

        if (plan.getProject() != null) {
            PlanProjectResponse planProjectResponse = new PlanProjectResponse();
            planProjectResponse.setProjectId(plan.getProject().getId());
            planProjectResponse.setProjectName(plan.getProject().getProjectName());
            res.setProject(planProjectResponse);
        }

        return res;
    }

    private PlanSummaryDto toPlanSummaryDto(Plan plan) {
        return new PlanSummaryDto(plan.getId(), plan.getPlanName());
    }

    @Override
    public PlanDetailDto getPlanDetail(UUID planId) {

        Plan plan = planRepository.findById(planId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PLAN_NOT_FOUND, "Plan không tồn tại"));

        List<PlanPhase> phases = planPhaseRepository.findByPlan_Id(planId);

        List<PlanPhaseResponse> phaseResponses = phases.stream().map(p -> {
            PlanPhaseResponse res = new PlanPhaseResponse();
            res.setId(p.getId());
            res.setPhaseName(p.getPhaseName());
            res.setPhaseStatus(p.getPhaseStatus());
            res.setCreatedTime(p.getCreatedTime());
            res.setStartDate(p.getStartDate());
            res.setDueDate(p.getDueDate());
            res.setProgress(p.getProgress());
            res.setTaskCount(p.getTasks() != null ? p.getTasks().size() : 0);
            return res;
        }).toList();

        PlanDetailDto response = new PlanDetailDto();
        response.setId(plan.getId());
        response.setPlanName(plan.getPlanName());
        response.setProgress(plan.getProgress());
        response.setSpi(plan.getSpi());
        response.setEv(plan.getEv());
        response.setPv(plan.getPv());
        response.setPvAtDate(plan.getPvAtDate());
        response.setPlanStatus(plan.getPlanStatus());
        response.setPlanType(plan.getPlanType());
        response.setPlanDescription(plan.getPlanDescription());
        response.setCreatedTime(plan.getCreatedTime());
        response.setUpdatedTime(plan.getUpdatedTime());
        response.setStartDate(plan.getStartDate());
        response.setDueDate(plan.getDueDate());
        response.setBudget(plan.getBudget());

        if (plan.getDesignPlan() != null) {
            response.setDesignPlanId(plan.getDesignPlan().getId());
        }

        if (plan.getUser() != null) {
            UserResponse userResponse = new UserResponse();
            userResponse.setUserId(plan.getUser().getId());
            userResponse.setFullName(plan.getUser().getFullName());
            response.setCreator(userResponse);
        }

        List<Drawing> drawings = plan.getDrawings();
        if (drawings != null) {
            response.setDrawings(drawings.stream().map(d -> {
                PlanDrawingResponse drawingResponse = new PlanDrawingResponse();
                drawingResponse.setId(d.getId());
                drawingResponse.setDrawingCode(d.getDrawingCode());
                drawingResponse.setDrawingName(d.getDrawingName());
                drawingResponse.setUpdateAt(d.getUpdateAt());

                if (d.getUser() != null) {
                    UserResponse userResponse = new UserResponse();
                    userResponse.setUserId(d.getUser().getId());
                    userResponse.setFullName(d.getUser().getFullName());
                    drawingResponse.setCreateBy(userResponse);
                }
                return drawingResponse;
            }).toList());
        }

        if (plan.getProject() != null) {
            PlanProjectResponse planProjectResponse = new PlanProjectResponse();
            planProjectResponse.setProjectId(plan.getProject().getId());
            planProjectResponse.setProjectName(plan.getProject().getProjectName());
            response.setProject(planProjectResponse);
        }

        response.setPhases(phaseResponses);
        return response;
    }

    @Override
    @Transactional
    public CreateUpdateResponse createPlan(CreatePlanRequest req) {
        Users currentUser = AuthenticationUtil.getCurrentUser();
        Plan plan = new Plan();

        Project project = projectRepository.getProjectDetail(req.getProjectId())
                .orElseThrow(() -> new AppException(PlanErrorCode.PROJECT_NOT_FOUND, "Không tìm thấy Project"));

        if (req.getDueDate().isBefore(req.getStartDate())) {
            throw new AppException(PlanErrorCode.PLAN_INVALID_DATE_RANGE, "Ngày kết thúc phải sau khi ngày bắt đầu");
        }

        plan.setPlanName(req.getPlanName());
        plan.setPlanDescription(req.getPlanDescription());
        plan.setCreatedTime(LocalDateTime.now());
        plan.setUpdatedTime(LocalDateTime.now());
        plan.setStartDate(req.getStartDate());
        plan.setDueDate(req.getDueDate());
        plan.setBudget(req.getBudget());

        plan.setUser(currentUser);
        plan.setProgress(0.0);
        plan.setSpi(0.0);
        plan.setEv(0.0);
        plan.setPv(0.0);
        plan.setPvAtDate(0.0);
        plan.setPlanStatus(PlanStatus.NOT_STARTED);
        plan.setPlanType(PlanType.DESIGN);
        plan.setProject(project);
        plan.setDrawings(new ArrayList<>());

        return new CreateUpdateResponse(planRepository.save(plan).getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updatePlan(UUID planId, UpdatePlanRequest req) {
        Plan plan = planRepository.findById(planId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PLAN_NOT_FOUND, "Không tìm thấy Plan"));

        if (req.getDueDate().isBefore(req.getStartDate())) {
            throw new AppException(PlanErrorCode.PLAN_INVALID_DATE_RANGE, "Ngày kết thúc phải sau khi ngày bắt đầu");
        }

        plan.setPlanName(req.getPlanName());
        plan.setPlanDescription(req.getPlanDescription());
        plan.setStartDate(req.getStartDate());
        plan.setDueDate(req.getDueDate());
        plan.setBudget(req.getBudget());
        plan.setUpdatedTime(LocalDateTime.now());

        updatePlanProgressAndStatus(planId);

        planRepository.save(plan);
        return new CreateUpdateResponse(plan.getId());
    }

    @Override
    @Transactional
        public CreateUpdateResponse createProductionPlan(CreatePlanRequest createPlanRequest, Plan designPlan) {
        Project project = projectRepository.getProjectDetail(createPlanRequest.getProjectId())
                .orElseThrow(() -> new AppException(PlanErrorCode.PROJECT_NOT_FOUND, "Không tìm thấy Project"));

        Users currentUser = AuthenticationUtil.getCurrentUser();
        Plan plan = new Plan();

        plan.setPlanName(createPlanRequest.getPlanName());
        plan.setPlanDescription(createPlanRequest.getPlanDescription());
        plan.setCreatedTime(LocalDateTime.now());
        plan.setUpdatedTime(LocalDateTime.now());
        if (createPlanRequest.getStartDate().isBefore(designPlan.getDueDate())) {
            throw new AppException(PlanErrorCode.PLAN_PRODUCTION_START_BEFORE_DESIGN_END, "Production phải bắt đầu sau khi ngày kết thúc của design plan");
        }
        if (createPlanRequest.getDueDate().isBefore(createPlanRequest.getStartDate())) {
            throw new AppException(PlanErrorCode.PLAN_INVALID_DATE_RANGE, "Due date phải sau start date");
        }
        plan.setStartDate(createPlanRequest.getStartDate());
        plan.setDueDate(createPlanRequest.getDueDate());
        plan.setBudget(designPlan.getBudget());

        plan.setUser(currentUser);
        plan.setProgress(0.0);
        plan.setSpi(0.0);
        plan.setEv(0.0);
        plan.setPv(0.0);
        plan.setPvAtDate(0.0);
        plan.setPlanStatus(PlanStatus.NOT_STARTED);
        plan.setPlanType(PlanType.PRODUCTION);
        plan.setDesignPlan(designPlan);
        plan.setProject(project);
        plan.setDrawings(new ArrayList<>());

        return new CreateUpdateResponse(planRepository.save(plan).getId());
    }

    @Override
    @Transactional
    public void updatePlanProgressAndStatus(UUID planId) {
        Plan plan = planRepository.findById(planId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PLAN_NOT_FOUND, "Plan không tồn tại"));

        double progress = evmCalculating.planProgress(planId);
        plan.setProgress(progress);
        plan.setSpi(evmCalculating.calculateSPI(planId));
        plan.setEv(evmCalculating.planEV(planId));
        plan.setPv(evmCalculating.planPV(planId));
        plan.setPvAtDate(evmCalculating.planPVAtDate(planId, LocalDate.now()));

        PlanStatus planStatus;
        if (progress == 0) {
            planStatus = PlanStatus.NOT_STARTED;
        } else if (progress >= 1) {
            planStatus = PlanStatus.DONE;
        } else {
            planStatus = PlanStatus.IN_PROGRESS;
        }
        plan.setPlanStatus(planStatus);

        plan.setUpdatedTime(LocalDateTime.now());
    }

    @Override
    @Transactional
    public List<MaterialPlanResponse> calculateMaterial(UUID planId, double wasteRate) {
        Plan plan = planRepository.findById(planId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PLAN_NOT_FOUND, "Plan không tồn tại"));

        if (plan.getBudget() == null || plan.getBudget() <= 0) {
            throw new AppException(PlanErrorCode.PLAN_NO_BUDGET, "Plan chưa có số lượng sản xuất (budget)");
        }

        int quantity = plan.getBudget();
        Map<String, MaterialPlanResponse> resultMap = new HashMap<>();

        technicalSketchFabricRepository.findLatestApprovedByPlanId(planId).forEach(tsf -> {
            String fabricName = tsf.getFabricCategory().getFabricCategoryName();
            double perUnit = tsf.getQuantity();
            double total = perUnit * quantity * (1 + wasteRate);

            if (resultMap.containsKey(fabricName)) {
                MaterialPlanResponse existing = resultMap.get(fabricName);
                existing.setTotalQuantity(existing.getTotalQuantity() + total);
            } else {
                resultMap.put(fabricName, new MaterialPlanResponse(
                        fabricName,
                        perUnit,
                        quantity,
                        wasteRate,
                        total,
                        tsf.getUnit()
                ));
            }
        });

        if (resultMap.isEmpty()) {
            throw new AppException(PlanErrorCode.PLAN_NO_MATERIALS, "Không có nguyên vật liệu cho plan này");
        }

        return new ArrayList<>(resultMap.values());
    }
}
