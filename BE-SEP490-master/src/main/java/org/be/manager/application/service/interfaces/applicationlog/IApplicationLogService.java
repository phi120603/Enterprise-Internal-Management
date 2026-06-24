package org.be.manager.application.service.interfaces.applicationlog;

import org.be.manager.entity.Application;

public interface IApplicationLogService {
    void createLog(Application application,
                   String action,
                   String oldStatus,
                   String newStatus,
                   String note,
                   int stepNo,
                   boolean isCreateNewApplication,
                   boolean isReviewApplication);
}
