package mss301.se181735.repository;

import mss301.se181735.pojo.GameCategory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GameCategoryRepository extends JpaRepository<GameCategory, Integer> {
}
