package org.be.manager.bod.service.interfaces.partner;

import java.util.UUID;

public interface IPartnerPermService {
    void checkList();

    void checkGetById(UUID id);

    void checkCreate();

    void checkUpdate(UUID id);
}