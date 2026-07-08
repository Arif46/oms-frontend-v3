<template>
    <main-layout>
        <div class="row py-1 breadcrumb-wrapper mb-1">
            <div class="col-md-9">
                <div class="breadcrumb-wrapper mb-3">
                    <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-primary"><router-link to="/hr/recruitments/jobs">{{ cn(jobVacancyItem, 'job_title') }}</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-primary"><router-link :to="`/hr/job-applicants/${$route.params.id}?stepId=${interviewStattusId}`">Applicant List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-dark">Job Weights & Interviewers</span>
                </div>
            </div>
            <div class="col-md-3 text-right">
                <router-link :to="`/hr/job-applicants/${$route.params.id}?stepId=${interviewStattusId}`" class="btn btn-info btn-xs">
                    <i class="fa fa-arrow-left"></i>
                    Back
                </router-link>
            </div>
        </div>
        <div class="row">
            <div class="col-md-6">
                <div class="card">
                    <div class="row mt-2">
                        <div class="col-md-8">
                            <h6 class="ml-2">Job Interviewers</h6>
                        </div>
                        <div class="col-md-4">
                            <button @click="visibleInterviewerModal = !visibleInterviewerModal" type="button" class="btn btn-label-secondary btn-xs float-right mr-2">
                                <i class="fa fa-plus mr-1"></i>
                                Add Job Interviewer
                            </button>
                        </div>
                    </div>
                    <div class="table-responsive text-nowrap">
                        <table class="table table-sm">
                            <thead class="table-light">
                                <tr>
                                    <th>SL#</th>
                                    <th>Name</th>
                                    <th>Designation</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody class="table-border-bottom-0">
                                <tr v-if="interviewers === null">
                                <td class="text-center text-warning" colspan="5">Loading data...</td>
                                </tr>
                                <tr v-else-if="interviewers && !interviewers.length">
                                <td class="text-center text-danger" colspan="5">Found no data</td>
                                </tr>
                                <tr v-for="(item, index) in interviewers" :key="index">
                                    <td>{{index+1}}</td>
                                    <td>{{item.employee.first_name}}</td>
                                    <td></td>
                                    <td>
                                        <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                                            <template #button-content>
                                                <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                            </template>
                                            <b-dropdown-item href="javascript:void(0)" @click="removeData(item, 'interviewer')">
                                                <i v-tooltip="'Remove Interviewer'" class="fa fa-trash mr-1"></i> Delete
                                            </b-dropdown-item>
                                        </b-dropdown>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <!-- <b-pagination
                        class="mt-1 mr-1"
                        align="right"
                        v-model="pagination.currentPage"
                        pills
                        :per-page="pagination.perPage"
                        :total-rows="pagination.totalRows"
                        @input="searchData"
                        >
                        </b-pagination> -->
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card">
                    <div class="row mt-2">
                        <div class="col-md-9">
                            <h6 class="ml-2">Job Weights</h6>
                        </div>
                        <div class="col-md-3">
                            <button @click="visibleWeightModal = !visibleWeightModal" type="button" class="btn btn-label-secondary btn-xs float-right mr-2">
                                <i class="fa fa-plus mr-1"></i>
                                Add Job Weight
                            </button>
                        </div>
                    </div>
                    <div class="table-responsive text-nowrap">
                        <table class="table table-sm">
                            <thead class="table-light">
                                <tr>
                                    <th>SL#</th>
                                    <th>Weight Name</th>
                                    <th>Weight Value</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody class="table-border-bottom-0">
                                <tr v-if="weights === null">
                                    <td class="text-center text-warning" colspan="5">Loading data...</td>
                                </tr>
                                <tr v-else-if="weights && !weights.length">
                                    <td class="text-center text-danger" colspan="5">Found no data</td>
                                </tr>
                                <tr v-for="(item, index) in weights" :key="index">
                                    <td>{{index+1}}</td>
                                    <td>{{item.weight_name}}</td>
                                    <td>{{item.weight_value}}</td>
                                    <td>
                                        <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                                            <template #button-content>
                                                <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                            </template>
                                            <b-dropdown-item href="javascript:void(0)" @click="editWeight(item)">
                                                <i v-tooltip="'Edit'" class="fa fa-pen mr-1"></i>Edit
                                            </b-dropdown-item>
                                            <b-dropdown-item href="javascript:void(0)" @click="removeData(item, 'weight')">
                                                <i v-tooltip="'Remove Weight'" class="fa fa-trash mr-1"></i> Delete
                                            </b-dropdown-item>
                                        </b-dropdown>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <!-- <b-pagination
                        class="mt-1 mr-1"
                        align="right"
                        v-model="pagination.currentPage"
                        pills
                        :per-page="pagination.perPage"
                        :total-rows="pagination.totalRows"
                        @input="searchData"
                        >
                        </b-pagination> -->
                    </div>
                </div>
            </div>
        </div>
        <job-interviewer-component v-if="visibleInterviewerModal" @closeModal="closeModal" @listReload="get_init_data" :jobVacancyId="job_vacancy_id" :employeeIds="employeeIds" :employees="employees" />
        <job-weight-component v-if="visibleWeightModal" @closeModal="closeModal" @listReload="get_init_data" :weightItem="weightItem" :jobVacancyId="job_vacancy_id" />
    </main-layout>
