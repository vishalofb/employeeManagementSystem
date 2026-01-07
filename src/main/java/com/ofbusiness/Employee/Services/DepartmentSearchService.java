package com.ofbusiness.Employee.Services; ////package com.ofbusiness.Employee.Servi
import com.ofbusiness.Employee.DTO.EmployeeResponse;
import com.ofbusiness.Employee.Search.DepartmentDocument;
import com.ofbusiness.Employee.Search.EmployeeDocument;
import org.springframework.beans.factory.annotation.Autowired;
import org.elasticsearch.index.query.QueryBuilders;
import org.springframework.data.elasticsearch.core.query.NativeSearchQuery;
import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
import org.springframework.data.elasticsearch.core.SearchHits;
import org.springframework.data.elasticsearch.core.query.NativeSearchQueryBuilder;
import org.springframework.stereotype.Service;

import javax.persistence.Cacheable;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class DepartmentSearchService {

    @Autowired
    private ElasticsearchOperations elasticsearchOperations;

    @Autowired
    private EmployeeService employeeService;

    /**
     * 🔍 Search department by name (for partial match search-as-you-type)
     * Supports:
     * - partial match from anywhere: "schoo", "chool", "hool" all match "school"
     * - O(1) time complexity for search due to ngram indexing
     * Uses ngram analyzer for optimal substring matching
     */
    public List<DepartmentDocument> searchByName(String name) {

        NativeSearchQuery query = new NativeSearchQueryBuilder()
                .withQuery(
                        QueryBuilders.matchQuery("dname", name.toLowerCase())
                )
                .build();

        SearchHits<DepartmentDocument> hits =
                elasticsearchOperations.search(query, DepartmentDocument.class);

        return hits.getSearchHits()
                .stream()
                .map(hit -> hit.getContent())
                .collect(Collectors.toList());
    }

    /**
     * 🔍 Search employees using department name (partial match with ngram)
     * Supports partial matching for dynamic search
     */
    public List<EmployeeResponse> searchEmployeesByDepartment(String deptName) {

        NativeSearchQuery query = new NativeSearchQueryBuilder()
                .withQuery(
                        QueryBuilders.matchQuery("dname", deptName.toLowerCase())
                )
                .build();

        SearchHits<EmployeeDocument> hits =
                elasticsearchOperations.search(query, EmployeeDocument.class);

        return hits.getSearchHits()
                .stream()
                .map(hit -> Long.valueOf(hit.getContent().getId()))
                .map(id -> employeeService.getEmployeeById(id))
                .collect(Collectors.toList());
    }
}
