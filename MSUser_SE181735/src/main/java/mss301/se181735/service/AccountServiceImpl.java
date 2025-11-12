package mss301.se181735.service;

import mss301.se181735.jwt.CustomUserDetails;
import mss301.se181735.pojo.UserAccount;
import mss301.se181735.repository.UserAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AccountServiceImpl implements AccountService, UserDetailsService {

    @Autowired
    private UserAccountRepository userAccountRepository;
    //Fix tham số
    @Override
    public UserDetails loadUser(String username) {
        Optional<UserAccount> optional = userAccountRepository.findByUsername(username);
        if (optional.isEmpty()) {
            throw new UsernameNotFoundException("User not found");
        }
        UserAccount user = optional.get();
        return new CustomUserDetails(user);
    }


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return loadUser(username);
    }
}
