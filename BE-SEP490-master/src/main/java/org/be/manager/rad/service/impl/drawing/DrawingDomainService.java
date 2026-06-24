package org.be.manager.rad.service.impl.drawing;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.entity.Drawing;
import org.be.manager.entity.Plan;
import org.be.manager.entity.Users;
import org.be.manager.enums.DrawingStatus;
import org.be.manager.plan.repository.PlanRepository;
import org.be.manager.rad.dto.request.drawing.CreateDrawingRequest;
import org.be.manager.rad.dto.request.drawing.UpdateDrawingRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.drawing.DrawingDetailDto;
import org.be.manager.rad.dto.response.drawing.DrawingSummaryDto;
import org.be.manager.rad.dto.response.drawing.DrawingTableDto;
import org.be.manager.rad.repository.DrawingRepository;
import org.be.manager.exception.AppException;
import org.be.manager.rad.exception.RdErrorCode;
import org.be.manager.rad.service.interfaces.draft.IDraftDomainService;
import org.be.manager.rad.service.interfaces.drawing.IDrawingDomainService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DrawingDomainService implements IDrawingDomainService {

    @Autowired
    private final DrawingRepository drawingRepository;

    @Autowired
    private final PlanRepository planRepository;

    @Autowired
    private final IDraftDomainService draftDomainService;

    @Override
    @Transactional
    public List<DrawingTableDto> getAllDrawing() {
        List<Drawing> drawingList = drawingRepository.findAllFull();
        return drawingList.stream()
                .map(this::toDrawingTableDto)
                .toList();
    }

    @Override
    @Transactional
    public DrawingDetailDto getDrawingDetail(UUID id) {
        Drawing drawing = drawingRepository.getDrawingDetail(id)
                .orElseThrow(() -> new AppException(RdErrorCode.DRAWING_NOT_FOUND, "Drawing không tồn tại"));

        return toDrawingDetailDto(drawing);
    }

    @Override
    @Transactional
    public CreateUpdateResponse createDrawing(CreateDrawingRequest drawingRequest) {
        Plan plan = planRepository.findById(drawingRequest.getPlanId())
                .orElseThrow(() -> new AppException(RdErrorCode.DRAWING_PLAN_NOT_FOUND, "Kế hoạch không tồn tại"));
        boolean exists = drawingRepository.existsByDrawingNameOrDrawingCode(
                drawingRequest.getDrawingName(),
                drawingRequest.getDrawingCode()
        );

        if (exists) {
            throw new AppException(RdErrorCode.DRAWING_ALREADY_EXISTS, "Bộ sưu tập đã tồn tại trùng với tên hoặc code");
        }

        Users user = AuthenticationUtil.getCurrentUser();

        Drawing drawing = new Drawing();
        drawing.setDrawingName(drawingRequest.getDrawingName());
        drawing.setDrawingCode(drawingRequest.getDrawingCode());

        drawing.setDrawingStatus(DrawingStatus.NOT_STARTED);
        drawing.setCreateAt(LocalDate.now());
        drawing.setUpdateAt(LocalDate.now());
        drawing.setUser(user);

        Drawing savedDrawing = drawingRepository.save(drawing);
        drawing.setPlan(plan);
        planRepository.save(plan);

        return new CreateUpdateResponse(savedDrawing.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updateDrawing(UUID id, UpdateDrawingRequest drawingRequest) {
        Drawing drawing = drawingRepository.findById(id)
                .orElseThrow(() -> new AppException(RdErrorCode.DRAWING_NOT_FOUND, "Bộ sưu tập không tồn tại"));

        boolean exists = drawingRepository.existsByDrawingNameOrDrawingCode(
                drawingRequest.getDrawingName(),
                drawingRequest.getDrawingCode()
        );

        if (exists) {
            throw new AppException(RdErrorCode.DRAWING_ALREADY_EXISTS, "Bộ sưu tập đã tồn tại trùng với tên hoặc code");
        }

        drawing.setDrawingName(drawingRequest.getDrawingName());
        drawing.setDrawingCode(drawingRequest.getDrawingCode());

        drawing.setUpdateAt(LocalDate.now());

        return new CreateUpdateResponse(drawing.getId());
    }

    @Override
    @Transactional
    public List<DrawingSummaryDto> getDrawingOptionsForDraftCreate() {
        return drawingRepository.findAllFull().stream()
                .map(drawing -> new DrawingSummaryDto(drawing.getId(), drawing.getDrawingName()))
                .toList();
    }

    @Override
    public DrawingTableDto toDrawingTableDto(Drawing drawing) {
        DrawingTableDto response = new DrawingTableDto();
        response.setId(drawing.getId());
        response.setDrawingName(drawing.getDrawingName());
        response.setDrawingCode(drawing.getDrawingCode());
        response.setCreateAt(drawing.getCreateAt());
        response.setUpdateAt(drawing.getUpdateAt());
        if (drawing.getPlan() != null) {
            response.setPlanId(drawing.getPlan().getId());
            response.setPlanName(drawing.getPlan().getPlanName());
        }
        response.setCreateBy(toUserResponse(drawing.getUser()));

        return response;
    }

    @Override
    public DrawingDetailDto toDrawingDetailDto(Drawing drawing) {
        DrawingDetailDto response = new DrawingDetailDto();
        response.setId(drawing.getId());
        response.setDrawingName(drawing.getDrawingName());
        response.setDrawingCode(drawing.getDrawingCode());
        response.setCreateAt(drawing.getCreateAt());
        response.setUpdateAt(drawing.getUpdateAt());
        if (drawing.getPlan() != null) {
            response.setPlanId(drawing.getPlan().getId());
            response.setPlanName(drawing.getPlan().getPlanName());
        }
        response.setCreateBy(toUserResponse(drawing.getUser()));

        if (drawing.getDrafts() != null) {
            response.setDrafts(drawing.getDrafts().stream()
                    .map(draftDomainService::toDraftTableDto)
                    .toList());
        }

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
