package com.hunar.ac.acsystem;

import java.util.List;
import java.util.Objects;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.hunar.ac.acsystem.model.Aircraft;

@CrossOrigin(origins = "http://localhost:4200", maxAge = 3600)
@RestController
@RequestMapping("/aircraft")
public class AcController {

    private final AcService acService;

    public AcController(AcService acService) {
        this.acService = Objects.requireNonNull(acService, "acService must not be null");
    }

    @GetMapping
    public List<Aircraft> allAircraft() {
        return acService.listAircraft();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void addAircraft(@RequestBody Aircraft ac) {
        acService.addAircraft(ac);
    }

    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAircraft() {
        acService.deleteAircraft();
    }
}
