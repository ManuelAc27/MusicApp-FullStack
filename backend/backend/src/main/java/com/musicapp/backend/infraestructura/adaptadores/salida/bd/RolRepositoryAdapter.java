package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.Rol;
import com.musicapp.backend.dominio.puerto.RolRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class RolRepositoryAdapter implements RolRepositoryPort {

    private final SpringDataRolRepository springDataRepository;

    public RolRepositoryAdapter(SpringDataRolRepository springDataRepository) {
        this.springDataRepository = springDataRepository;
    }

    @Override
    public List<Rol> obtenerTodos() {
        return springDataRepository.findAll()
                .stream()
                .map(this::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Rol> obtenerPorId(Long id) {
        return springDataRepository.findById(id).map(this::toDomain);
    }

    @Override
    public Rol guardar(Rol rol) {
        RolEntity entity = toEntity(rol);
        RolEntity guardado = springDataRepository.save(entity);
        return toDomain(guardado);
    }

    @Override
    public void eliminar(Long id) {
        springDataRepository.deleteById(id);
    }

    private Rol toDomain(RolEntity entity) {
        return new Rol(entity.getId(), entity.getNombre(), entity.getDescripcion());
    }

    private RolEntity toEntity(Rol rol) {
        RolEntity entity = new RolEntity();
        entity.setId(rol.getId());
        entity.setNombre(rol.getNombre());
        entity.setDescripcion(rol.getDescripcion());
        return entity;
    }
}