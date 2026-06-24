package org.be.manager.rad.service.interfaces.sketch;

import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailPerms;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTablePerms;

import java.util.UUID;

public interface ITechnicalSketchPermService {
    void checkTechnicalListView();

    TechnicalSketchTablePerms buildTechnicalSketchTablePerms();

    void checkTechnicalDetailView(UUID id);

    TechnicalSketchDetailPerms buildTechnicalSketchDetailPerms(UUID id);

    void checkTechnicalCreate();

    void checkTechnicalUpdate(UUID id);
}
