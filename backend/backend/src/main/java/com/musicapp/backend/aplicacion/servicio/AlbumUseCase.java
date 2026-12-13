package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Album;
import com.musicapp.backend.dominio.puerto.AlbumRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AlbumUseCase {
    private final AlbumRepositoryPort repositoryPort;

    public AlbumUseCase(AlbumRepositoryPort repositoryPort) {
        this.repositoryPort = repositoryPort;
    }

    public List<Album> obtenerTodos() { return repositoryPort.obtenerTodos(); }
    public Optional<Album> obtenerPorId(Long id) { return repositoryPort.obtenerPorId(id); }
    public Album guardar(Album album) { return repositoryPort.guardar(album); }
    public void eliminar(Long id) { repositoryPort.eliminar(id); }
}