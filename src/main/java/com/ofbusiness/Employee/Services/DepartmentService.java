package com.ofbusiness.Employee.Services;

import com.ofbusiness.Employee.Repository.DepartmentSearchRepository;
import com.ofbusiness.Employee.Search.DepartmentDocument;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;

import com.ofbusiness.Employee.DTO.DepartmentRequest;
import com.ofbusiness.Employee.DTO.DepartmentResponse;
import com.ofbusiness.Employee.Entity.Department;
import com.ofbusiness.Employee.Repository.DepartmentRepository;

import java.util.List;
import java.util.stream.Collectors;

//@Service
//public class DepartmentService {
//
//    @Autowired
//    private DepartmentRepository departmentRepository;
//
//    @Autowired
//    private com.ofbusiness.Employee.Repository.DepartmentSearchRepository departmentSearchRepository;
//
//    // CREATE → evict cache
//    @CacheEvict(value = { "departmentById", "allDepartments" }, allEntries = true)
//    public DepartmentResponse createDepartment(DepartmentRequest request) {
//
//        Department dept = new Department();
//        dept.setDname(request.getDname());
//
//        Department saved = departmentRepository.save(dept);
//
//        // Sync to Elasticsearch
//        try {
//            com.ofbusiness.Employee.Search.DepartmentDocument document = new com.ofbusiness.Employee.Search.DepartmentDocument();
//            document.setDid(Long.valueOf(saved.getDid().toString()));
//            document.setDname(saved.getDname());
//            departmentSearchRepository.save(document);
//        } catch (Exception e) {
//            System.err.println("Failed to sync department to Elasticsearch: " + e.getMessage());
//            e.printStackTrace();
//        }
//
//        return mapToResponse(saved);
//    }
//
//    // GET BY ID → cached
//    @Cacheable(value = "departmentById", key = "#id")
//    public DepartmentResponse getDepartmentById(Long id) {
//
//        Department dept = departmentRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Department not found"));
//
//        return mapToResponse(dept);
//    }
//
//    // GET ALL → cached
//    @Cacheable(value = "allDepartments")
//    public List<DepartmentResponse> getAllDepartments() {
//
//        return departmentRepository.findAll()
//                .stream()
//                .map(this::mapToResponse)
//                .collect(Collectors.toList());
//    }
//
//    public void syncAllData() {
//        List<Department> allDepartments = departmentRepository.findAll();
//        for (Department dept : allDepartments) {
//            try {
//                com.ofbusiness.Employee.Search.DepartmentDocument document = new com.ofbusiness.Employee.Search.DepartmentDocument();
//                document.setDid(Long.valueOf(dept.getDid().toString()));
//                document.setDname(dept.getDname());
//                departmentSearchRepository.save(document);
//            } catch (Exception e) {
//                System.err.println("Failed to sync department " + dept.getDid() + ": " + e.getMessage());
//            }
//        }
//    }
//
//    // Entity → DTO
//    private DepartmentResponse mapToResponse(Department dept) {
//        DepartmentResponse response = new DepartmentResponse();
//        response.setDid(dept.getDid()); // generated ID comes from DB
//        response.setDname(dept.getDname());
//        return response;
//    }
//}


@Service
public class DepartmentService {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private DepartmentSearchRepository departmentSearchRepository;

    // ================= CREATE =================
//    @CacheEvict(value = { "departmentById", "allDepartments" }, allEntries = true)
//    public DepartmentResponse createDepartment(DepartmentRequest request) {
//
//        Department dept = new Department();
//        dept.setDname(request.getDname());
//
//        Department saved = departmentRepository.save(dept);
//        departmentSearchRepository.save(saved);
////        syncToElasticsearch(saved);
//
//        return mapToResponse(saved);
//    }

    @CacheEvict(value = { "departmentById", "allDepartments" }, allEntries = true)
    public DepartmentResponse createDepartment(DepartmentRequest request) {

        // 1. Save to DB
        Department dept = new Department();
        dept.setDname(request.getDname());

        Department saved = departmentRepository.save(dept);

        // 2. Map to Elasticsearch document
        DepartmentDocument doc = new DepartmentDocument();
        doc.setDid(saved.getDid());   // important
        doc.setDname(saved.getDname());

        // 3. Save to Elasticsearch
        departmentSearchRepository.save(doc);

        return mapToResponse(saved);
    }


    // ================= UPDATE =================
    @CacheEvict(value = { "departmentById", "allDepartments" }, allEntries = true)
    public DepartmentResponse updateDepartment(Long id, DepartmentRequest request) {

        Department dept = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found"));

        dept.setDname(request.getDname());
        Department updated = departmentRepository.save(dept);

        syncToElasticsearch(updated);

        return mapToResponse(updated);
    }

    // ================= DELETE =================
    @CacheEvict(value = { "departmentById", "allDepartments" }, allEntries = true)
    public void deleteDepartment(Long id) {

        departmentRepository.deleteById(id);

        try {
            departmentSearchRepository.deleteById(id);
        } catch (Exception e) {
            System.err.println("Failed to delete from Elasticsearch: " + e.getMessage());
        }
    }

    // ================= READ =================
    @Cacheable(value = "departmentById", key = "#id")
    public DepartmentResponse getDepartmentById(Long id) {

        Department dept = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found"));

        return mapToResponse(dept);
    }

    @Cacheable(value = "allDepartments")
    public List<DepartmentResponse> getAllDepartments() {

        return departmentRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ================= BULK REINDEX =================
    public void syncAllData() {

        List<DepartmentDocument> docs =
                departmentRepository.findAll()
                        .stream()
                        .map(dept -> {
                            DepartmentDocument doc = new DepartmentDocument();
                            doc.setDid(dept.getDid());
                            doc.setDname(dept.getDname());
                            return doc;
                        })
                        .collect(Collectors.toList());

        try {
            departmentSearchRepository.saveAll(docs);
        } catch (Exception e) {
            System.err.println("Bulk sync failed: " + e.getMessage());
        }
    }

    // ================= HELPERS =================
    private void syncToElasticsearch(Department dept) {

        try {
            DepartmentDocument doc = new DepartmentDocument();
            doc.setDid(dept.getDid());
            doc.setDname(dept.getDname());
            departmentSearchRepository.save(doc);
        } catch (Exception e) {
            System.err.println("Failed to sync department to Elasticsearch: " + e.getMessage());
        }
    }

    private DepartmentResponse mapToResponse(Department dept) {

        DepartmentResponse response = new DepartmentResponse();
        response.setDid(dept.getDid());
        response.setDname(dept.getDname());
        return response;
    }
}
