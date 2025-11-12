package mss301.se181735;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class MsProductSe181735Application {

    public static void main(String[] args) {
        SpringApplication.run(MsProductSe181735Application.class, args);
    }

}
