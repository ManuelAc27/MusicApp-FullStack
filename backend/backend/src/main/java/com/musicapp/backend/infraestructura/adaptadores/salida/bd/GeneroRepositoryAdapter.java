package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Genero;
import com.musicapp.backend.dominio.puerto.GeneroRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class GeneroRepositoryAdapter implements GeneroRepositoryPort {

    private final SpringDataGeneroRepository springDataRepository;

    public GeneroRepositoryAdapter(SpringDataGeneroRepository springDataRepository) {
        this.springDataRepository = springDataRepository;
    }

    @Override
    public List<Genero> obtenerTodos() {
        return springDataRepository.findAll()
                .stream()
                .map(this::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Genero> obtenerPorId(Long id) {
        return springDataRepository.findById(id).map(this::toDomain);
    }

    @Override
    public Genero guardar(Genero genero) {
        GeneroEntity entity = toEntity(genero);
        GeneroEntity guardado = springDataRepository.save(entity);
        return toDomain(guardado);
    }

    @Override
    public void eliminar(Long id) {
        springDataRepository.deleteById(id);
    }

    private Genero toDomain(GeneroEntity entity) {
        return new Genero(
                entity.getId(),
                entity.getNombre(),
                entity.getDescripcion(),
                entity.getImagenUrl()
        );
    }

    private GeneroEntity toEntity(Genero genero) {
        GeneroEntity entity = new GeneroEntity();
        entity.setId(genero.getId());
        entity.setNombre(genero.getNombre());
        entity.setDescripcion(genero.getDescripcion());
        entity.setImagenUrl(genero.getImagenUrl());
        return entity;
    }
}