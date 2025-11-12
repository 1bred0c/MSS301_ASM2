package mss301.se181735.service;

import lombok.RequiredArgsConstructor;
import mss301.se181735.dto.SyncDto;
import mss301.se181735.pojo.Publisher;
import mss301.se181735.pojo.Game;
import mss301.se181735.repository.PublisherRepository;
import mss301.se181735.repository.GameRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
@RequiredArgsConstructor
public class SyncServiceImpl implements SyncService {

    private final GameRepository gameRepository;

    private final PublisherRepository publisherRepository;

    @Override
    public boolean create(SyncDto dto) {
        try {
            Publisher currentPublisher = publisherRepository.findById(dto.getPublisherId()).orElseThrow();
            Game newGame = new Game();
            newGame.setGameTitle(dto.getGameTitle());
            newGame.setPublisherId(currentPublisher);
            newGame.setCategoryId(dto.getCategoryId());
            newGame.setDescription(dto.getDescription());
            newGame.setPrice(dto.getPrice());
            newGame.setStockQuantity(dto.getStockQuantity());
            newGame.setReleaseDate(dto.getReleaseDate());
            newGame.setRating(dto.getRating());
            gameRepository.save(newGame);
            return true;
        } catch (Exception e) {
            return false;
        }

    }

    @Override
    public boolean update(SyncDto dto) {
        try{
            Publisher currentPublisher = publisherRepository.findById(dto.getPublisherId()).orElseThrow();
            Game existingGame = gameRepository.findById(dto.getGameId()).orElseThrow();

            existingGame.setGameTitle(dto.getGameTitle());
            existingGame.setPublisherId(currentPublisher);
            existingGame.setCategoryId(dto.getCategoryId());
            existingGame.setDescription(dto.getDescription());
            existingGame.setPrice(dto.getPrice());
            existingGame.setStockQuantity(dto.getStockQuantity());
            existingGame.setReleaseDate(dto.getReleaseDate());
            existingGame.setRating(dto.getRating());
            gameRepository.save(existingGame);
         return true;
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public boolean delete(Integer id) {
        try {
            gameRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
