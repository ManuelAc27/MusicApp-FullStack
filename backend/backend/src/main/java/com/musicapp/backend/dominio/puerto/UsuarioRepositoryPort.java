package com.musicapp.backend.dominio.puerto;

import com.musicapp.backend.dominio.modelo.Usuario;
import java.util.List;
import java.util.Optional;

public interface UsuarioRepositoryPort {
    List<Usuario> obtenerTodos();
    Optional<Usuario> obtenerPorId(Long id);
    Usuario guardar(Usuario usuario);
    void eliminar(Long id);
    String obtenerRolPorUsuarioId(Long usuarioId);
}