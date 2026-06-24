package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "Project")
public class Project extends BaseEntity {
    @Column(name = "project_name", nullable = false)
    private String projectName;

    @Column(name = "Created_Time")
    private LocalDateTime createdTime;

    @Column(name = "description")
    @Lob
    private String description;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Plan> plans;
}