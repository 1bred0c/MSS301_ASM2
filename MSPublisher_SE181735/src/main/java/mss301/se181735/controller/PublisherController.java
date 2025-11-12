package mss301.se181735.controller;

import lombok.RequiredArgsConstructor;
import mss301.se181735.pojo.Publisher;
import mss301.se181735.service.PublisherService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/publisher")
@RequiredArgsConstructor
public class PublisherController {

    private final PublisherService publisherService;

    @GetMapping("/{id}")
    public Publisher getById(@PathVariable  int id) {
        return publisherService.findById(id);
    }
}
