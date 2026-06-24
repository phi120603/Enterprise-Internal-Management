package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ImageStatus;

import java.util.Date;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Images")
public class Images extends BaseEntity{
    @Column(name = "File_Path")
    private String filePath;
    @Column(name = "File_Name")
    private String fileName;
    @Column(name = "Create_At")
    private Date createAt;

    //enum
    @Column(name = "Image_Status")
    @Enumerated(EnumType.STRING)
    private ImageStatus imageStatus;

    ////Relation
    //ImageMapping
    @OneToMany(mappedBy = "images", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ImageMapping> imageMappings;
}
