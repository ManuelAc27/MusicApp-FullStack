package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Genero;

import java.util.List;
import java.util.Optional;

public interface GeneroRepositoryPort {

    List<Genero> obtenerTodos();
    Optional<Genero> obtenerPorId(Long id);
    Genero guardar(Genero genero);
    void eliminar(Long id);
}