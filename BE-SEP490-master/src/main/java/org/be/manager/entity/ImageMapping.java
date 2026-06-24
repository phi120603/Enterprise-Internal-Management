package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import lombok.*;
import org.be.manager.enums.ObjectType;
import java.util.Date;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Builder
@Table(name = "Image_Mapping")
public class ImageMapping extends BaseEntity{
    @Column(name = "File_Path")
    private String filePath;
    @Column(name = "Object_Id")
    private String objectId;
    @Column(name = "Create_At")
    private Date createAt;

    //enum
    @Column(name = "Object_Type")
    @Enumerated(EnumType.STRING)
    private ObjectType objectType;

    /// /Relation
    //Imges
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Image_Id")
    @JsonIgnore
    private Images images;

}
