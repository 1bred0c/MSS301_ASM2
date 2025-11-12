package mss301.se181735.pojo;
import jakarta.persistence.*;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.sql.Date;

@Entity
@Table(name = "user_account")
@RequiredArgsConstructor
@Data
public class UserAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer userId;

    private String fullName;
    private String username;

    private String passwordHash;
    private String phoneNumber;
    private Integer roleId;

    private boolean isActive;


    private Date createdDate;
}
