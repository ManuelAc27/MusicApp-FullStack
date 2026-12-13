package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import com.musicapp.backend.dominio.modelo.PlanSuscripcion;
import com.musicapp.backend.dominio.puerto.PlanSuscripcionRepositoryPort;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class PlanSuscripcionRepositoryAdapter implements PlanSuscripcionRepositoryPort {

    private final SpringDataPlanSuscripcionRepository springDataRepository;

    public PlanSuscripcionRepositoryAdapter(SpringDataPlanSuscripcionRepository springDataRepository) {
        this.springDataRepository = springDataRepository;
    }

    @Override
    public List<PlanSuscripcion> obtenerTodos() {
        return springDataRepository.findAll()
                .stream()
                .map(this::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public Optional<PlanSuscripcion> obtenerPorId(Long id) {
        return springDataRepository.findById(id).map(this::toDomain);
    }

    @Override
    public PlanSuscripcion guardar(PlanSuscripcion plan) {
        PlanSuscripcionEntity entity = toEntity(plan);
        PlanSuscripcionEntity guardado = springDataRepository.save(entity);
        return toDomain(guardado);
    }

    @Override
    public void eliminar(Long id) {
        springDataRepository.deleteById(id);
    }

    private PlanSuscripcion toDomain(PlanSuscripcionEntity entity) {
        return new PlanSuscripcion(
                entity.getId(),
                entity.getNombre(),
                entity.getPrecioMensual(),
                entity.getCalidadAudio(),
                entity.getPermiteDescargas(),
                entity.getSinAnuncios(),
                entity.getMaxDispositivos(),
                entity.getActivo()
        );
    }

    private PlanSuscripcionEntity toEntity(PlanSuscripcion plan) {
        PlanSuscripcionEntity entity = new PlanSuscripcionEntity();
        entity.setId(plan.getId());
        entity.setNombre(plan.getNombre());
        entity.setPrecioMensual(plan.getPrecioMensual());
        entity.setCalidadAudio(plan.getCalidadAudio());
        entity.setPermiteDescargas(plan.getPermiteDescargas());
        entity.setSinAnuncios(plan.getSinAnuncios());
        entity.setMaxDispositivos(plan.getMaxDispositivos());
        entity.setActivo(plan.getActivo());
        return entity;
    }
}