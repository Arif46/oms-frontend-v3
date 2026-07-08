<template>
    <section class="wait_me_list">
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">{{ cn(jobVacancyItem, 'job_title') }}</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link :to="`/hr/job-applicants/${hash_id(job_vacancy_id)}`">Applicant List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark"> {{ jobApplicantInfo ? 'Edit' : 'Add New' }} Applicant</span>
            </div>

            <div class="nav-align-top mb-4" v-if="jobApplicantInfoLoadComplete">
                <ul class="nav nav-tabs tabs-line nav-fill" role="tablist">
                    <li class="nav-item">
                        <button
                            type="button"
                            class="nav-link"
                            :class="tab === 1 ? 'active': ''"
                            role="tab"
                            data-bs-toggle="tab"
                            data-bs-target="#navs-tabs-line-justified-home"
                            aria-controls="navs-tabs-line-justified-home"
                            aria-selected="true"
                        >
                            <i class="fa fa-user step-icon"></i> Personal Information
                        </button>
                    </li>
                    <li class="nav-item">
                        <button
                            type="button"
                            class="nav-link"
                            :class="tab === 2 ? 'active': ''"
                            role="tab"
                            data-bs-toggle="tab"
                            data-bs-target="#navs-tabs-line-justified-profile"
                            aria-controls="navs-tabs-line-justified-profile"
                            aria-selected="true"
                        >
                            <i class="fa fa-graduation-cap step-icon"></i>
                                    Education & Training
                            <!-- <i class="tf-icons bx bx-user"></i> Profile -->
                        </button>
                    </li>
                    <li class="nav-item">
                        <button
                            type="button"
                            class="nav-link"
                            :class="tab === 3 ? 'active': ''"
                            role="tab"
                            data-bs-toggle="tab"
                            data-bs-target="#navs-tabs-line-justified-messages"
                            aria-controls="navs-tabs-line-justified-messages"
                            aria-selected="false"
                        >
                            <i class="fa fa-user step-icon"></i>
                            Work Experience
                            <!-- <i class="tf-icons bx bx-message-square"></i> Messages -->
                        </button>
                    </li>
                    <li class="nav-item">
                        <button
                            type="button"
                            class="nav-link"
                            :class="tab === 4 ? 'active': ''"
                            role="tab"
                            data-bs-toggle="tab"
                            data-bs-target="#navs-tabs-line-justified-other"
                            aria-controls="navs-tabs-line-justified-other"
                            aria-selected="false"
                        >
                            <i class="fa fa-info-circle step-icon"></i>
                                Other Information
                            <!-- <i class="tf-icons bx bx-message-square"></i> Messages -->
                        </button>
                    </li>
                </ul>
                <div class="tab-content">
                    <ValidationObserver ref="personal_info" v-slot="{ handleSubmit, reset }">
                        <div class="tab-pane" v-if="tab === 1">
                            <personal-info :jobApplicantInfo="jobApplicantInfo" :job_vacancy_id="job_vacancy_id" @jobVacancyId="getJobVacancyId($event)" @employeeId="getEmployeeId($event)" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                        </div>
                    </ValidationObserver>
                    <ValidationObserver ref="education_training" v-slot="{ handleSubmit, reset }">
                        <div class="tab-pane" v-if="tab === 2">
                            <education-training :jobApplicantInfo="jobApplicantInfo" :job_vacancy_id="job_vacancy_id" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                        </div>
                    </ValidationObserver>
                    <ValidationObserver ref="employment" v-slot="{ handleSubmit, reset }">
                        <div class="tab-pane" v-if="tab === 3">
                            <employment :jobApplicantInfo="jobApplicantInfo" :job_vacancy_id="job_vacancy_id" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                        </div>
                    </ValidationObserver>
                    <ValidationObserver ref="other-info" v-slot="{ handleSubmit, reset }">
                        <div class="tab-pane" v-if="tab === 4">
                            <other-info :jobApplicantInfo="jobApplicantInfo" :job_vacancy_id="job_vacancy_id" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                        </div>
                    </ValidationObserver>
                </div>
            </div>
            <div class="nav-align-top mb-4 text-center" v-else>
                <h5>Please wait.....</h5>
            </div>
        </main-layout>
    </section>
</template>
<script>
import MainLayout from "../../Partials/MainLayout.vue";
import PersonalInfo from './PersonalInfo.vue';
import EducationTraining from './Education-Training.vue'
import Employment from './Employment.vue'
import OtherInfo from './OtherInfo.vue';
export default {
    name: "AddOrUpdateApplicant",
    metaInfo: {
        titleTemplate: '%s | Add or Edit Applicant'
    },
    components: {
        MainLayout,
        PersonalInfo,
        EducationTraining,
        Employment,
        OtherInfo
    },
    data() {
        return {
            tab: 1,
            jobVacancyItem: null,
            employee_id: "",
            job_vacancy_id: "",
            screening_group_id : null,
            jobApplicantInfo : "",
            jobApplicantInfoLoadComplete: false,
        };
    },
    methods: {
        getEmployeeId(value){
            this.employee_id = value;
        },
        getTabIndex(value) {
            if (value.tabId == 5) {
                this.$router.push({
                    name: 'JobApplicants', 
                    params: { job_id: this.hash_id(this.job_vacancy_id) }
                });
            }else{
                this.tab = value.tabId
                this.getJobApplicantById(value.id)
            }
        },
        getJobVacancyId(value){
            this.job_vacancy_id = value;
        },
        getJobApplicantById: async function (id) {
            const ref = this
            const jq = ref.jq()

            try {
                this.wait_me('.wait_me_list')
                const params = { id }
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_job_applicant_by_id"), params)
                if (res.data.data) {

                    this.jobApplicantInfo = res.data.data
                }

                this.jobApplicantInfoLoadComplete = true
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                this.wait_me('.wait_me_list', 'hide')
            }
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
    },
    created: function () {
        this.setup_urls();

        if (!this.$route.params.job_id) {
            this.$router.push(`/hr/recruitments/jobs`);
        } else {
            this.job_vacancy_id = this.hash_id(this.$route.params.job_id, false)[0]
            if (!this.job_vacancy_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }
            this.getJobVacancyById(this.job_vacancy_id)
        }

        this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });

        if (this.$route.params.employee_id) {
            const employee_id = this.hash_id(this.$route.params.employee_id, false)[0]
            if (!employee_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }
            this.$store.commit('siteInfo', {
                key: 'jobApplicantId',
                val: employee_id
            });
        }

        
        if (this.$store.state.site.jobApplicantId) {
            this.getJobApplicantById(this.$store.state.site.jobApplicantId)
        } else {
            this.jobApplicantInfoLoadComplete = true
        }
    },
    mounted: function(){
    }
};
</script>
<style scoped>
    .btn-right {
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
</style>
