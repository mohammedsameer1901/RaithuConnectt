package com.Sameer.RytuConnect.service;

import com.Sameer.RytuConnect.Repo.WorkerRepo;
import com.Sameer.RytuConnect.model.Workers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class WorkerService {
    private final WorkerRepo workerRepo;

    public WorkerService(WorkerRepo workerRepo) {
        this.workerRepo = workerRepo;
    }



    public boolean register(String workerName, String WorkType, String Location, String PhoneNumber, String isavailable , int Experience, MultipartFile multipartFile) throws IOException {
        Workers worker=new Workers();
        worker.setName(workerName);
        worker.setWorkType(WorkType);
        worker.setLocation(Location);
        worker.setContact(PhoneNumber);
        worker.setAvailability(isavailable);
        worker.setRating(Experience);
        worker.setImageName(multipartFile.getOriginalFilename());
        worker.setImageType(multipartFile.getContentType());
        worker.setImageData(multipartFile.getBytes());
        workerRepo.save(worker);
         return true;
    }

    public Map<String, List<Workers>> display(String workType) {
        List<Workers>workers;
       if(workType==null ||workType.isEmpty()){
            workers=workerRepo.findAll();
       }
       else {
           workers = workerRepo.findByWorkType(workType);
       }
        return workers.stream()
                .collect(Collectors.groupingBy(Workers::getWorkType));
    }
    public Workers getImage(int id) {
        return workerRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Worker not found"));
    }


}
