package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.EmailService;
import com.musicapp.backend.infraestructura.adaptadores.salida.bd.*;
import com.musicapp.backend.dominio.modelo.Usuario;
import com.musicapp.backend.dominio.puerto.UsuarioRepositoryPort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;
import java.util.List; // <-- Importante

@RestController
@RequestMapping("/api/solicitudes")
public class SolicitudController {

    private final SpringDataSolicitudRepository solicitudRepo;
    private final UsuarioRepositoryPort usuarioRepo;
    private final EmailService emailService;

    public SolicitudController(SpringDataSolicitudRepository solicitudRepo, 
                               UsuarioRepositoryPort usuarioRepo, 
                               EmailService emailService) {
        this.solicitudRepo = solicitudRepo;
        this.usuarioRepo = usuarioRepo;
        this.emailService = emailService;
    }

    // 1. El usuario pide cambiar su correo
    @PostMapping("/solicitar")
    public ResponseEntity<?> solicitarCambio(@RequestBody Map<String, String> body) {
        Long usuarioId = Long.parseLong(body.get("usuarioId"));
        String nuevoCorreo = body.get("nuevoCorreo");

        // Generar token único
        String token = UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        // Guardar en BD
        SolicitudCambioEntity solicitud = new SolicitudCambioEntity();
        solicitud.setUsuarioId(usuarioId);
        solicitud.setDatoACambiar("correo");
        solicitud.setValorNuevo(nuevoCorreo);
        solicitud.setToken(token);
        solicitud.setEstado("PENDIENTE");
        solicitudRepo.save(solicitud);

        // Enviar correo real al nuevo correo
        String cuerpo = "Hola. Solicitaste cambiar tu correo en MusicApp.\n\n" +
                        "Tu código de verificación (Token) es: " + token + "\n\n" +
                        "Proporciona este código al Administrador para que apruebe tu cambio.";
        
        emailService.enviarCorreo(nuevoCorreo, "Verificación de cambio de correo - MusicApp", cuerpo);

        return ResponseEntity.ok(Map.of("mensaje", "Solicitud enviada. Revisa tu nuevo correo.", "token", token));
    }

    // 2. EL NUEVO ENDPOINT: El admin consulta las pendientes
    @GetMapping("/pendientes")
    public ResponseEntity<?> obtenerPendientes() {
        // Busca en la base de datos usando el estado "PENDIENTE"
        return ResponseEntity.ok(solicitudRepo.findByEstado("PENDIENTE"));
    }

    // 3. El administrador aprueba el cambio
    @PostMapping("/aprobar")
    public ResponseEntity<?> aprobarCambio(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        
        return solicitudRepo.findByToken(token).map(solicitud -> {
            if (!solicitud.getEstado().equals("PENDIENTE")) {
                return ResponseEntity.badRequest().body("Esta solicitud ya fue procesada.");
            }

            // Actualizar el usuario
            Usuario usuario = usuarioRepo.obtenerPorId(solicitud.getUsuarioId()).orElseThrow();
            usuario.setCorreo(solicitud.getValorNuevo());
            usuarioRepo.guardar(usuario);

            // Marcar solicitud como aprobada
            solicitud.setEstado("APROBADO");
            solicitudRepo.save(solicitud);

            return ResponseEntity.ok("Correo actualizado exitosamente a: " + solicitud.getValorNuevo());
        }).orElse(ResponseEntity.badRequest().body("Token inválido o no encontrado."));
    }
}