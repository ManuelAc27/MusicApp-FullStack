package com.musicapp.backend.infraestructura.adaptadores.salida.bd;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface SpringDataRecuperacionRepository extends JpaRepository<RecuperacionPasswordEntity, Long> {
    Optional<RecuperacionPasswordEntity> findByCorreoAndTokenAndUsadoFalse(String correo, String token);
}