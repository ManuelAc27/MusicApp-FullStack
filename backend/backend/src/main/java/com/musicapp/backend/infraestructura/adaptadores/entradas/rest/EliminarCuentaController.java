package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.EmailService;
import com.musicapp.backend.dominio.modelo.Usuario;
import com.musicapp.backend.dominio.puerto.UsuarioRepositoryPort;
import com.musicapp.backend.infraestructura.adaptadores.salida.bd.RecuperacionPasswordEntity;
import com.musicapp.backend.infraestructura.adaptadores.salida.bd.SpringDataRecuperacionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/api/eliminar-cuenta")
public class EliminarCuentaController {

    private final SpringDataRecuperacionRepository tokenRepo;
    private final UsuarioRepositoryPort usuarioRepo;
    private final EmailService emailService;

    public EliminarCuentaController(SpringDataRecuperacionRepository tokenRepo, UsuarioRepositoryPort usuarioRepo, EmailService emailService) {
        this.tokenRepo = tokenRepo;
        this.usuarioRepo = usuarioRepo;
        this.emailService = emailService;
    }

    // 1. Solicitar token de eliminación
    @PostMapping("/solicitar")
    public ResponseEntity<?> solicitarEliminacion(@RequestBody Map<String, String> body) {
        String correoDestino = body.get("correo"); // Correo real donde llega el token
        // Generamos el token
        String token = String.format("%06d", new Random().nextInt(999999));
        
        // Guardamos el token asociado al correo destino
        RecuperacionPasswordEntity solicitud = new RecuperacionPasswordEntity();
        solicitud.setCorreo(correoDestino);
        solicitud.setToken(token);
        solicitud.setFechaExpiracion(LocalDateTime.now().plusMinutes(15));
        solicitud.setUsado(false);
        tokenRepo.save(solicitud);

        // Enviamos el correo al destino real
        String cuerpo = "Hola. Has solicitado ELIMINAR tu cuenta de MusicApp.\n\n" +
                        "Tu código de seguridad es: " + token + "\n\n" +
                        "Este código expira en 15 minutos.";
        emailService.enviarCorreo(correoDestino, "Eliminación de Cuenta - MusicApp", cuerpo);

        return ResponseEntity.ok(Map.of("mensaje", "Código enviado a tu correo."));
    }

    // 2. Confirmar eliminación con el token
    @PostMapping("/confirmar")
    public ResponseEntity<?> confirmarEliminacion(@RequestBody Map<String, String> body) {
        String correoDestino = body.get("correo"); // El correo real donde llegó el token
        String token = body.get("token");
        String correoUsuarioAEliminar = body.get("correoUsuario"); // El correo del que está logueado

        // 1. Validamos el token (buscando por el correo destino)
        return tokenRepo.findByCorreoAndTokenAndUsadoFalse(correoDestino, token).map(solicitud -> {
            if (solicitud.getFechaExpiracion().isBefore(LocalDateTime.now())) {
                return ResponseEntity.badRequest().body(Map.of("error", "El código ha expirado."));
            }

            // 2. Buscamos al usuario a eliminar por el correo de la sesión
            Usuario usuario = usuarioRepo.obtenerTodos().stream()
                    .filter(u -> u.getCorreo().equals(correoUsuarioAEliminar))
                    .findFirst().orElseThrow();

            // 3. Eliminamos al usuario logueado
            usuarioRepo.eliminar(usuario.getId());
            System.out.println("✅ Usuario eliminado: " + correoUsuarioAEliminar);

            // 4. Marcamos el token como usado
            solicitud.setUsado(true);
            tokenRepo.save(solicitud);

            return ResponseEntity.ok(Map.of("mensaje", "Cuenta eliminada permanentemente."));
        }).orElse(ResponseEntity.badRequest().body(Map.of("error", "Código inválido o ya utilizado.")));
    }
}