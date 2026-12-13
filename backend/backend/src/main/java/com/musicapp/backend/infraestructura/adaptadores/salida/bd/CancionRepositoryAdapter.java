package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Cancion;
import com.musicapp.backend.dominio.puerto.CancionRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class CancionRepositoryAdapter implements CancionRepositoryPort {
    private final SpringDataCancionRepository repository;
    private final SpringDataAlbumRepository albumRepo;

    public CancionRepositoryAdapter(SpringDataCancionRepository repository, SpringDataAlbumRepository albumRepo) {
        this.repository = repository;
        this.albumRepo = albumRepo;
    }

    @Override
    public List<Cancion> obtenerTodos() {
        return repository.findAll().stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public Optional<Cancion> obtenerPorId(Long id) {
        return repository.findById(id).map(this::toDomain);
    }

    @Override
    public Cancion guardar(Cancion domain) {
        CancionEntity entity = toEntity(domain);
        return toDomain(repository.save(entity));
    }

    @Override
    public void eliminar(Long id) {
        repository.deleteById(id);
    }

    private Cancion toDomain(CancionEntity e) {
        Long albumId = e.getAlbum() != null ? e.getAlbum().getId() : null;
        return new Cancion(e.getId(), e.getTitulo(), albumId, e.getDuracionSegundos(), e.getArchivoUrl(), e.getNumeroPista(), e.getLetra(), e.getReproducciones(), e.getExplicito());
    }

    private CancionEntity toEntity(Cancion d) {
        CancionEntity e = new CancionEntity();
        e.setId(d.getId());
        e.setTitulo(d.getTitulo());
        e.setDuracionSegundos(d.getDuracionSegundos());
        e.setArchivoUrl(d.getArchivoUrl());
        e.setNumeroPista(d.getNumeroPista());
        e.setLetra(d.getLetra());
        e.setReproducciones(d.getReproducciones());
        e.setExplicito(d.getExplicito());

        if (d.getAlbumId() != null) {
            e.setAlbum(albumRepo.findById(d.getAlbumId()).orElseThrow(() -> new RuntimeException("Album no encontrado")));
        }
        return e;
    }
}