package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Cancion;
import java.util.List;
import java.util.Optional;

public interface CancionRepositoryPort {
    List<Cancion> obtenerTodos();
    Optional<Cancion> obtenerPorId(Long id);
    Cancion guardar(Cancion cancion);
    void eliminar(Long id);
}