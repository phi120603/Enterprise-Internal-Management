package org.be.manager.configuration;

import org.be.manager.constant.ApiConstant;
import org.be.manager.security.service.MyAppUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;


@EnableWebSecurity
@Configuration
public class SpringSecurityConfig {

    @org.springframework.beans.factory.annotation.Value("${app.cors.allowed-origins}")
    private List<String> allowedOrigins;

    @Autowired
    private MyAppUserService myAppUserService;


    @Autowired JwtTokenFilter jwtTokenFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider auth = new DaoAuthenticationProvider(myAppUserService);
        auth.setPasswordEncoder(passwordEncoder());
        return auth;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authenticationProvider(authenticationProvider())
                .formLogin(login -> login.disable())
                .logout(logout -> logout.logoutUrl("/logout"))
                .exceptionHandling(ex -> ex.accessDeniedPage("/access_denied"))
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(auth -> auth
                                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                                .requestMatchers("/error").permitAll()

                                // ── Auth ─────────────────────────────────────────────────────────────
                                .requestMatchers(ApiConstant.Authentication.AUTH, ApiConstant.Authentication.AUTH + "/").permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Authentication.AUTH + ApiConstant.Authentication.FORGOT_PASSWORD).permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Authentication.AUTH + ApiConstant.Authentication.RESET_PASSWORD).permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Authentication.AUTH + ApiConstant.Authentication.LOGOUT).permitAll()

                                // ── Users (legacy — no /api/auth prefix) ─────────────────────────────
                                // me / profile
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.LEGACY_USERS + ApiConstant.User.ME).authenticated()
                                // user management
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.CREATE_USER).authenticated()
                                // password
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.FORGOT_PASSWORD_LEGACY).permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.RESET_PASSWORD_LEGACY).permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.CHANGE_PASSWORD_LEGACY_TYPO).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.CHANGE_PASSWORD_LEGACY).authenticated()

                                // ── Users (/api/auth/users) ───────────────────────────────────────────
                                // me / profile
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.USERS + ApiConstant.User.ME).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.User.USERS + ApiConstant.User.ME).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.USERS + ApiConstant.User.PROFILE_IMAGE_PATTERN).authenticated()
                                // user listing / management
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.USERS + ApiConstant.User.ALL_USERS).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.USERS + ApiConstant.User.USER_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.USERS + ApiConstant.User.USER_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.User.USERS + ApiConstant.User.USER_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.User.USERS + ApiConstant.User.USER_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.USERS + ApiConstant.User.MANAGER_USER_CREATE).authenticated()
                                // password
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.USERS + ApiConstant.User.CHANGE_PASSWORD).authenticated()

                                // ── Departments ───────────────────────────────────────────────────────
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Departments.DEPARTMENTS + ApiConstant.Departments.ALL_DEPARTMENTS).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Departments.DEPARTMENTS + ApiConstant.Departments.DEPARTMENT_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Departments.DEPARTMENTS + ApiConstant.Departments.DEPARTMENT_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Departments.DEPARTMENTS + ApiConstant.Departments.DEPARTMENT_CREATE).authenticated()

                                // ── Notifications ─────────────────────────────────────────────────────
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Notification.NOTIFICATION).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Notification.NOTIFICATION + ApiConstant.Notification.NOTIFICATION_UNREAD).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Notification.NOTIFICATION + ApiConstant.Notification.CREATE_NOTIFICATION_FOR_ALL).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Notification.NOTIFICATION + ApiConstant.Notification.READ_NOTIFICATION_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Notification.NOTIFICATION + ApiConstant.Notification.READ_ALL_NOTIFICATION).authenticated()

                                // ── HOD / Approval ────────────────────────────────────────────────────
                                // staff / department
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Hod.HOD + ApiConstant.Hod.STAFF_USER_CREATE).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Hod.HOD + ApiConstant.Hod.STAFF_USER_CREATE).authenticated()

                                // ── Applications ──────────────────────────────────────────────────────
                                // application list
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.ALL_APPLICATION).authenticated()
                                // proposals
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.ALL_PROPOSAL).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.PROPOSAL_DETAIL_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.PROPOSAL_BY_APP_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.PROPOSAL_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.PROPOSAL_REJECT_PATTERN).authenticated()
                                // qc
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.ALL_QC_REL).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_QC).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.QC_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.QC_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.QC_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.QC_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.QC_REJECT_PATTERN).authenticated()
                                   .requestMatchers(HttpMethod.GET, ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_QC).authenticated()
                                // replacement orders
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.ALL_REPLACEMENT_ORDER).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_REPLACEMENT_ORDER).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_REPLACEMENT_ORDER).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.REPLACEMENT_ORDER_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.REPLACEMENT_ORDER_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.REPLACEMENT_ORDER_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.REPLACEMENT_ORDER_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.REPLACEMENT_ORDER_REJECT_PATTERN).authenticated()
                                // hard GRN
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.ALL_HARD_GRN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_HARD_GRN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_HARD_GRN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.HARD_GRN_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.HARD_GRN_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.HARD_GRN_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.HARD_GRN_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.HARD_GRN_REJECT_PATTERN).authenticated()
                                // outbound notes
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.ALL_OUTBOUND_NOTE).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_OUTBOUND_NOTE).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATE_OUTBOUND_NOTE).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.OUTBOUND_NOTE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.OUTBOUND_NOTE_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.OUTBOUND_NOTE_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.OUTBOUND_NOTE_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Application.APPLICATION + ApiConstant.Application.OUTBOUND_NOTE_REJECT_PATTERN).authenticated()
                                // scoped form-context detail
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATEHARDGRN_SOFTGRN_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATEQC_SOFTGRN_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATEREPLACEMENTORDER_SOFTGRN_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATEOUTBOUNDNOTE_HARDGRN_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.UPDATEOUTBOUNDNOTE_HARDGRN_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATEOUTBOUNDNOTE_TECHNICAL_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.UPDATEOUTBOUNDNOTE_TECHNICAL_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.CREATEOUTBOUNDNOTE_QC_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Application.APPLICATION + ApiConstant.Application.UPDATEOUTBOUNDNOTE_QC_DETAIL_PATTERN).authenticated()

                                // ── Records ───────────────────────────────────────────────────────────
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Records.RECORDS).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Records.RECORDS + ApiConstant.Records.CREATE_RECORD).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Records.RECORDS + ApiConstant.Records.RECORD_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Records.RECORDS + ApiConstant.Records.RECORD_APPROVE).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Records.RECORDS + ApiConstant.Records.RECORD_REJECT).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Records.RECORDS + ApiConstant.Records.CREATE_RECORD_OUTBOUND_NOTE_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Records.RECORDS + ApiConstant.Records.CREATE_RECORD_SKETCH_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Records.RECORDS + ApiConstant.Records.CREATE_RECORD_VENDOR_DETAIL_PATTERN).authenticated()

                                // ── RD / Drawings ─────────────────────────────────────────────────────
                                // drawings
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.ALL_DRAWING).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.RND.DRAWING + ApiConstant.RND.CREATE_DRAWING).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.DRAWING_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.RND.DRAWING + ApiConstant.RND.DRAWING_UPDATE_BY_ID_PATTERN).authenticated()
                                // drafts
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.ALL_DRAFT).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.RND.DRAWING + ApiConstant.RND.CREATE_DRAFT).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.DRAFT_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.RND.DRAWING + ApiConstant.RND.DRAFT_UPDATE_BY_ID_PATTERN).authenticated()
                                // fabric / categories
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.ALL_FABRIC).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.RND.DRAWING + ApiConstant.RND.FABRIC_CATEGORIES).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.CATEGORY_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.RND.DRAWING + ApiConstant.RND.CATEGORY_UPDATE_BY_ID_PATTERN).authenticated()
                                // technical
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.ALL_TECHNICAL).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.RND.DRAWING + ApiConstant.RND.CREATE_TECHNICAL).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.RND.DRAWING + ApiConstant.RND.TECHNICAL_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.RND.DRAWING + ApiConstant.RND.TECHNICAL_UPDATE_BY_ID_PATTERN).authenticated()

                                // ── Plans ─────────────────────────────────────────────────────────────
                                // projects
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.ALL_PROJECT).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Plan.PLAN + ApiConstant.Plan.CREATE_PROJECT).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.CREATE_PROJECT).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PROJECT_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PROJECT_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PROJECT_BY_ID_PATTERN).authenticated()
                                // plans
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.ALL_PLAN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Plan.PLAN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Plan.PLAN + ApiConstant.Plan.CREATE_PLAN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.CREATE_PLAN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PLAN_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PLAN_MATERIALS_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PLAN_MATERIALS_PATTERN).authenticated()
                                // phases
                                .requestMatchers(HttpMethod.POST, ApiConstant.Plan.PLAN + ApiConstant.Plan.PHASES).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PHASE_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PHASE_BY_ID_PATTERN).authenticated()
                                // tasks / executions
                                .requestMatchers(HttpMethod.POST, ApiConstant.Plan.PLAN + ApiConstant.Plan.TASKS).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Plan.PLAN + ApiConstant.Plan.TASK_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Plan.PLAN + ApiConstant.Plan.EXECUTIONS).authenticated()
                                // productivity
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Plan.PLAN + ApiConstant.Plan.PRODUCTIVITY_BY_ID_PATTERN).authenticated()

                                // ── Inventory (warehouse / soft GRN / items) ──────────────────────────
                                // soft GRN
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.ALL_SOFT_GRN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.CREATE_SOFT_GRN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.CREATE_SOFT_GRN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.CREATE_SOFT_GRN_SKETCH_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.SOFT_GRN_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.SOFT_GRN_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.SOFT_GRN_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.SOFT_GRN_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.SOFT_GRN_REJECT_PATTERN).authenticated()
                                // warehouse
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.ALL_WAREHOUSE).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.CREATE_WAREHOUSE).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.WAREHOUSE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.UPDATE_WAREHOUSE_PATTERN).authenticated()
                                // items
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.ALL_ITEM).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.ITEM_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.ITEM_BY_ID_PATTERN).authenticated()
                                // alt base path (/api/inventory — soft GRN)
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.ALL_SOFT_GRN).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.CREATE_SOFT_GRN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.CREATE_SOFT_GRN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.CREATE_SOFT_GRN_SKETCH_DETAIL_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.SOFT_GRN_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.SOFT_GRN_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.SOFT_GRN_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.SOFT_GRN_APPROVE_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.SOFT_GRN_REJECT_PATTERN).authenticated()
                                // alt base path — warehouse
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.ALL_WAREHOUSE).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.CREATE_WAREHOUSE).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.WAREHOUSE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.UPDATE_WAREHOUSE_PATTERN).authenticated()
                                // alt base path — items
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.ALL_ITEM).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.ITEM_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.ITEM_BY_ID_PATTERN).authenticated()

                                // ── Partners ──────────────────────────────────────────────────────────
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Partners.PARTNERS).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Partners.PARTNERS).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Partners.PARTNERS + ApiConstant.Partners.PARTNER_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Partners.PARTNERS + ApiConstant.Partners.PARTNER_BY_ID_PATTERN).authenticated()

                                // ── Images ────────────────────────────────────────────────────────────
                                .requestMatchers(HttpMethod.POST, ApiConstant.Images.IMAGES + ApiConstant.Images.UPLOAD).authenticated()

                                // ── Permission Management ─────────────────────────────────────────────
                                .requestMatchers(HttpMethod.GET, ApiConstant.PermManagement.PERMISSIONS).authenticated()
                                .requestMatchers(HttpMethod.GET, ApiConstant.PermManagement.PERMISSIONS + ApiConstant.PermManagement.PERM_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT, ApiConstant.PermManagement.PERMISSIONS + ApiConstant.PermManagement.PERM_BY_ID_PATTERN).authenticated()

                                // ── Roles ─────────────────────────────────────────────────────────────
                                .requestMatchers(HttpMethod.GET, ApiConstant.Roles.ROLES + ApiConstant.Roles.ALL_ROLES).authenticated()

                                // ── BOD / Vendors ─────────────────────────────────────────────────────
                                // vendors
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Bod.BOD + ApiConstant.Bod.VENDORS).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Bod.BOD + ApiConstant.Bod.CREATE_VENDOR).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Bod.BOD + ApiConstant.Bod.CREATE_VENDOR).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Bod.BOD + ApiConstant.Bod.VENDOR_UPDATE_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Bod.BOD + ApiConstant.Bod.VENDOR_BY_ID_PATTERN).authenticated()

                                /** ── Not in frontend api-routes ──────────────────────────────────────────── **/
                                // Users (legacy — no /api/auth prefix)
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.LEGACY_USERS + ApiConstant.User.ME).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.CREATE_USER).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.FORGOT_PASSWORD_LEGACY).permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.RESET_PASSWORD_LEGACY).permitAll()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.CHANGE_PASSWORD_LEGACY_TYPO).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.User.LEGACY_USERS + ApiConstant.User.CHANGE_PASSWORD_LEGACY).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.User.USERS + ApiConstant.User.TRANSFER_DEPARTMENT_PATTERN).authenticated()

                                // Users — profile image
                                .requestMatchers(HttpMethod.GET,  ApiConstant.User.USERS + ApiConstant.User.PROFILE_IMAGE_PATTERN).authenticated()

                                // Applications — proposal create, qc create
                                .requestMatchers(HttpMethod.POST, ApiConstant.Application.APPLICATION + ApiConstant.Application.PROPOSAL_REL).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Application.APPLICATION + ApiConstant.Application.QC_REL).authenticated()

                                // Inventory — backfill weighted average
                                .requestMatchers(HttpMethod.POST, ApiConstant.Inventory.INVENTORY + ApiConstant.Inventory.BACKFILL_WEIGHTED_AVERAGE).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Inventory.INVENTORY_ALT + ApiConstant.Inventory.BACKFILL_WEIGHTED_AVERAGE).authenticated()

                                // ── Material / Product legacy inventory (no FE api-routes) ──
                                .requestMatchers(HttpMethod.GET,  ApiConstant.MaterialInventories.MATERIAL_INVENTORY + ApiConstant.MaterialInventories.ALL_MATERIAL_INVENTORY).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.MaterialInventories.MATERIAL_INVENTORY + ApiConstant.MaterialInventories.MATERIAL_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.ProductsInventories.PRODUCTS_INVENTORY + ApiConstant.ProductsInventories.ALL_PRODUCTS_INVENTORY).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.ProductsInventories.PRODUCTS_INVENTORY + ApiConstant.ProductsInventories.PRODUCT_BY_ID_PATTERN).authenticated()

                                // ── Contractors (no FE api-routes) ──
                                .requestMatchers(HttpMethod.GET,  ApiConstant.MaterialInventories.MATERIAL_INVENTORY + ApiConstant.MaterialInventories.ALL_MATERIAL_INVENTORY).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.MaterialInventories.MATERIAL_INVENTORY + ApiConstant.MaterialInventories.MATERIAL_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.ProductsInventories.PRODUCTS_INVENTORY + ApiConstant.ProductsInventories.ALL_PRODUCTS_INVENTORY).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.ProductsInventories.PRODUCTS_INVENTORY + ApiConstant.ProductsInventories.PRODUCT_BY_ID_PATTERN).authenticated()

                                // ── Partners (no FE api-routes) ──
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Partners.PARTNERS).authenticated()
                                .requestMatchers(HttpMethod.POST, ApiConstant.Partners.PARTNERS).authenticated()
                                .requestMatchers(HttpMethod.GET,  ApiConstant.Partners.PARTNERS + ApiConstant.Partners.PARTNER_BY_ID_PATTERN).authenticated()
                                .requestMatchers(HttpMethod.PUT,  ApiConstant.Partners.PARTNERS + ApiConstant.Partners.PARTNER_BY_ID_PATTERN).authenticated()

                                // ── Images (no FE api-routes) ──
                                .requestMatchers(HttpMethod.POST, ApiConstant.Images.IMAGES + ApiConstant.Images.UPLOAD).authenticated()

                                .anyRequest().authenticated()
                );
        http.addFilterBefore(jwtTokenFilter,
                org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class);


        return http.build();
    }
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(allowedOrigins);
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}