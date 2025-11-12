package mss301.se181735.service;

import lombok.RequiredArgsConstructor;
import mss301.se181735.pojo.Publisher;
import mss301.se181735.repository.PublisherRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
@RequiredArgsConstructor
public class PublisherServiceImpl implements PublisherService {

    private final PublisherRepository publisherRepository;

    @Override
    public Publisher findById(Integer id) {
        return publisherRepository.findById(id).orElse(null);
    }
}
