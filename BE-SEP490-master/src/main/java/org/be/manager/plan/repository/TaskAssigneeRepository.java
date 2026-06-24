package org.be.manager.plan.repository;

import org.be.manager.entity.TaskAssignee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface TaskAssigneeRepository extends JpaRepository<TaskAssignee, UUID> {
}
