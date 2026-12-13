package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Playlist;
import com.musicapp.backend.dominio.puerto.PlaylistRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class PlaylistRepositoryAdapter implements PlaylistRepositoryPort {
    private final SpringDataPlaylistRepository repository;
    private final SpringDataUsuarioRepository usuarioRepo;

    public PlaylistRepositoryAdapter(SpringDataPlaylistRepository repository, SpringDataUsuarioRepository usuarioRepo) {
        this.repository = repository;
        this.usuarioRepo = usuarioRepo;
    }

    @Override
    public List<Playlist> obtenerTodos() {
        return repository.findAll().stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public Optional<Playlist> obtenerPorId(Long id) {
        return repository.findById(id).map(this::toDomain);
    }

    @Override
    public Playlist guardar(Playlist domain) {
        PlaylistEntity entity = toEntity(domain);
        return toDomain(repository.save(entity));
    }

    @Override
    public void eliminar(Long id) {
        repository.deleteById(id);
    }

    private Playlist toDomain(PlaylistEntity e) {
        Long usuarioId = e.getUsuario() != null ? e.getUsuario().getId() : null;
        return new Playlist(e.getId(), e.getNombre(), e.getDescripcion(), usuarioId, e.getPortadaUrl(), e.getPublica(), e.getTotalCanciones());
    }

    private PlaylistEntity toEntity(Playlist d) {
        PlaylistEntity e = new PlaylistEntity();
        e.setId(d.getId());
        e.setNombre(d.getNombre());
        e.setDescripcion(d.getDescripcion());
        e.setPortadaUrl(d.getPortadaUrl());
        e.setPublica(d.getPublica());
        e.setTotalCanciones(d.getTotalCanciones());

        if (d.getUsuarioId() != null) {
            e.setUsuario(usuarioRepo.findById(d.getUsuarioId()).orElseThrow(() -> new RuntimeException("Usuario no encontrado")));
        }
        return e;
    }
}