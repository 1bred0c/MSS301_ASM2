package mss301.se181735.controller;

import lombok.RequiredArgsConstructor;
import mss301.se181735.dto.GameRequest;
import mss301.se181735.dto.GameResponse;
import mss301.se181735.jwt.RequireAuth;
import mss301.se181735.service.GameService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/game")
@RequiredArgsConstructor
public class GameController {

    private final GameService service;

    @GetMapping
    public List<GameResponse> getAll(){
        return service.getAll();
    }

    @PostMapping
    @RequireAuth(roles = {"ADMINISTRATOR"})
    public ResponseEntity<GameResponse> create (@RequestBody GameRequest dto){

        return ResponseEntity.ok(service.create(dto));
    }

    @PutMapping
    @RequireAuth(roles = {"ADMINISTRATOR"})
    public ResponseEntity<GameResponse> update (@RequestBody GameRequest dto){
        return ResponseEntity.ok(service.update(dto));
    }

    @DeleteMapping("/{id}")
    @RequireAuth(roles = {"ADMINISTRATOR"})
    public ResponseEntity<String> delete (@PathVariable Integer id){
        service.delete(id);
        return ResponseEntity.ok("Game with ID " + id + " has been deleted.");
    }

}
