package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SpringDataSolicitudRepository extends JpaRepository<SolicitudCambioEntity, Long> {
    Optional<SolicitudCambioEntity> findByToken(String token);
    List<SolicitudCambioEntity> findByEstado(String estado); // <-- IMPORTANTE
}