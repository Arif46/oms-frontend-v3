<template>
    <section class="wait_me_list">
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <!-- <span class="text-primary"><router-link to="/hr/recruitments/jobs">{{ cn(jobVacancyItem, 'job_title') }}</router-link><i class='bx bxs-right-arrow-alt'></i></span> -->
                <span class="text-primary"><router-link :to="`/hr/job-applicants/${hash_id(job_vacancy_id)}`">Applicant List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark"> Add New Applicant</span>
            </div>

            <!-- <div class="card nav-align-top mb-4">
                <div class="card-body" id="add-applicant">
                    <div class="row">
                        <div class="col-md-4 offset-4 p-2" style="border: 1px solid #ddd;border-radius: 5px;">
                            <div class="row">
                                <div class="col-md-12 form-group">
                                    <label class="form-label" for="basic-default-phone">
                                        Application Summary
                                        <span class="text-red">*</span>
                                    </label>
                                    <textarea class="form-control" name="address" id="" rows="5" 
                                        style="height: 76px !important;"
                                        v-model="applicant.summary"
                                        placeholder="Enter Applicant Summary">
                                    </textarea>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12 form-group">
                                    <label class="form-label" for="basic-default-phone">
                                        Email
                                        <span class="text-red">*</span>
                                    </label>
                                    <input type="email" v-model="applicant.email" class="form-control" placeholder="Enter Email">
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12 form-group">
        
                                    <label class="form-label" for="basic-default-phone">Upload CV
                                        <span class="text-red">*</span>
                                    </label>
        
                                    <input type="file" name="cv" @change="change_file" class="form-control">
                                </div>
                            </div>
                            <div class="row text-right mb-3">
                                <div class="col-md-12">
                                    <button type="button" class="btn btn-light btn-sm mr-2">Back</button>
                                    <button type="button" @click="store_applicant" class="btn btn-success btn-sm">Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> -->


            <div class="row justify-content-md-center">
                <div class=".offset-md-3 col-md-6 mb-4 mb-md-0">
                    <div class="card">
                        <div class="card-body" id="add-applicant">
                            <div class="row">
                                <div class="col-md-12 mb-2">
                                    <div class="bg-label-primary p-2">
                                        
                                        <h6 class="mb-0">Add applicant for the post of <strong>{{ cn(jobVacancyItem, 'job_title', 'Loading...') }}</strong></h6>
                                    </div>
                                </div>
                            </div>

                            <div class="mb-3 row g-2">

                                <div class="col">
                                    <label class="form-label">
                                        First Name <span class="text-danger">*</span>
                                    </label>
                                    <input type="text" v-model="applicant.first_name" class="form-control" placeholder="First Name">
                                </div>
                                <div class="col">
                                    <label class="form-label">
                                        Last Name <span class="text-danger">*</span>
                                    </label>
                                    <input type="text" v-model="applicant.last_name" class="form-control" placeholder="Last Name">
                                </div>
                                <div class="col">
                                    <label class="form-label">
                                        Nickname
                                    </label>
                                    <input type="text" v-model="applicant.nickname" class="form-control" placeholder="Nickname Name"/>
                                </div>

                            </div>

                            <div class="mb-3">
                                <label class="form-label" for="basic-default-name">Application Summary
                                        <span class="text-danger">*</span></label>
                                    <textarea class="form-control" name="address" id="" rows="5" 
                                        style="height: 76px !important;"
                                        v-model="applicant.summary"
                                        placeholder="Enter Applicant Summary">
                                    </textarea>
                            </div>

                            <div class="mb-3 row g-3">
                                <div class="col-5">
                                    <label class="form-label">Email <span class="text-danger">*</span></label>
                                    <input type="email" v-model="applicant.email" class="form-control" placeholder="Enter Email"/>
                                </div>
                                <div class="col-7">
                                    <label class="form-label">Phone <span class="text-danger">*</span></label>
                                    <div class="row g-2">
                                        <div class="col-4">
                                            <treeselect :options="countries"
                                            v-model="applicant.primary_phone_country_id" />
                                        </div>
                                        <div class="col-8">
                                            <input type="text" v-model="applicant.primary_phone" class="form-control" placeholder="Primary Phone Number"/>
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>

                            <div class="mb-3 form-password-toggle">
                                <label class="form-label" for="basic-default-phone">Upload CV
                                        <span class="text-danger">*</span>
                                    </label>
                                <input type="file" name="cv" @change="change_file" class="form-control">
                                <small class="mb-0 text-warning">
                                    <i class="fa fa-warning"></i>
                                    Allowed file format jpg, pdf, doc, docx, xls, xlsx or png. Max size 10MB
                                </small>
                            </div>

                            <div class="row text-right mb-3">
                                <div class="col-md-12">
                                    <button v-on:click="go_back()" type="button" class="btn btn-light btn-sm btn-sm-custom mr-2">Back</button>
                                    <button type="button" @click="store_applicant" class="btn btn-success btn-sm btn-sm-custom">Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";

//import "@riophae/vue-treeselect/dist/vue-treeselect.css";


