package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Playlist;
import com.musicapp.backend.dominio.puerto.PlaylistRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlaylistUseCase {
    private final PlaylistRepositoryPort repositoryPort;

    public PlaylistUseCase(PlaylistRepositoryPort repositoryPort) {
        this.repositoryPort = repositoryPort;
    }

    public List<Playlist> obtenerTodos() { return repositoryPort.obtenerTodos(); }
    public Optional<Playlist> obtenerPorId(Long id) { return repositoryPort.obtenerPorId(id); }
    public Playlist guardar(Playlist playlist) { return repositoryPort.guardar(playlist); }
    public void eliminar(Long id) { repositoryPort.eliminar(id); }
}