package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Album;
import java.util.List;
import java.util.Optional;

public interface AlbumRepositoryPort {
    List<Album> obtenerTodos();
    Optional<Album> obtenerPorId(Long id);
    Album guardar(Album album);
    void eliminar(Long id);
}