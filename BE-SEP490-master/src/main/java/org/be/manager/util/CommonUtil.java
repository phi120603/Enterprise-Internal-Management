package org.be.manager.util;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

public class CommonUtil {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_OFFSET_DATE_TIME;

    public static String nvl(String v) {
        return v != null ? v : "";
    }

    public static String toIsoString(LocalDateTime d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return d.atOffset(ZoneOffset.UTC).format(ISO);
    }

    public static String formatPaymentAmount(BigDecimal amount) {
        if (amount == null) return "0";
        return amount.stripTrailingZeros().toPlainString();
    }

    public static UUID parseUuid(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        try {
            return UUID.fromString(raw.trim());
        } catch (IllegalArgumentException ex) {
            return null;
        }
    }

    public static String normalize(String value) {
        return value == null ? "" : value.trim().toLowerCase(java.util.Locale.ROOT);
    }

    public static String compact(String value) {
        if (value == null || value.isBlank()) {
            return "";
        }
        return value.replaceAll("[^a-z0-9]", "");
    }

    private static final tools.jackson.databind.ObjectMapper JSON_MAPPER = new tools.jackson.databind.ObjectMapper();

    public static tools.jackson.databind.JsonNode parseQcNote(String note) {
        if (note == null || note.isBlank() || !note.trim().startsWith("{")) {
            return JSON_MAPPER.createObjectNode();
        }
        try {
            return JSON_MAPPER.readTree(note.trim());
        } catch (Exception ex) {
            return JSON_MAPPER.createObjectNode();
        }
    }

    public static int pickInt(tools.jackson.databind.JsonNode root, String... keys) {
        for (String key : keys) {
            tools.jackson.databind.JsonNode node = root.path(key);
            if (!node.isMissingNode() && !node.isNull()) {
                return node.asInt(0);
            }
        }
        return 0;
    }

    public static String pickText(tools.jackson.databind.JsonNode root, String... keys) {
        for (String key : keys) {
            tools.jackson.databind.JsonNode node = root.path(key);
            if (!node.isMissingNode() && !node.isNull()) {
                return node.asString("");
            }
        }
        return "";
    }

    public static String jsonEsc(String s) {
        if (s == null) {
            return "";
        }
        return s.replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r");
    }
}
