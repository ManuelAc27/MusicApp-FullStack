package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Artista;

import java.util.List;
import java.util.Optional;

public interface ArtistaRepositoryPort {

    List<Artista> obtenerTodos();

    Optional<Artista> obtenerPorId(Long id);

    Artista guardar(Artista artista);

    void eliminar(Long id);
}