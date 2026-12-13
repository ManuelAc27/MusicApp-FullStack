package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Playlist;
import java.util.List;
import java.util.Optional;

public interface PlaylistRepositoryPort {
    List<Playlist> obtenerTodos();
    Optional<Playlist> obtenerPorId(Long id);
    Playlist guardar(Playlist playlist);
    void eliminar(Long id);
}