package mss301.se181735.service;

import mss301.se181735.dto.GameRequest;
import mss301.se181735.dto.GameResponse;

import java.util.List;

public interface GameService {
    List<GameResponse> getAll();
    GameResponse create(GameRequest requestDto);
    GameResponse update(GameRequest requestDto);
    void delete(Integer id);
}
