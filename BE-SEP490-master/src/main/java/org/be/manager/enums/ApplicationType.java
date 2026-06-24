package org.be.manager.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum ApplicationType {
    PROPOSAL("PROPOSAL"),
    RECORD("RECORD"),
    SOFT_GRN("SOFT_GRN"),
    QC("QC"),
    RO("REPLACEMENT_ORDER"),
    HARD_GRN("HARD_GRN"),
    GIFTING("GIFTING"),
    PAYMENT("PAYMENT"),
    REPORT("REPORT"),
    OUTBOUND_NOTE("OUTBOUND_NOTE");

    private final String jsonName;

    ApplicationType(String jsonName) {
        this.jsonName = jsonName;
    }

    @JsonValue
    public String getJsonName() {
        return jsonName;
    }

    @JsonCreator
    public static ApplicationType fromJson(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        for (ApplicationType t : values()) {
            if (t.jsonName.equals(value) || t.name().equals(value)) {
                return t;
            }
        }
        throw new IllegalArgumentException("Unknown ApplicationType: " + value);
    }

    public static String toVietnamese(ApplicationType type) {
        if (type == null) return "N/A";

        switch (type) {
            case PROPOSAL:    return "Đơn đề xuất";
            case RECORD:      return "Biên bản";
            case SOFT_GRN:    return "Đơn nhập kho mềm";
            case QC:          return "Đơn kiểm định chất lượng";
            case RO:          return "Đơn sản xuất bù";
            case HARD_GRN:    return "Đơn nhập kho cứng";
            case OUTBOUND_NOTE: return "Đơn xuất kho";
            case GIFTING:     return "Quà tặng";
            case PAYMENT:     return "Thanh toán";
            case REPORT:      return "Báo cáo";
            default:          return "N/A";
        }
    }
}
