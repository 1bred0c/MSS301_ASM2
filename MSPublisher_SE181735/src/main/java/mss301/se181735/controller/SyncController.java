package mss301.se181735.controller;

import lombok.RequiredArgsConstructor;
import mss301.se181735.dto.SyncDto;
import mss301.se181735.service.SyncService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/internal/game")
public class SyncController {

    private final SyncService syncService;

    @PostMapping
    public boolean create(@RequestBody SyncDto request) {
        return syncService.create(request);
    }

    @PutMapping
    public boolean update(@RequestBody SyncDto request) {
        return syncService.update(request);
    }

    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable("id") Integer id) {
        return syncService.delete(id);
    }

}
