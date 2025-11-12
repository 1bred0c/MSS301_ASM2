package mss301.se181735.config;

import mss301.se181735.pojo.UserAccount;
import mss301.se181735.repository.UserAccountRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import java.sql.Date;
import java.time.LocalDate;

@Configuration
public class DataInit implements CommandLineRunner {

    private final UserAccountRepository repo;

    public DataInit(UserAccountRepository repo) { this.repo = repo; }

    @Override
    public void run(String... args) throws Exception {
        if (repo.count() == 0) {
            UserAccount userAccount1 = new UserAccount();
            userAccount1.setUsername("admin");
            userAccount1.setFullName("System Admin");
            userAccount1.setPasswordHash("hashed_pwd_1");
            userAccount1.setPhoneNumber("0901234567");
            userAccount1.setRoleId(1);
            userAccount1.setActive(true);
            userAccount1.setCreatedDate(Date.valueOf("2024-10-15"));
            repo.save(userAccount1);

            UserAccount userAccount2 = new UserAccount();
            userAccount2.setUsername("moderator1");
            userAccount2.setFullName("Alice Customer");
            userAccount2.setPasswordHash("@2");
            userAccount2.setRoleId(4);
            userAccount2.setActive(true);
            userAccount2.setCreatedDate(Date.valueOf("2024-10-15"));
            userAccount2.setPhoneNumber("0901234567");
            repo.save(userAccount2);

            UserAccount userAccount3 = new UserAccount();
            userAccount3.setUsername("content_mgr");
            userAccount3.setFullName("Jane Manager");
            userAccount3.setPasswordHash("@2");
            userAccount3.setRoleId(2);
            userAccount3.setActive(true);
            userAccount3.setCreatedDate(Date.valueOf("2024-10-15"));
            userAccount3.setPhoneNumber("0901234567");
            repo.save(userAccount3);

            UserAccount userAccount4 = new UserAccount();
            userAccount4.setUsername("customer1");
            userAccount4.setFullName("John Moderator ");
            userAccount4.setPasswordHash("@2");
            userAccount4.setRoleId(4);
            userAccount4.setActive(false);
            userAccount4.setCreatedDate(Date.valueOf("2024-10-15"));
            userAccount4.setPhoneNumber("0901234567");
            repo.save(userAccount4);


        }
    }
}
