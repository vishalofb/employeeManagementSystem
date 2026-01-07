package com.ofbusiness.Employee.Search;

import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;
import org.springframework.data.elasticsearch.annotations.Setting;

@Document(indexName = "department_index")
@Setting(settingPath = "es-settings.json")
public class DepartmentDocument {

    @Id
    private Long did;

    @Field(
            type = FieldType.Text,
            analyzer = "ngram_analyzer",
            searchAnalyzer = "search_analyzer"
    )
    private String dname;

    // getters and setters

    public Long getDid() {
        return did;
    }

    public void setDid(Long did) {
        this.did = did;
    }

    public String getDname() {
        return dname;
    }

    public void setDname(String dname) {
        this.dname = dname;
    }
}
