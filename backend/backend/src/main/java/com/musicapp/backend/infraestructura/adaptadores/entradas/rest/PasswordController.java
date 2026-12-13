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
@RequestMapping("/api/password")
public class PasswordController {

    private final SpringDataRecuperacionRepository tokenRepo;
    private final UsuarioRepositoryPort usuarioRepo;
    private final EmailService emailService;

    public PasswordController(SpringDataRecuperacionRepository tokenRepo, UsuarioRepositoryPort usuarioRepo, EmailService emailService) {
        this.tokenRepo = tokenRepo;
        this.usuarioRepo = usuarioRepo;
        this.emailService = emailService;
    }

    @PostMapping("/solicitar")
    public ResponseEntity<?> solicitarRecuperacion(@RequestBody Map<String, String> body) {
        String correo = body.get("correo");
        System.out.println("🔍 Buscando correo: " + correo);

        // 1. Verificar si el usuario existe
        boolean existe = usuarioRepo.obtenerTodos().stream().anyMatch(u -> u.getCorreo().equals(correo));
        if (!existe) {
            System.out.println("❌ El correo no existe en la BD.");
            return ResponseEntity.badRequest().body(Map.of("error", "El correo no está registrado."));
        }

        // 2. Generar token
        String token = String.format("%06d", new Random().nextInt(999999));
        System.out.println("✅ Token generado: " + token);

        // 3. Guardar en BD
        try {
            RecuperacionPasswordEntity solicitud = new RecuperacionPasswordEntity();
            solicitud.setCorreo(correo);
            solicitud.setToken(token);
            solicitud.setFechaExpiracion(LocalDateTime.now().plusMinutes(15));
            solicitud.setUsado(false);
            tokenRepo.save(solicitud);
            System.out.println("✅ Token guardado en la base de datos.");
        } catch (Exception e) {
            System.out.println("❌ Error al guardar en BD: " + e.getMessage());
            return ResponseEntity.internalServerError().body(Map.of("error", "Error de base de datos: " + e.getMessage()));
        }

        // 4. Enviar correo
        try {
            String cuerpo = "Hola. Solicitaste restablecer tu contraseña en MusicApp.\n\n" +
                            "Tu código de recuperación es: " + token + "\n\n" +
                            "Este código expira en 15 minutos. Si no solicitaste esto, ignora este correo.";
            
            emailService.enviarCorreo(correo, "Recuperación de Contraseña - MusicApp", cuerpo);
            System.out.println("✅ Correo enviado exitosamente a: " + correo);
            
        } catch (Exception e) {
            System.out.println("❌ ERROR AL ENVIAR CORREO: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al enviar el correo: " + e.getMessage()));
        }

        return ResponseEntity.ok(Map.of("mensaje", "Código enviado a tu correo."));
    }

    @PostMapping("/cambiar")
    public ResponseEntity<?> cambiarPassword(@RequestBody Map<String, String> body) {
        String correo = body.get("correo");
        String token = body.get("token");
        String nuevaPassword = body.get("nuevaPassword");

        return tokenRepo.findByCorreoAndTokenAndUsadoFalse(correo, token).map(solicitud -> {
            if (solicitud.getFechaExpiracion().isBefore(LocalDateTime.now())) {
                return ResponseEntity.badRequest().body(Map.of("error", "El código ha expirado."));
            }

            Usuario usuario = usuarioRepo.obtenerTodos().stream()
                    .filter(u -> u.getCorreo().equals(correo))
                    .findFirst().orElseThrow();

            usuario.setPasswordHash(nuevaPassword); 
            usuarioRepo.guardar(usuario);

            solicitud.setUsado(true);
            tokenRepo.save(solicitud);

            return ResponseEntity.ok(Map.of("mensaje", "Contraseña actualizada correctamente."));
        }).orElse(ResponseEntity.badRequest().body(Map.of("error", "Código inválido o ya utilizado.")));
    }
}