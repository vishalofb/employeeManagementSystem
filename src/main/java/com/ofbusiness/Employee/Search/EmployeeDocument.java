package com.ofbusiness.Employee.Search;

import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;
import org.springframework.data.elasticsearch.annotations.Setting;

@Document(indexName = "employee_index")
@Setting(settingPath = "es-settings.json")
public class EmployeeDocument {

    @Id
    private String id;

    @Field(
            type = FieldType.Text,
            analyzer = "ngram_analyzer",
            searchAnalyzer = "search_analyzer"
    )
    private String ename;

    @Field(type = FieldType.Keyword)
    private String email;

    @Field(
            type = FieldType.Text,
            analyzer = "ngram_analyzer",
            searchAnalyzer = "search_analyzer"
    )
    private String dname;

    @Field(type = FieldType.Long)
    private Long did;

    // getters and setters

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getEname() {
        return ename;
    }

    public void setEname(String ename) {
        this.ename = ename;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDname() {
        return dname;
    }

    public void setDname(String dname) {
        this.dname = dname;
    }

    public Long getDid() {
        return did;
    }

    public void setDid(Long did) {
        this.did = did;
    }
}
