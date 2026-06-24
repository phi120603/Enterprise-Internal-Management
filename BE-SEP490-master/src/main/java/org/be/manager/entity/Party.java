package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Party")

public class Party extends BaseEntity {

    private LocalDate createAt;

    private String partyName;
    private String partyAddress;
    @Lob
    private String description;
    private String partyNumberPhone;
    private String partyEmail;

    @Enumerated(EnumType.STRING)
    private PartyStatus partyStatus;

    @Enumerated(EnumType.STRING)
    private PartyType partyType;
    @OneToMany(mappedBy = "party", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MaterialSubcontractorSource> materialSubcontractorSource;
}
