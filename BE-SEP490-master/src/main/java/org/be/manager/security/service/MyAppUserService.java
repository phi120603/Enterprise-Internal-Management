package org.be.manager.security.service;

import org.be.manager.configuration.MyUserDetail;
import org.be.manager.entity.Users;
import org.be.manager.enums.UserStatus;
import org.be.manager.security.repository.MyAppUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class MyAppUserService implements UserDetailsService {
    @Autowired
    private MyAppUserRepository repository;

    public MyAppUserService(MyAppUserRepository repo) {
        this.repository = repo;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Users user = repository.findByEmailWithRoles(email)
                .orElseThrow(() -> new UsernameNotFoundException("Not found: " + email));
        if (user.getUserStatus() != UserStatus.ACTIVE) {
            throw new DisabledException("Account is deactivated");
        }
        return new MyUserDetail(user);
    }
}
