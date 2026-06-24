package org.be.manager.configuration;

import lombok.Getter;
import lombok.Setter;
import org.be.manager.entity.Users;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

@Getter
@Setter

public class MyUserDetail implements UserDetails {

    private final Users myAppUser;
    private final List<GrantedAuthority> authorities;

    public MyUserDetail(Users myAppUser) {
        this.myAppUser = myAppUser;
        this.authorities = myAppUser.getDepartmentUserRoles()
                .stream()
                .filter(dur -> dur.getRole() != null && dur.getDepartment() != null)
                .map(dur -> {
                    String roleName = dur.getRole().getCodeRole().name();
                    String departmentCode = dur.getDepartment().getDepartmentCode();
                    return new SimpleGrantedAuthority(roleName + "_" + departmentCode);
                })
                .collect(Collectors.toList());
    }

    public Users getMyAppUser() {
        return myAppUser;
    }
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return authorities;
    }

    @Override
    public String getPassword() {
        return myAppUser.getPassword();
    }

    @Override
    public String getUsername() {
        return myAppUser.getEmail();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}