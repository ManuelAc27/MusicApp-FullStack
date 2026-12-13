package com.musicapp.backend.aplicacion.servicio;

import com.musicapp.backend.dominio.modelo.Usuario;
import com.musicapp.backend.dominio.puerto.UsuarioRepositoryPort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioUseCase {
    private final UsuarioRepositoryPort repositoryPort;

    public UsuarioUseCase(UsuarioRepositoryPort repositoryPort) {
        this.repositoryPort = repositoryPort;
    }

    public List<Usuario> obtenerTodos() { return repositoryPort.obtenerTodos(); }
    public Optional<Usuario> obtenerPorId(Long id) { return repositoryPort.obtenerPorId(id); }
    public Usuario guardar(Usuario usuario) { return repositoryPort.guardar(usuario); }
    public void eliminar(Long id) { repositoryPort.eliminar(id); }
}