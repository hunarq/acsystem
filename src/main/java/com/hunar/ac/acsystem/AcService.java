package com.hunar.ac.acsystem;

import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.concurrent.PriorityBlockingQueue;

import org.springframework.stereotype.Service;

import com.hunar.ac.acsystem.model.Aircraft;

@Service
public class AcService {

    // Orders highest priority first; FIFO tie-breaking can be added if needed
    private final PriorityBlockingQueue<Aircraft> queue = new PriorityBlockingQueue<>(
            16,
            Comparator.comparingInt(Aircraft::getPriority).reversed()
    );

    public void addAircraft(Aircraft aircraft) {
        Objects.requireNonNull(aircraft, "aircraft must not be null");
        queue.offer(aircraft);
    }

    public List<Aircraft> listAircraft() {
        return queue.stream()
                .sorted(Comparator.comparingInt(Aircraft::getPriority).reversed())
                .toList();
    }

    public Optional<Aircraft> deleteAircraft() {
        return Optional.ofNullable(queue.poll());
    }
}
