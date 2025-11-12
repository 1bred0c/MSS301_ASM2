package mss301.se181735.jwt;

import mss301.se181735.pojo.UserAccount;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class CustomUserDetails implements UserDetails {
    private final UserAccount user;

    public CustomUserDetails(UserAccount user) {
        this.user = user;
    }

    //Gui role:
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        String roleName;
        switch (user.getRoleId()) {
            case 1 -> roleName = "ROLE_ADMINISTRATOR";
            case 2 -> roleName = "ROLE_MODERATOR";
            case 3 -> roleName = "ROLE_CONTENTMANAGER ";
            case 4 -> roleName = "ROLE_CUSTOMER";
            default -> roleName = "ROLE_UNKNOWN";
        }
        return List.of(new SimpleGrantedAuthority(roleName));
    }


    @Override public String getPassword() { return user.getPasswordHash(); }

    @Override public String getUsername() { return user.getUsername(); }
    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() {
        return user.isActive();
    }
}