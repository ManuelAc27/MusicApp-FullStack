package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import com.musicapp.backend.aplicacion.servicio.UsuarioUseCase;
import com.musicapp.backend.dominio.modelo.Usuario;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioUseCase useCase;

    public UsuarioController(UsuarioUseCase useCase) {
        this.useCase = useCase;
    }

    @GetMapping
    public ResponseEntity<List<Usuario>> getAll() { return ResponseEntity.ok(useCase.obtenerTodos()); }

    @GetMapping("/{id}")
    public ResponseEntity<Usuario> getById(@PathVariable Long id) {
        return useCase.obtenerPorId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Usuario> create(@RequestBody Usuario usuario) { return ResponseEntity.ok(useCase.guardar(usuario)); }

    @PutMapping("/{id}")
    public ResponseEntity<Usuario> update(@PathVariable Long id, @RequestBody Usuario usuario) {
        return useCase.obtenerPorId(id).map(ex -> {
            usuario.setId(id);
            return ResponseEntity.ok(useCase.guardar(usuario));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ============ NUEVO ENDPOINT PARA EDITAR PERFIL ============
    @PutMapping("/{id}/perfil")
    public ResponseEntity<Usuario> actualizarPerfil(@PathVariable Long id, @RequestBody Usuario datosNuevos) {
        return useCase.obtenerPorId(id).map(usuario -> {
            // Solo actualizamos los campos permitidos
            usuario.setNombre(datosNuevos.getNombre());
            usuario.setAvatarUrl(datosNuevos.getAvatarUrl());
            usuario.setDescripcion(datosNuevos.getDescripcion());
            return ResponseEntity.ok(useCase.guardar(usuario));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        useCase.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}