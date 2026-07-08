<template>
    <section class="wait_me_list">
        <main-layout>

            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary">
                    <router-link to="/hr/recruitments/jobs">Job Vacancy</router-link> <i
                        class='bx bx-chevron-right'></i>
                </span>
                <span class="text-primary">
                    <router-link to="/hr/recruitments/jobs">{{ cn(job_vacancy, 'job_title', 'Loading...') }}</router-link> <i
                        class='bx bx-chevron-right'></i>
                </span>

                <span class="text-primary" v-if="job_vacancy">
                    <router-link :to="`/hr/job-applicants/${hash_id(job_vacancy.id)}`">Applicant List</router-link> <i
                        class='bx bx-chevron-right'></i>
                </span>

                <span class="text-dark">Applicant Details</span>
            </div>

            <div class="card card-applicant-details">
                <div class="card-body">
                    <h4>Job Applicant Details</h4>
                    <div class="row">
                        <div class="col-md-8">

                            <h5>Job Vacancy Summary</h5>

                            <ul>
                                <li>
                                    <strong>Job Post: </strong>
                                    <span v-html="cn(job_vacancy, 'job_title')"></span>
                                </li>
                                <li>
                                    <strong>Job Responsibilities: </strong>
                                    <span v-html="cn(job_vacancy, 'job_responsibilities')"></span>
                                </li>
                                <li>
                                    <strong>Job Category: </strong>
                                    <span v-html="cn(job_vacancy, 'job_category.name', 'Loading...')"></span>
                                </li>
                                <li>
                                    <router-link :to="`/hr/recruitments/job-vacancy-details/${hash_id(job_vacancy.id)}`">View Job Vacancy Details</router-link>
                                </li>
                            </ul>
                            
                            <h5>Applicant Information</h5>
                            <ul>
                                <li class="mb-2">
                                    <strong>Name: </strong>
                                    <span>{{ cn(employee, 'first_name', 'N/A')  }} {{ cn(employee, 'last_name', '')  }}</span>
                                </li>
                                <li class="mb-2" v-if="cn(employee, 'primary_phone', null)">
                                    <strong>Phone: </strong>
                                    <span>{{ cn(employee, 'primary_phone', 'N/A')  }}</span>
                                </li>
                                <li class="mb-2">
                                    <strong>Email: </strong>
                                    <span v-html="cn(employee, 'email', 'Loading...')"></span>
                                </li>
                                <li class="mb-2">
                                    <strong>Summary: </strong>
                                    <span v-html="cn(applicant, 'summary', 'Loading...')"></span>
                                </li>
                                <li class="mb-2" v-if="cv">
                                    <strong>Resume Attachment: </strong>

                                    <a :href="apiUrl(`download/${hash_id(cv.id)}/${cv.original_name}`)" download>
                                        <i class="fa fa-paperclip" aria-hidden="true"></i>
                                        <span v-html="cv.original_name"></span>
                                    </a>

                                </li>
                            </ul>                         
                        </div>
                        <div class="col-md-4">

                            <table class="table" v-if="viva_schedule">
                                <thead class="thead-dark">
                                    <tr>
                                        <th>
                                            <span class="text-white">Interview Schedule</span>                                            
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr class="table-active">
                                        <td class="text-dark">
                                            <div>
                                                <strong>Interview At: </strong>
                                                {{  dDate(viva_schedule.schedule_datetime)  }}
                                                <span class="badge bg-primary rounded-pill">{{  dTime(viva_schedule.schedule_datetime)  }}</span>
                                            </div>

                                            <div class="mt-2" v-if="viva_schedule.location_type=='Office'">
                                                <strong>Location: </strong>
                                                <span class="badge bg-primary rounded-pill">{{  viva_schedule.location_type  }}</span>
                                                {{ cn(viva_schedule, 'office.name', 'Loading...') }}
                                            </div>

                                            <div class="mt-2" v-if="viva_schedule.location_type=='Online'">
                                                <strong>Location: </strong>
                                                <span class="badge bg-primary rounded-pill">{{  viva_schedule.location_type  }}</span>
                                                <a :href="viva_schedule.url" v-html="viva_schedule.url"></a>
                                            </div>

                                            <div class="mt-2" v-if="interviewers && interviewers.length">

                                                <strong>Interviewers: </strong>
                                                <span v-for="(row, index) in interviewers" class="badge bg-secondary rounded-pill me-1" :key="index">{{ row.interviewer.first_name }} {{ row.interviewer.last_name }}</span>

                                            </div>
                                            
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../../../Partials/MainLayout.vue';
import Swal from 'sweetalert2'

export default {
    name: 'JobApplicantDetails',
    metaInfo: {
        titleTemplate: '%s | Applicant Details'
    },
    components: {
        MainLayout
    },
    data(){
        return {
            office: null,
            applicant_id: null,
            applicant: null,
            employee: null,
            job_vacancy:null,
            viva_schedule: null,
            interviewers: null,
            cv: null
        }
    },
    methods: {
        fetch_applicant_details: async function () {

            let ref=this;
            let jq=ref.jq();

            this.wait_me('.card-applicant-details');

            try {
                
                let qstr={
                    applicant_id:  ref.applicant_id
                };

                let res=await jq.get(ref.apiUrl("api/v1/client/ajax/fetch_applicant_details"), qstr);

                ref.office=res.data.office;
                ref.applicant=res.data.applicant;
                ref.employee=res.data.employee;
                ref.job_vacancy=res.data.job_vacancy;
                ref.viva_schedule=res.data.viva_schedule;
                ref.interviewers=res.data.interviewers;
                ref.cv=res.data.cv;

            }catch(err){
                this.alert(ref.err_msg(err), 'error')
            }finally{
                this.wait_me('.card-applicant-details', 'hide')
            }

        },
        deleteAttachment: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                // text: "You won't be able to revert this!",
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
                    this.deleteAttachmentConfirmed(item)
                }
            })
        }
    },
    created: function () {

        this.setup_urls();

        if(!this.$route.params.hash_ids){
            this.$router.push(`/dashboard`);
        }else{

            this.applicant_id=this.hash_id(this.$route.params.hash_ids, false)[0];
            if(!this.applicant_id){
                this.$router.push(`/dashboard`);
            }

        }

    },
    mounted: function(){
        this.fetch_applicant_details();
    }
}
</script>

<style scoped>
</style>
