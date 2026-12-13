package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Usuario;
import com.musicapp.backend.dominio.puerto.UsuarioRepositoryPort;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class UsuarioRepositoryAdapter implements UsuarioRepositoryPort {
    private final SpringDataUsuarioRepository repository;

    public UsuarioRepositoryAdapter(SpringDataUsuarioRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Usuario> obtenerTodos() {
        return repository.findAll().stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public Optional<Usuario> obtenerPorId(Long id) {
        return repository.findById(id).map(this::toDomain);
    }

    @Override
    public Usuario guardar(Usuario domain) {
        UsuarioEntity entity = toEntity(domain);
        return toDomain(repository.save(entity));
    }

    @Override
    public void eliminar(Long id) {
        repository.deleteById(id);
    }
        @Override
    public String obtenerRolPorUsuarioId(Long usuarioId) {
        String sql = "SELECT r.nombre FROM rol r INNER JOIN usuario_rol ur ON r.id = ur.rol_id WHERE ur.usuario_id = ?";
        try {
            return jdbcTemplate.queryForObject(sql, String.class, usuarioId);
        } catch (Exception e) {
            return "USER"; // Si no tiene rol, es USER
        }
    }

    private Usuario toDomain(UsuarioEntity e) {
        return new Usuario(e.getId(), e.getNombre(), e.getCorreo(), e.getPasswordHash(), e.getAvatarUrl(), e.getFechaNacimiento(), e.getPais(), e.getActivo(), e.getDescripcion());
    }
        @Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbcTemplate;

    private UsuarioEntity toEntity(Usuario d) {
        UsuarioEntity e = new UsuarioEntity();
        e.setId(d.getId());
        e.setNombre(d.getNombre());
        e.setCorreo(d.getCorreo());
        e.setPasswordHash(d.getPasswordHash());
        e.setAvatarUrl(d.getAvatarUrl());
        e.setFechaNacimiento(d.getFechaNacimiento());
        e.setPais(d.getPais());
        e.setActivo(d.getActivo());
        e.setDescripcion(d.getDescripcion());
        return e;
    }
}