<template>
    <div class="card">
        <div class="card-body card-job-applicant">

            <div class="d-flex justify-content-between align-items-center">
                <h5 class="card-title m-0">Applicant Info</h5>
                <div>
                    Interview Status:
                    <b-dropdown  :text="form.interview_status.status" size="sm" :variant="form.interview_status.color">

                        <template v-for="(iStatus) in interview_statuses" >
                            <b-dropdown-item v-if="form.interview_status.status!=iStatus.id" v-on:click="change_interview_status(iStatus)">
                                {{ iStatus.id }}
                            </b-dropdown-item>
                        </template>

                        <!-- <b-dropdown-item>Completed</b-dropdown-item>
                        <b-dropdown-item>Unattended</b-dropdown-item> -->

                    </b-dropdown>
                </div>
            </div>            

            <ul class="list-unstyled mb-4 mt-3">
                
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.first_name">
                    <i class="bx bx-user"></i>
                    <span class="fw-semibold mx-2">Full Name: </span>
                    <span>{{ cn(jobApplicantInfo, 'first_name', '') }} {{ cn(jobApplicantInfo, 'last_name', '') }}</span>
                </li>

                <li class="d-flex align-items-center mb-3" v-if="applicantInfo">
                    <i class="fa fa-list-alt" aria-hidden="true"></i>
                    <span class="fw-semibold mx-2">Summary: </span>
                    <span class="text-left">{{ applicantInfo.summary }}</span>
                </li>
                
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.email">
                    <i class="bx bx-envelope"></i>
                    <span class="fw-semibold mx-2">Email: </span>
                    <span v-html="jobApplicantInfo.email"></span>
                </li>

                <li class="d-flex align-items-center mb-3" v-if="applicantInfo.applicant_document">
                    <i class="fa fa-file"></i>
                    <span class="fw-semibold mx-2">CV: </span>
                    <a :href="download_cv(applicantInfo.applicant_document.id)">{{applicantInfo.applicant_document.original_name}}</a>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.dob">
                    <i class='bx bx-calendar'></i>
                    <span class="fw-semibold mx-2">Date Of Birth: </span>
                    <span v-html="dDate(jobApplicantInfo.dob)"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.gender">
                    <i class="fa fa-genderless" aria-hidden="true"></i>
                    <span class="fw-semibold mx-2">Gender: </span>
                    <span v-html="jobApplicantInfo.gender"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.religion">
                    <i class='bx bx-moon'></i>
                    <span class="fw-semibold mx-2">Religion:</span> <span v-html="jobApplicantInfo.religion"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.employee_educations && jobApplicantInfo.employee_educations.length">
                    <i class='bx bxs-graduation'></i>
                    <span class="fw-semibold mx-2">Maximum Education: </span>
                    <span v-if="jobApplicantInfo.employee_educations[0].course_level" v-html="jobApplicantInfo.employee_educations[0].course_level.name"></span>
                </li>

                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.primary_phone">
                    <i class="bx bx-phone"></i>
                    <span class="fw-semibold mx-2">Primary Phone: </span>
                    <span>
                        {{ jobApplicantInfo.pp_country ? jobApplicantInfo.pp_country.calling_code : '' }}
                        {{ jobApplicantInfo.primary_phone }}
                    </span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobApplicantInfo.present_address">
                    <i class="fa-solid fa-location-dot mr-2 text-danger"></i>
                    <span class="fw-semibold mx-2">Present Address: </span>
                    <span class="text-justify">
                        {{ jobApplicantInfo.present_address.address ? `${jobApplicantInfo.present_address.address}, ` : '' }}
                        {{ jobApplicantInfo.present_address.area ? `${jobApplicantInfo.present_address.area.name}, ` : '' }}
                        {{ jobApplicantInfo.present_address.postal_code ? `${jobApplicantInfo.present_address.postal_code}, ` : '' }}
                        {{ jobApplicantInfo.present_address.district ? `${jobApplicantInfo.present_address.district.name}, ` : '' }}
                        {{ jobApplicantInfo.present_address.state ? `${jobApplicantInfo.present_address.state.name}, ` : '' }}
                        {{ jobApplicantInfo.present_address.country ? `${jobApplicantInfo.present_address.country.name}.` : '' }}
                    </span>
                </li>
            </ul>

            <!-- <router-link v-if="applicantInterviewer && applicantInterviewer.job_vacancy_id" class="btn btn-label-secondary btn-sm"
                :to="{name: 'JobApplicantDetails', params: { job_id: this.hash_id(applicantInterviewer.job_vacancy_id), employee_id: this.hash_id(applicantInterviewer.employee_id) }}"
                target="_blank">Details</router-link> -->

            <router-link class="btn btn-label-secondary btn-sm" :to="`/hr/job-applicants-details/${hash_id(applicantInfo.id)}`" target="_blank">
                Details                      
            </router-link>

        </div>
    </div>
</template>

<script>

import { BDropdown, BDropdownItem } from 'bootstrap-vue';
import Swal from 'sweetalert2';

export default {
    components:{
        BDropdown, BDropdownItem
    },  
    name: "JobApplicantComponent",
    props: ['applicantInfo', 'applicantInterviewer'],
    data() {
        return {
            job_weights: null,
            interview_statuses:[
                {id: 'Pending', color: 'outline-warning'},
                {id: 'Completed', color: 'outline-success'},
                {id: 'Unattended', color: 'outline-danger'}
            ],
            form:{
                interview_status:{
                    interviewer_id: '',
                    status:'Pending',
                    color: 'outline-warning'
                }
            }
        }
    },
    computed: {
        jobApplicantInfo: function () {
            return this.cn(this.applicantInfo, 'employee')
        }
    },
    created() {
        this.setup_urls()
    },
    mounted(){
        this.reset_interview_status();
    },
    methods: {
        download_cv: function(id){
            console.log(id);
            let ref = this;
            let download_url = ref.apiUrl("download/"+ref.hash_id(id))
            console.log(download_url);
            return download_url;
            
        },
        reset_interview_status: function(){

            let ref=this;
            if (ref.applicantInterviewer) {
                let cur_status=ref.applicantInterviewer.interview_status;

                let selectedIstatus=ref.interview_statuses.find(row=>{
                    return row.id==cur_status;
                });

                //console.log(selectedIstatus);

                if(selectedIstatus){                
                    ref.form.interview_status.interviewer_id=ref.applicantInterviewer.id;
                    ref.form.interview_status.status=selectedIstatus.id;
                    ref.form.interview_status.color=selectedIstatus.color;
                }else{
                    ref.form.interview_status.interviewer_id=ref.applicantInterviewer.id;
                }
            }

        },
        change_interview_status: function(iStatus){

            let ref=this;

            Swal.fire({
                customClass: {
                    confirmButton: 'btn btn-success me-1',
                    cancelButton: 'btn btn-secondary'
                },
                buttonsStyling: false,
                title: 'Are you sure?',
                text: "To change interview status to "+iStatus.id,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Update Status'
            }).then((result)=>{

                if(result.isConfirmed){
                    ref.update_interview_status(iStatus);
                }

            });

        },
        update_interview_status: async function(iStatus){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/update_interview_status');

            let form_data={
                interviewer_id: ref.form.interview_status.interviewer_id,
                status: iStatus.id
            };

            ref.wait_me('.card-job-applicant');

            try {

                let res=await jq.post(url, form_data);
                ref.alert(res.msg);

                ref.form.interview_status.status=iStatus.id;
                ref.form.interview_status.color=iStatus.color;
                
            } catch (error) {
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('.card-job-applicant', 'hide');
            }

        }
    }
}
</script>

<style>

</style>