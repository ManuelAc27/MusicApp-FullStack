package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Album;
import com.musicapp.backend.dominio.puerto.AlbumRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class AlbumRepositoryAdapter implements AlbumRepositoryPort {
    private final SpringDataAlbumRepository repository;
    private final SpringDataArtistaRepository artistaRepo;
    private final SpringDataGeneroRepository generoRepo;

    public AlbumRepositoryAdapter(SpringDataAlbumRepository repository, SpringDataArtistaRepository artistaRepo, SpringDataGeneroRepository generoRepo) {
        this.repository = repository;
        this.artistaRepo = artistaRepo;
        this.generoRepo = generoRepo;
    }

    @Override
    public List<Album> obtenerTodos() {
        return repository.findAll().stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public Optional<Album> obtenerPorId(Long id) {
        return repository.findById(id).map(this::toDomain);
    }

    @Override
    public Album guardar(Album domain) {
        AlbumEntity entity = toEntity(domain);
        return toDomain(repository.save(entity));
    }

    @Override
    public void eliminar(Long id) {
        repository.deleteById(id);
    }

    private Album toDomain(AlbumEntity e) {
        Long artistaId = e.getArtista() != null ? e.getArtista().getId() : null;
        Long generoId = e.getGenero() != null ? e.getGenero().getId() : null;
        return new Album(e.getId(), e.getTitulo(), artistaId, generoId, e.getFechaLanzamiento(), e.getPortadaUrl(), e.getTipo(), e.getTotalCanciones());
    }

    private AlbumEntity toEntity(Album d) {
        AlbumEntity e = new AlbumEntity();
        e.setId(d.getId());
        e.setTitulo(d.getTitulo());
        e.setFechaLanzamiento(d.getFechaLanzamiento());
        e.setPortadaUrl(d.getPortadaUrl());
        e.setTipo(d.getTipo());
        e.setTotalCanciones(d.getTotalCanciones());

        if (d.getArtistaId() != null) {
            e.setArtista(artistaRepo.findById(d.getArtistaId()).orElseThrow(() -> new RuntimeException("Artista no encontrado")));
        }
        if (d.getGeneroId() != null) {
            e.setGenero(generoRepo.findById(d.getGeneroId()).orElseThrow(() -> new RuntimeException("Genero no encontrado")));
        }
        return e;
    }
}