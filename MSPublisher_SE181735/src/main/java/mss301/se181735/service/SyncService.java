package mss301.se181735.service;


import mss301.se181735.dto.SyncDto;

public interface SyncService {
    boolean create(SyncDto dto);
    boolean update(SyncDto dto);
    boolean delete(Integer id);

}
