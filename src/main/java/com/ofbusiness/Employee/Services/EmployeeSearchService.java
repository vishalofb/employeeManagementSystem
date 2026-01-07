package com.ofbusiness.Employee.Services;

import com.ofbusiness.Employee.DTO.EmployeeResponse;
import com.ofbusiness.Employee.Search.EmployeeDocument;
import org.elasticsearch.index.query.Operator;
import org.elasticsearch.index.query.QueryBuilders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
import org.springframework.data.elasticsearch.core.SearchHits;
import org.springframework.data.elasticsearch.core.query.NativeSearchQuery;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeSearchService {

    @Autowired
    private ElasticsearchOperations elasticsearchOperations;

    @Autowired
    private EmployeeService employeeService;

    public List<EmployeeResponse> searchByNameFuzzy(String name) {
        NativeSearchQuery query = new NativeSearchQuery(
                QueryBuilders.matchQuery("ename", name.toLowerCase())
        );
        SearchHits<EmployeeDocument> hits = elasticsearchOperations.search(query, EmployeeDocument.class);

        return hits.getSearchHits()
                .stream()
                .map(hit -> Long.valueOf(hit.getContent().getId()))
                .map(id -> employeeService.getEmployeeById(id))
                .collect(Collectors.toList());
    }

    public List<EmployeeResponse> searchEmployeesByDepartment(String departmentName) {
        // Create a query to search department names with ngram support for partial matching
        NativeSearchQuery query = new NativeSearchQuery(
                QueryBuilders.matchQuery("dname", departmentName.toLowerCase())
        );

        SearchHits<EmployeeDocument> hits = elasticsearchOperations.search(query, EmployeeDocument.class);

        // Return the list of employees with full data from database
        return hits.getSearchHits()
                .stream()
                .map(hit -> Long.valueOf(hit.getContent().getId()))
                .map(id -> employeeService.getEmployeeById(id))
                .collect(Collectors.toList());
    }
}
