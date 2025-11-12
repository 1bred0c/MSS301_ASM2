package mss301.se181735.config;

import lombok.RequiredArgsConstructor;
import mss301.se181735.pojo.Publisher;
import mss301.se181735.pojo.Game;
import mss301.se181735.repository.PublisherRepository;
import mss301.se181735.repository.GameRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import java.sql.Date;

@Configuration
@RequiredArgsConstructor
public class DataInit implements CommandLineRunner {
    private final PublisherRepository repo1;

    private final GameRepository repo2;


    @Override
    public void run(String... args) throws Exception {
        if (repo1.count() == 0) {
            Publisher en1 = new Publisher();
            en1.setPublisherName("Tuong");
            en1.setCountry("China");
            en1.setActive(true);
            en1.setWebSite("https://www.mss301.com");
            en1.setEstablishedYear(2018);
            repo1.save(en1);

            Publisher en2 = new Publisher();
            en2.setPublisherName("Funko");
            en2.setCountry("USA");
            en2.setActive(true);
            en2.setWebSite("https://www.mss301.com");
            en2.setEstablishedYear(2018);
            repo1.save(en2);

            Game en3 = new Game();
            en3.setGameTitle("Ghost of Tsushima Series 1");
            en3.setCategoryId(1);
            en3.setPublisherId(en1);
            en3.setDescription("Rare");
            en3.setPrice(29.99);
            en3.setReleaseDate(Date.valueOf("2024-05-15"));
            en3.setStockQuantity(150);
            en3.setRating(3);
            repo2.save(en3);

            Game en4 = new Game();
            en4.setGameTitle("Yotei Island Series 1");
            en4.setCategoryId(2);
            en4.setPublisherId(en2);
            en4.setDescription("Ultra Rare");
            en4.setPrice(49.99);
            en4.setReleaseDate(Date.valueOf("2023-11-20"));
            en4.setStockQuantity(75);
            en4.setRating(5);
            repo2.save(en4);

        }
    }
}
