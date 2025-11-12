package mss301.se181735.config;

import lombok.RequiredArgsConstructor;
import mss301.se181735.pojo.GameCategory;
import mss301.se181735.pojo.Game;
import mss301.se181735.repository.GameCategoryRepository;
import mss301.se181735.repository.GameRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import java.sql.Date;

@Configuration
@RequiredArgsConstructor
public class DataInit implements CommandLineRunner {

    private final GameCategoryRepository repo1;

    private final GameRepository repo2;

    @Override
    public void run(String... args) throws Exception {
        if (repo1.count() == 0) {
            GameCategory en1 = new GameCategory();
            en1.setCategoryName("Action");
            en1.setDescription("Fast-paced gameplay with intense combat and action sequences.");
            en1.setActive(true);
            repo1.save(en1);

            GameCategory en2 = new GameCategory();
            en2.setCategoryName("RPG");
            en2.setDescription("Role-playing games with character development and story-driven gameplay.");
            en2.setActive(true);
            repo1.save(en2);

            Game en3 = new Game();
            en3.setGameTitle("Cyber Legends 2077");
            en3.setCategoryId(en1);
            en3.setPublisherId(1);
            en3.setDescription("Futuristic RPG with open world exploration");
            en3.setPrice(59.99);
            en3.setReleaseDate(Date.valueOf("2025-03-15"));
            en3.setStockQuantity(250);
            en3.setRating(5);
            repo2.save(en3);

            Game en4 = new Game();
            en4.setGameTitle("Warriors of Valhalla");
            en4.setCategoryId(en2);
            en4.setPublisherId(2);
            en4.setDescription("Epic Viking adventure game with Norse mythology");
            en4.setPrice(49.99);
            en4.setReleaseDate(Date.valueOf("2025-02-20"));
            en4.setStockQuantity(180);
            en4.setRating(4);
            repo2.save(en4);
        }
    }
}
