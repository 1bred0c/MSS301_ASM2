package mss301.se181735.service;

import org.springframework.security.core.userdetails.UserDetails;

public interface AccountService {
    UserDetails loadUser(String username);
}
