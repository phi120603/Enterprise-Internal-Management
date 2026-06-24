package org.be.manager.plan.repository;

import org.be.manager.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProjectRepository extends JpaRepository<Project, UUID> {
    @Query("""
    SELECT p FROM Project p
    LEFT JOIN FETCH p.plans
""")
    List<Project> findAllFull();

    @Query("""
    SELECT p FROM Project p
    LEFT JOIN FETCH p.plans
    WHERE p.id = :id
""")
    Optional<Project> getProjectDetail(@Param("id") UUID id);
}
