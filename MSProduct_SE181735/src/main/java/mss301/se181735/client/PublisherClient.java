package mss301.se181735.client;

import mss301.se181735.dto.PublisherDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "ms-publisher-se181735", url = "${client.service.url}")
public interface PublisherClient {
    @GetMapping("/api/publisher/{id}")
    PublisherDto getById(@PathVariable("id") Integer id);

}