</template>

<script>
import MainLayout from '../../../Partials/MainLayout.vue';
import JobInterviewerComponent from './InterviewerModal.vue'
import JobWeightComponent from './WeightModal.vue'
import Swal from 'sweetalert2'

export default {
    components:{
        MainLayout,
        JobInterviewerComponent,
        JobWeightComponent
    },
    data(){
        return{
            jobVacancyItem: '',
            job_vacancy_id: null,
            visibleInterviewerModal: false,
            visibleWeightModal: false,
            interviewers: null,
            weightItem: null,
            weights: null,
            employees: null,
            employeeIds: null
        }
    },
    computed: {
        interviewStattusId: function () {
            const status = this.getStatuseByCode('screening_group_interview_applicants')
            console.log('status', status)
            if (status) {
                return this.hash_id(status.id)
            } else {
                return ''
            }
        }
    },
    created: function(){
        this.setup_urls();
        this.job_vacancy_id = this.hash_id(this.$route.params.id, false)[0]
        this.getJobVacancyById(this.job_vacancy_id)
    },
    mounted: function(){
        this.get_init_data();
    },
    methods:{
        closeModal(){
            this.weightItem = null
            this.visibleInterviewerModal = false
            this.visibleWeightModal = false
        },
        get_init_data: async function(){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/job_weight_interviewer_init_data");
            let jq = ref.jq();
            let qstr = {
                id: this.hash_id(this.$route.params.id, false)[0]
            };

            try {
                let res = await jq.get(url, qstr);
                this.employees = res.data.employees.map((ele) => {
                    return {
                        id: ele.id,
                        label: ele.first_name
                    }
                })
                if (res.data.interviewerAndWeight) {
                    this.weights = res.data.interviewerAndWeight.job_weights
                    this.interviewers = res.data.interviewerAndWeight.job_interviewers
                    this.employeeIds = res.data.interviewerAndWeight.job_interviewers.map((item) => {
                        return item.employee_id
                    });
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        editWeight(item){
            this.weightItem = item
            this.visibleWeightModal = true
        },
        removeData: async function (item, val) {
            const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
            },
            buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
            title: 'Are you sure to delete?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes',
            cancelButtonText: 'No',
            reverseButtons: true,
            customClass: {
                confirmButton: 'btn btn-success ml-3',
                cancelButton: 'btn btn-danger'
            },
            }).then((result) => {
            if (result.isConfirmed) {
                if (val === 'interviewer') {
                    this.deleteInterviewer(item)
                }else if(val === 'weight'){
                    this.deleteWeight(item)
                }
            }
            })
        },
        deleteInterviewer: async function(item){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/remove_job_interviewer");
            let jq = ref.jq();

            try {
                let res = await jq.post(url, {id: item.id});
                this.get_init_data();
                ref.alert(res.msg);
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        deleteWeight: async function(item){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/remove_job_weight");
            let jq = ref.jq();

            try {
                let res = await jq.post(url, {id: item.id});
                this.get_init_data();
                ref.alert(res.msg);
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        getJobVacancyById: async function(jobId){
            let ref = this;
            let jq = ref.jq();
            try {
                let qstr = { id: jobId }
                let res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_job_vacancy_by_id"), qstr);
                this.jobVacancyItem = res.data.jobVacancy
                if (this.jobVacancyItem.recruitment_steps && this.jobVacancyItem.recruitment_steps.length) {
                    this.activeTabId = this.jobVacancyItem.recruitment_steps[0].step_id
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
    }
}
</script>

<style scoped>
    .interviewer-times{
        font-size: 10px !important;
        display: none;
    }
    li:hover .interviewer-times{
        transition: .3s;
        display: block;
        margin-top: 4px;
        background: #ff7c7d;
        color: #fff;
        height: 12px;
        border-radius: 10px;
        padding: 0 3px 0 3px;
        cursor: pointer;
    }
    .checkbox-checked{
        font-size: 10px !important;
        margin-top: 5px;
    }
    .list-group-item{
        border: none !important;
        padding: 3px 0px 3px 21px !important;
    }
    .col-6-padding{
        padding: .5rem;
    }
    .fa-star{
        font-size: 6px !important;
        margin-top: 3px !important;
    }
    .form-label{
        width: 100%;
        text-align: left;
    }
    .user-div{
        margin-left: -25px;
    }
    .submit-btn{
        margin-right: -13px;
    }
    .col-md-5-width{
        width: 43.666667% !important;
    }
    .col-md-2-width{
        width: 10.666667% !important;
    }
    .add-more-section{
        border: 1px solid #ddd;
        border-radius: 5px;
        width: 65.5%;
        padding: .5rem;
    }
    .selected-interviewer{
        padding: 0.5rem;
        border: 1px solid #ddd;
        margin-top: 10px;
        border-radius: 5px;
    }
    .form-group {
        margin-bottom: 0.5rem !important;
    }
</style>