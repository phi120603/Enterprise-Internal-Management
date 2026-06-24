package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Hard_Grn")
public class HardGrn extends BaseEntity {
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "QC_Id")
    @JsonIgnore
    private QC qc;

    @OneToMany(mappedBy = "hardGrn",fetch = FetchType.LAZY)
    @JsonIgnore
    private List<OutboundNote> OutboundNotes;
}
