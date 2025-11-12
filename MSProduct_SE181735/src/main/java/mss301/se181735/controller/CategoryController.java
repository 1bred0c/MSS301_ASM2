package mss301.se181735.controller;

import lombok.RequiredArgsConstructor;
import mss301.se181735.pojo.GameCategory;
import mss301.se181735.service.GameCategoryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/category")
@RequiredArgsConstructor
public class CategoryController {

    private final GameCategoryService service;

    @GetMapping
    public List<GameCategory> getCategories(){
        return service.getAll();
    }
}
