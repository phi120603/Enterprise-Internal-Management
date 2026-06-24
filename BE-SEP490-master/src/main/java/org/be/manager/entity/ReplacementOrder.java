package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Replacement_Order")
public class ReplacementOrder extends BaseEntity {
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "QC_Id")
    @JsonIgnore
    private QC qc;
}
