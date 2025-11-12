package mss301.se181735.service;

import lombok.RequiredArgsConstructor;
import mss301.se181735.client.PublisherClient;
import mss301.se181735.client.SyncClient;
import mss301.se181735.dto.GameRequest;
import mss301.se181735.dto.GameResponse;
import mss301.se181735.dto.SyncDto;
import mss301.se181735.pojo.Game;
import mss301.se181735.repository.GameCategoryRepository;
import mss301.se181735.repository.GameRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class GameServiceImpl implements GameService {

    private final GameRepository gameRepository;

    private final GameCategoryRepository gameCategoryRepository;

    private final PublisherClient publisherClient;

    private final SyncClient syncClient;
    @Override
    public List<GameResponse> getAll() {
        List<GameResponse> gameRespons = gameRepository.findAll().stream().map(game -> {
            GameResponse response = new GameResponse();
            response.setGameId(game.getGameId());
            response.setGameTitle(game.getGameTitle());
            response.setDescription(game.getDescription());
            response.setPrice(game.getPrice());
            response.setCategoryName(game.getCategoryId().getCategoryName());
            response.setStock(game.getStockQuantity());
            response.setReleaseDate(game.getReleaseDate());
            response.setRating(game.getRating());
            try {
                response.setPublisherName(publisherClient.getById(game.getPublisherId()).getPublisherName());
            } catch (Exception e) {
                response.setPublisherName("Unknown");
            }
            return response;
        }).toList();
        return gameRespons;
    }

    public GameResponse create(GameRequest requestDto){
        if (requestDto.getGameTitle() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getCategoryId() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getPublisherId() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getDescription() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getPrice() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getStock() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getReleaseDate() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }

        Game newEntity = new Game();
        newEntity.setCategoryId(gameCategoryRepository.getById(requestDto.getCategoryId()));
        newEntity.setPublisherId(requestDto.getPublisherId());
        newEntity.setDescription(requestDto.getDescription());
        newEntity.setPrice(requestDto.getPrice());
        newEntity.setGameTitle(requestDto.getGameTitle());
        newEntity.setStockQuantity(requestDto.getStock());
        newEntity.setReleaseDate(requestDto.getReleaseDate());
        newEntity.setRating(requestDto.getRating());
        gameRepository.save(newEntity);

        SyncDto syncDto = new SyncDto();
        syncDto.setGameId(newEntity.getGameId());
        syncDto.setCategoryId(newEntity.getCategoryId().getCategoryId());
        syncDto.setPublisherId(newEntity.getPublisherId());
        syncDto.setDescription(newEntity.getDescription());
        syncDto.setPrice(newEntity.getPrice());
        syncDto.setGameTitle(newEntity.getGameTitle());
        syncDto.setStockQuantity(newEntity.getStockQuantity());
        syncDto.setReleaseDate(newEntity.getReleaseDate());
        syncDto.setRating(newEntity.getRating());

        boolean syncResult = syncClient.create(syncDto);
        if (!syncResult) {
            throw new RuntimeException("Failed to sync with Sync Service");
        }

        GameResponse gameResponse = new GameResponse();
        gameResponse.setGameId(newEntity.getGameId());
        gameResponse.setCategoryName(newEntity.getCategoryId().getCategoryName());
        gameResponse.setPublisherName(publisherClient.getById(requestDto.getPublisherId()).getPublisherName());
        gameResponse.setDescription(newEntity.getDescription());
        gameResponse.setPrice(newEntity.getPrice());
        gameResponse.setGameTitle(newEntity.getGameTitle());
        gameResponse.setStock(newEntity.getStockQuantity());
        gameResponse.setReleaseDate(newEntity.getReleaseDate());
        gameResponse.setRating(newEntity.getRating());
        return gameResponse;
    }

    public GameResponse update(GameRequest requestDto){
        if (requestDto.getGameTitle() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getCategoryId() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getPublisherId() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getDescription() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getPrice() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getStock() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }
        if (requestDto.getReleaseDate() == null){
            throw new IllegalArgumentException("You have to fill all field");
        }

        Game current = gameRepository.findById(requestDto.getGameId()).orElse(null);
        current.setCategoryId(gameCategoryRepository.getById(requestDto.getCategoryId()));
        current.setPublisherId(requestDto.getPublisherId());
        current.setDescription(requestDto.getDescription());
        current.setPrice(requestDto.getPrice());
        current.setGameTitle(requestDto.getGameTitle());
        current.setStockQuantity(requestDto.getStock());
        current.setReleaseDate(requestDto.getReleaseDate());
        current.setRating(requestDto.getRating());
        gameRepository.save(current);

        SyncDto syncDto = new SyncDto();
        syncDto.setGameId(current.getGameId());
        syncDto.setCategoryId(current.getCategoryId().getCategoryId());
        syncDto.setPublisherId(current.getPublisherId());
        syncDto.setDescription(current.getDescription());
        syncDto.setPrice(current.getPrice());
        syncDto.setGameTitle(current.getGameTitle());
        syncDto.setStockQuantity(current.getStockQuantity());
        syncDto.setReleaseDate(current.getReleaseDate());
        syncDto.setRating(current.getRating());

        boolean syncResult = syncClient.update(syncDto);
        if (!syncResult) {
            throw new RuntimeException("Failed to sync update with Sync Service");
        }


        GameResponse gameResponse = new GameResponse();
        gameResponse.setGameId(current.getGameId());
        gameResponse.setCategoryName(current.getCategoryId().getCategoryName());
        gameResponse.setPublisherName(publisherClient.getById(requestDto.getPublisherId()).getPublisherName());
        gameResponse.setDescription(current.getDescription());
        gameResponse.setPrice(current.getPrice());
        gameResponse.setGameTitle(current.getGameTitle());
        gameResponse.setStock(current.getStockQuantity());
        gameResponse.setReleaseDate(current.getReleaseDate());
        gameResponse.setRating(current.getRating());
        return gameResponse;
    }

    public void delete(Integer id){
        gameRepository.deleteById(id);
        boolean syncResult = syncClient.delete(id);
        if (!syncResult) {
            throw new RuntimeException("Failed to sync deletion with Sync Service");
        }
    }
}
