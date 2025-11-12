package mss301.se181735.client;

import mss301.se181735.dto.SyncDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "sync-client", url = "${client.service.url}")
public interface SyncClient {
    @PostMapping("/api/internal/game")
    boolean create(@RequestBody SyncDto syncDto);

    @PutMapping("/api/internal/game")
    boolean update(@RequestBody SyncDto syncDto);

    @DeleteMapping("/api/internal/game/{id}")
    boolean delete(@PathVariable("id") Integer id);
}
