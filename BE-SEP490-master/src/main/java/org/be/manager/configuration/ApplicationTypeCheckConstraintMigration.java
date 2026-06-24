package org.be.manager.configuration;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.InitializingBean;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/**
 * 启动时重建 {@code application.application_type} 上的 CHECK，与 {@link org.be.manager.enums.ApplicationType} 一致，
 * 避免插入 {@code RECORD} 时触发库中原有约束（如 CK__applicati__appli__38996AB5）。
 */
@Component
@Order(0)
@RequiredArgsConstructor
public class ApplicationTypeCheckConstraintMigration implements InitializingBean {

    private final DataSource dataSource;

    private static String bracket(String ident) {
        return "[" + ident.replace("]", "]]") + "]";
    }

    @Override
    public void afterPropertiesSet() throws Exception {
        try (Connection connection = dataSource.getConnection()) {
            connection.setAutoCommit(true);
            String schemaName;
            try (Statement st = connection.createStatement();
                 ResultSet rs =
                         st.executeQuery(
                                 "SELECT SCHEMA_NAME(schema_id) FROM sys.tables WHERE LOWER(name) = N'application'")) {
                if (!rs.next()) {
                    return;
                }
                schemaName = rs.getString(1);
            }

            List<String> constraintNames = new ArrayList<>();
            String sqlList =
                    "SELECT cc.name FROM sys.check_constraints cc "
                            + "INNER JOIN sys.tables t ON cc.parent_object_id = t.object_id "
                            + "INNER JOIN sys.schemas s ON t.schema_id = s.schema_id "
                            + "WHERE LOWER(t.name) = N'application' AND s.name = ? "
                            + "AND cc.definition LIKE N'%application_type%'";
            try (PreparedStatement ps = connection.prepareStatement(sqlList)) {
                ps.setString(1, schemaName);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        constraintNames.add(rs.getString(1));
                    }
                }
            }

            String qSchema = bracket(schemaName);
            String qTable = bracket("application");
            try (Statement st = connection.createStatement()) {
                for (String cn : constraintNames) {
                    st.execute(
                            "ALTER TABLE "
                                    + qSchema
                                    + "."
                                    + qTable
                                    + " DROP CONSTRAINT "
                                    + bracket(cn));
                }
                st.execute(
                        "ALTER TABLE "
                                + qSchema
                                + "."
                                + qTable
                                + " ADD CONSTRAINT CK_application_type_enum CHECK (application_type IN ("
                                + "'PROPOSAL', 'RECORD', 'SOFT_GRN', 'QC', 'RO', 'HARD_GRN', "
                                + "'GIFTING', 'PAYMENT', 'REPORT', 'OUTBOUND_NOTE'))");
            }
        }
    }
}