export default {
    name: "AddOrUpdateApplicant",
    metaInfo: {
        titleTemplate: '%s | Add or Edit Applicant'
    },
    components: {
        MainLayout,
        Treeselect
    },
    data() {
        return {
            job_vacancy_id:null,
            applicant:{
                id:'',
                job_vacancy_id: '',
                first_name:'',
                last_name:'',
                nickname:'',
                summary:'',
                email:'',
                primary_phone:'',
                primary_phone_country_id: 50,
                cv:[]
            },
            countries:[],
            jobVacancyItem: ''
        };
    },
    methods: {
        change_file: function(e){
            let ref=this;
            ref.applicant.cv = e.target.files[0];
        },
        add_applicant_init: async function(){

            let ref = this;
            let jq = ref.jq();
            let url=ref.apiUrl("api/v1/client/ajax/add_applicant_init_data");

            ref.wait_me('#add-applicant');

            try{

                let res=await jq.get(url);
                ref.countries=res.data.countries;
                
            }catch(error){
                ref.alert(ref.err_msg(err), "error");                
            }finally{
                ref.wait_me('#add-applicant', 'hide');
            }

        },
        store_applicant: function(){
            let ref = this;
            let jq = ref.jq();
            let url=ref.apiUrl("api/v1/client/ajax/add_edit_applicant");

            ref.wait_me('#add-applicant');

            let form_data = new FormData();

            form_data.append('id', ref.applicant.id);
            form_data.append('job_vacancy_id', ref.applicant.job_vacancy_id);
            form_data.append('summary', ref.applicant.summary)
            form_data.append('email', ref.applicant.email)
            form_data.append('cv', ref.applicant.cv);

            let primary_phone=ref.applicant.primary_phone.replace(/\s+/g, '');

            form_data.append('first_name', ref.applicant.first_name);
            form_data.append('last_name', ref.applicant.last_name);
            form_data.append('nickname', ref.applicant.nickname);
            form_data.append('primary_phone', primary_phone);
            form_data.append('primary_phone_country_id', ref.applicant.primary_phone_country_id);

            jq.ajax({
                type: "POST",
                enctype: 'multipart/form-data',
                url: url,
                data: form_data,
                processData: false,
                contentType: false,
                cache: false,
                timeout: 800000,
                success: function(res){

                    ref.alert(res.msg);
                    ref.wait_me('#add-applicant', 'hide');
                    ref.$router.push('/hr/job-applicants/'+ref.$route.params.job_id);

                },
                error: function(err){
                    ref.alert(ref.err_msg(err), "error");
                    ref.wait_me('#add-applicant', 'hide');
                }
            });
        },
        getJobVacancyById: async function(jobId){
            let ref = this;
            let jq = ref.jq();
            try {
                let qstr = { id: jobId }
                let res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_job_vacancy_by_id"), qstr);
                this.jobVacancyItem = res.data.jobVacancy
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        fetch_applicant_info: async function(){

            let ref=this;
            let applicant_id=ref.hash_id(ref.$route.params.applicant_id, false)[0];
            
            if(!applicant_id){
                return;
            }

            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/get_job_applicant_by_id');

            let qstr={
                id: applicant_id
            };

            ref.wait_me('#add-applicant');

            try {

                let res=await jq.get(url, qstr);
                let applicant=res.data.data;

                let form=ref.applicant;
                form.id=applicant.id;
                form.summary=applicant.summary;
                form.email=applicant.employee.email;
                form.first_name=applicant.employee.first_name;
                form.last_name=applicant.employee.last_name;
                form.nickname=applicant.employee.nickname;
                form.primary_phone=applicant.employee.primary_phone;
                form.primary_phone_country_id=applicant.employee.primary_phone_country_id;
                
            }catch(error){

                ref.alert(ref.err_msg(error), 'error');
                
            }finally{
                ref.wait_me('#add-applicant', 'hide');
            }

            

        },
        go_back: function(){
            this.$router.push(
                `/hr/job-applicants/${this.$route.params.job_id}`
            );
        }
    },
    created: function () {

        this.setup_urls();
        
        if (this.$route.params.job_id) {
            this.job_vacancy_id = this.hash_id(this.$route.params.job_id, false)[0];
            this.applicant.job_vacancy_id = this.hash_id(this.$route.params.job_id, false)[0]
            this.getJobVacancyById(this.hash_id(this.$route.params.job_id, false)[0]);
        }

        this.add_applicant_init();
        

    },
    mounted: function(){
        this.fetch_applicant_info();        
    }
};
</script>
<style scoped>
    /* .btn-right {
        float: right;
    }
    .btn-left{
        float: right;
        margin-right: 5px;
    }
    .step{
        color: #5a8dee !important;
    }
    .step-icon{
        font-size: 20px !important;
        padding: 0 10px 10px 0px;
    }
    .step-hr{
        border: 2px solid #ddd;
        width: 80%;
        margin-top: 0px !important;
    }
    .step-hr-Employment{
        border: 2px solid #ddd !important;
        width: 53%;
        margin-top: 0px !important;
    }
    .step-hr-other{
        border: 2px solid #ddd !important;
        width: 71%;
        margin-top: 0px !important;
    }
    .text-area{
        height: 100px !important;
    }
    .border-bottom{
         border: 2px solid #5656 !important;
    }
    .vue-treeselect__control{
        height: 32px !important;
    }
    .text-right{
        text-align: right !important;
    }
    .fa-minus{
        cursor: pointer;
    }
    .fa-plus{
        cursor: pointer;
    }
    .choose-photo{
        border: 1px solid #ddd;
        padding: 4px;
        border-radius: 2px;
        height: 27px;
        cursor:pointer;
        position: relative;
        line-height: 1.4;
        font-size: 13px;
    }
    .fa-camera{
        cursor:pointer;
        position: absolute;
        right: 20px;
        top: 27px;
        font-size: 22px;
    }
    .validation-border{
        border: 2px solid red;
    }
    .form-control {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 26px !important;
        line-height: 3;
    }
    .row-height{
        height: 56px !important;
    }
    .card-header{
        padding-bottom: 0px !important;
        padding-top: 10px !important;
        height: 35px !important;
    }
    .tab-row-height{
        height: 40px !important;
    }
    .card-body{
        padding-bottom: 10px !important;
    }

    .form-control[data-v-b8a30c3e] {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 32px !important;
        line-height: 2.5 !important;
    } */
</style>
