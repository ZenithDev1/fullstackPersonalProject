package devendra.com.portfoliobackend.controller;

import devendra.com.portfoliobackend.model.ContactMessage;
import devendra.com.portfoliobackend.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"}) // Support both CRA and Vite
public class ContactController {

    @Autowired
    private ContactRepository contactRepository;

    @GetMapping("/")
    public String healthCheck() {
        return "Portfolio Backend System is Online. Access the frontend via Vite on http://localhost:5173";
    }

    // post controller method
    @PostMapping("/api/contact")
    public ResponseEntity<Map<String, Object>> handleContactForm(@Valid @RequestBody ContactMessage message) {
        // Persist the message to H2 Database
        ContactMessage savedMessage = contactRepository.save(message);
        
        // Lombok @Slf4j logging (clean & production-grade)
        log.info("========== PORTFOLIO INBOUND HIT ==========");
        log.info("Saved ID: {} | From: {} ({})", savedMessage.getId(), message.getName(), message.getEmail());
        log.info("Message: {}", message.getMessage());
        log.info("===========================================");

        Map<String, Object> response = new HashMap<>();
        response.put("status", "SUCCESS");
        response.put("message", "Thank you, " + message.getName() + "! Message received successfully.");
        response.put("timestamp", System.currentTimeMillis());

        return ResponseEntity.ok(response);
    }

    // Capture validation errors and return them to the frontend
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Map<String, String> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        return errors;
    }
}