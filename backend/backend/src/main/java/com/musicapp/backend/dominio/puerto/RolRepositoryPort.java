package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Rol;

import java.util.List;
import java.util.Optional;

public interface RolRepositoryPort {

    List<Rol> obtenerTodos();
    Optional<Rol> obtenerPorId(Long id);
    Rol guardar(Rol rol);
    void eliminar(Long id);
}