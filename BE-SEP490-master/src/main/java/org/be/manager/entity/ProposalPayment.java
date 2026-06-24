package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Proposal_Payment")
public class ProposalPayment extends BaseEntity{
    @Column(name = "Description")
    private String description;
    @Column(name = "Amount")
    private String amount;
    @Column(name = "Currency")
    private String currency;

    /// /Relation
    //Application
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;
}
