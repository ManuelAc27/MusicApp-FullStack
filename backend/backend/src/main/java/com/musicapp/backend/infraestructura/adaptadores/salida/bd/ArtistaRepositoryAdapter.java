package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Artista;
import com.musicapp.backend.dominio.puerto.ArtistaRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class ArtistaRepositoryAdapter implements ArtistaRepositoryPort {

    private final SpringDataArtistaRepository springDataRepository;

    public ArtistaRepositoryAdapter(SpringDataArtistaRepository springDataRepository) {
        this.springDataRepository = springDataRepository;
    }

    @Override
    public List<Artista> obtenerTodos() {
        return springDataRepository.findAll()
                .stream()
                .map(this::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Artista> obtenerPorId(Long id) {
        return springDataRepository.findById(id).map(this::toDomain);
    }

    @Override
    public Artista guardar(Artista artista) {
        ArtistaEntity entity = toEntity(artista);
        ArtistaEntity guardado = springDataRepository.save(entity);
        return toDomain(guardado);
    }

    @Override
    public void eliminar(Long id) {
        springDataRepository.deleteById(id);
    }

    // Convertir Entity -> Dominio
    private Artista toDomain(ArtistaEntity entity) {
        return new Artista(
                entity.getId(),
                entity.getNombre(),
                entity.getBiografia(),
                entity.getPaisOrigen(),
                entity.getImagenUrl(),
                entity.getVerificado(),
                entity.getOyentesMensuales(),
                entity.getFechaDebut()
        );
    }

    // Convertir Dominio -> Entity
    private ArtistaEntity toEntity(Artista artista) {
        ArtistaEntity entity = new ArtistaEntity();
        entity.setId(artista.getId());
        entity.setNombre(artista.getNombre());
        entity.setBiografia(artista.getBiografia());
        entity.setPaisOrigen(artista.getPaisOrigen());
        entity.setImagenUrl(artista.getImagenUrl());
        entity.setVerificado(artista.getVerificado());
        entity.setOyentesMensuales(artista.getOyentesMensuales());
        entity.setFechaDebut(artista.getFechaDebut());
        return entity;
    }
}