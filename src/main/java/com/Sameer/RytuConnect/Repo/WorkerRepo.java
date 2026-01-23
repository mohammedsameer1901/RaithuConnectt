package com.Sameer.RytuConnect.Repo;

import com.Sameer.RytuConnect.model.Workers;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkerRepo extends JpaRepository<Workers,Integer> {

    List<Workers> findByWorkType(String workType);
}
