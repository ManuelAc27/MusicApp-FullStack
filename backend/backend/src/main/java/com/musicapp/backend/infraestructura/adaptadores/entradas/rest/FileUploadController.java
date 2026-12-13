package com.musicapp.backend.infraestructura.adaptadores.entradas.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/files")
public class FileUploadController {

    private final String uploadDir = "uploads";

    @PostMapping("/upload")
    public ResponseEntity<?> uploadFile(@RequestParam("file") MultipartFile file) {
        try {
            // 1. Crear la carpeta si no existe
            Path root = Paths.get(uploadDir);
            if (!Files.exists(root)) {
                Files.createDirectories(root);
            }

            // 2. Generar un nombre único para la imagen (para que no se sobreescriban)
            String nombreOriginal = file.getOriginalFilename();
            String extension = nombreOriginal.substring(nombreOriginal.lastIndexOf("."));
            String nuevoNombre = UUID.randomUUID().toString() + extension;

            // 3. Guardar el archivo físicamente
            Path filePath = root.resolve(nuevoNombre);
            Files.copy(file.getInputStream(), filePath);

            // 4. Devolver el nombre del archivo
            return ResponseEntity.ok(Map.of("filename", nuevoNombre));
            
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Error al subir la imagen: " + e.getMessage());
        }
    }
        @PostMapping("/upload-image")
    public ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            Path root = Paths.get(uploadDir);
            if (!Files.exists(root)) Files.createDirectories(root);

            String nombreOriginal = file.getOriginalFilename();
            String extension = nombreOriginal.substring(nombreOriginal.lastIndexOf("."));
            String nuevoNombre = UUID.randomUUID().toString() + extension;

            Path filePath = root.resolve(nuevoNombre);
            Files.copy(file.getInputStream(), filePath);

            return ResponseEntity.ok(Map.of("filename", nuevoNombre));
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
        }
    }
}