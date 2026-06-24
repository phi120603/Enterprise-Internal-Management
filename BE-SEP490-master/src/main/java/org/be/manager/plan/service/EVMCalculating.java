package org.be.manager.plan.service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.entity.PlanPhase;
import org.be.manager.entity.PlanTask;
import org.be.manager.enums.TaskType;
import org.be.manager.plan.repository.PlanPhaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static java.time.temporal.ChronoUnit.DAYS;

@Service
@RequiredArgsConstructor
public class EVMCalculating {

    @Autowired
    private PlanPhaseRepository phaseRepository;

    @Transactional
    public List<PlanPhase> getPhasesByPlan(UUID planId) {
        return phaseRepository.findByPlan_Id(planId);
    }

    public double calculateTaskPv(PlanTask task) {
        if(task.getTaskType() == TaskType.EFFORT){
            return task.getPlannedValue();
        }
        if(task.getTaskType() == TaskType.QUANTITY){
            if(task.getProductivitySnapshot() == null || task.getWorkingHoursSnapshot() == null){
                throw new RuntimeException("Task chưa có snapshot productivity");
            }
            return task.getPlannedQuantity() / task.getProductivitySnapshot() * task.getWorkingHoursSnapshot();
        }
        throw new IllegalArgumentException("Unsupported task type");
    }

    public double calculateTaskEv(PlanTask task) {
        double pv = calculateTaskPv(task);
        Double progress = task.getProgress();
        if (progress == null) return 0;
        return progress * pv;
    }

    public double phaseEV(PlanPhase phase) {
        if (phase.getTasks() == null || phase.getTasks().isEmpty()) return 0;

        return phase.getTasks().stream()
                .mapToDouble(this::calculateTaskEv)
                .sum();
    }

    public double phasePV(PlanPhase phase) {
        if (phase.getTasks() == null || phase.getTasks().isEmpty()) return 0;

        return phase.getTasks().stream()
                .mapToDouble(this::calculateTaskPv)
                .sum();
    }

    public double phaseProgress(PlanPhase phase) {
        double pv = phasePV(phase);
        if (pv == 0) return 0;

        return Math.min(phaseEV(phase) / pv, 1);
    }

    public double planEV(UUID planId) {
        List<PlanPhase> phases = getPhasesByPlan(planId);
        if (phases == null || phases.isEmpty()) return 0;

        return phases.stream()
                .mapToDouble(this::phaseEV)
                .sum();
    }

    public double planPV(UUID planId) {
        List<PlanPhase> phases = getPhasesByPlan(planId);
        if (phases == null || phases.isEmpty()) return 0;

        return phases.stream()
                .mapToDouble(this::phasePV)
                .sum();
    }

    public double planProgress(UUID planId) {
        double pv = planPV(planId);
        if (pv == 0) return 0;

        return Math.min(planEV(planId) / pv, 1);
    }

    //Tính PlannedValue cần đạt được trong ngày
    double calculateTaskPVAtDate(PlanTask task, LocalDate today) {
        double pv = calculateTaskPv(task);
        if (today.isBefore(task.getStartDate())) return 0;
        if (today.isAfter(task.getDueDate())) return pv;
        //tổng số ngày = endDate - startDate
        long totalDays = DAYS.between(task.getStartDate(), task.getDueDate()) +1;
        if(totalDays == 0){
            return pv;
        }
        //số ngày đã trôi qua = today - startDate
        long elapsedDays = DAYS.between(task.getStartDate(), today) +1;
        double percent = (double) elapsedDays / totalDays;
        percent = Math.max(0, Math.min(percent, 1));
        double pvAtDate = percent * pv;
        return  Math.min(pvAtDate, pv);
    }

    public double phasePVAtDate(PlanPhase phase, LocalDate today) {
        if (phase.getTasks() == null || phase.getTasks().isEmpty()) return 0;
        return phase.getTasks().stream()
                .mapToDouble(task -> calculateTaskPVAtDate(task, today))
                .sum();
    }

    public double planPVAtDate(UUID planId, LocalDate today) {
        List<PlanPhase> phases = getPhasesByPlan(planId);
        if (phases == null || phases.isEmpty()) return 0;

        return phases.stream()
                .mapToDouble(p -> phasePVAtDate(p, today))
                .sum();
    }

    public double calculateSPI(UUID planId) {
        double ev = planEV(planId);
        double pvToday = planPVAtDate(planId, LocalDate.now());

        if (pvToday == 0) return 0;

        return ev / pvToday;
    }
}
