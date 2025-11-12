package mss301.se181735.service;

import lombok.RequiredArgsConstructor;
import mss301.se181735.pojo.GameCategory;
import mss301.se181735.repository.GameCategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class GameCategoryServiceImpl implements GameCategoryService {

    private final GameCategoryRepository gameCategoryRepository;

    @Override
    public List<GameCategory> getAll() {
        return gameCategoryRepository.findAll();
    }
}
