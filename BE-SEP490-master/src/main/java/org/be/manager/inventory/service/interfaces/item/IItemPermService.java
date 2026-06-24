package org.be.manager.inventory.service.interfaces.item;

import org.be.manager.inventory.dto.response.item.ItemDetailPerms;
import org.be.manager.inventory.dto.response.item.ItemTablePerms;

import java.util.UUID;

public interface IItemPermService {

    void checkList();

    void checkGetDetail(UUID id);

    void checkUpdateBasicInfo(UUID id);

    ItemTablePerms buildItemTablePerms();

    ItemDetailPerms buildItemDetailPerms(UUID id);
}
