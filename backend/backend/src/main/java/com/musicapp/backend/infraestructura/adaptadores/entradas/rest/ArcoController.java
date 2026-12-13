package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/arco")
public class ArcoController {

    private final JdbcTemplate jdbcTemplate;

    public ArcoController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // 1. El usuario crea una solicitud ARCO
    @PostMapping("/solicitar")
    public ResponseEntity<?> crearSolicitud(@RequestBody Map<String, String> body) {
        Long usuarioId = Long.parseLong(body.get("usuarioId"));
        String tipo = body.get("tipo");
        String descripcion = body.get("descripcion");

        String sql = "INSERT INTO solicitud_arco (usuario_id, tipo, descripcion) VALUES (?, ?, ?)";
        jdbcTemplate.update(sql, usuarioId, tipo, descripcion);

        return ResponseEntity.ok(Map.of("mensaje", "Solicitud ARCO creada exitosamente."));
    }

    // 2. El usuario ve sus propias solicitudes
    @GetMapping("/mis-solicitudes/{usuarioId}")
    public ResponseEntity<?> verMisSolicitudes(@PathVariable Long usuarioId) {
        String sql = "SELECT * FROM solicitud_arco WHERE usuario_id = ? ORDER BY fecha_solicitud DESC";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, usuarioId));
    }

    // 3. El admin ve todas las solicitudes
    // 3. El admin ve todas las solicitudes con datos del usuario
    @GetMapping("/todas")
    public ResponseEntity<?> verTodas() {
        // Hacemos un JOIN para traer el nombre, rol y descripción en una sola consulta
        String sql = "SELECT sa.id, sa.usuario_id, sa.tipo, sa.descripcion, sa.estado, sa.fecha_solicitud, " +
                     "u.nombre as nombre_usuario, " +
                     "COALESCE((SELECT r.nombre FROM rol r INNER JOIN usuario_rol ur ON r.id = ur.rol_id WHERE ur.usuario_id = u.id LIMIT 1), 'USER') as rol_usuario " +
                     "FROM solicitud_arco sa " +
                     "INNER JOIN usuario u ON sa.usuario_id = u.id " +
                     "ORDER BY sa.fecha_solicitud DESC";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql));
    }
    

    // 4. El admin responde (aprueba o rechaza) con lógica por rol
    @PutMapping("/responder/{id}")
    public ResponseEntity<?> responderSolicitud(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String estado = body.get("estado"); // APROBADA o RECHAZADA
        String respuesta = body.get("respuesta");

        // Actualizamos el estado
        String sqlUpdate = "UPDATE solicitud_arco SET estado = ?, respuesta_admin = ? WHERE id = ?";
        jdbcTemplate.update(sqlUpdate, estado, respuesta, id);

        if ("APROBADA".equals(estado)) {
            // Buscamos los detalles de la solicitud
            Map<String, Object> solicitud = jdbcTemplate.queryForMap("SELECT * FROM solicitud_arco WHERE id = ?", id);
            String tipo = (String) solicitud.get("tipo");
            Long usuarioId = ((Number) solicitud.get("usuario_id")).longValue();

            // Obtenemos el rol del usuario (Asumiendo que en tu BD el ADMIN es 'ADMIN')
            String rolNombre = "USER";
            try {
                rolNombre = jdbcTemplate.queryForObject(
                    "SELECT r.nombre FROM rol r INNER JOIN usuario_rol ur ON r.id = ur.rol_id WHERE ur.usuario_id = ?", 
                    String.class, usuarioId);
            } catch (Exception e) {
                System.out.println("Usuario sin rol asignado, se tratará como USER.");
            }

            if ("CANCELACION".equals(tipo)) {
                if ("ADMIN".equals(rolNombre)) {
                    // LÓGICA PARA ADMIN: Anonimizar (No borrar para conservar logs)
                    String anonimizarSql = "UPDATE usuario SET nombre = 'Admin Eliminado', correo = CONCAT('eliminado_', id, '@anonimo.com'), password_hash = 'N/A', activo = false WHERE id = ?";
                    jdbcTemplate.update(anonimizarSql, usuarioId);
                    System.out.println("✅ Admin anonimizado correctamente.");
                } else {
                    // LÓGICA PARA USER Y ARTISTA: Borrado en Cascada
                    // (PostgreSQL borrará sus playlists, likes, y canciones automáticamente)
                    jdbcTemplate.update("DELETE FROM usuario WHERE id = ?", usuarioId);
                    System.out.println("✅ Usuario/Artista eliminado en cascada.");
                }
            } else if ("ACCESO".equals(tipo)) {
                // Aquí podrías generar un PDF o enviar un correo con los datos del usuario
                System.out.println("✅ Acceso concedido al usuario ID: " + usuarioId);
            }
        }

        return ResponseEntity.ok(Map.of("mensaje", "Solicitud procesada correctamente."));
    }
}