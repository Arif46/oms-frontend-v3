<template>
    <section>
        <main-layout>

            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">{{ cn(applicantInfo, 'job_vacancy.job_title') }}</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link v-if="cn(applicantInfo, 'job_vacancy_id', null)" :to="`/hr/job-applicants/${hash_id(applicantInfo.job_vacancy_id)}`">Applicant List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Interview Panel</span>
            </div>

            <div class="row font-size-14" v-if="diff_min < 15 && applicantInfo != null">
                <div class="col-md-6 col-lg-8">                    
                    <div class="row text-center">
                        <div class="col-md-12 col-lg-6">
                            <job-details-component class="mb-4" :applicantInfo="applicantInfo"/>
                        </div>
                        <div class="col-md-12 col-lg-6">
                            <job-applicant-component v-if="applicantInfo" :applicantInterviewer="applicantInterviewer" :applicantInfo="applicantInfo"/>

                            <div class="card mt-3 card-expected-salary py-3">
                                <div class="card-body">

                                    <div class="d-flex justify-content-between align-items-center">
                                        <span class="me-2">
                                            Expected Salary:
                                        </span>
                                        <div class="d-flex">
                                            <input type="number" class="form-control text-right me-2" style="width: 125px;" placeholder="Amount" v-model="form.expected_salary.amount"/>
                                            <button v-if="applicantInterviewer" class="btn btn-label-secondary btn-sm" v-on:click="save_expected_salary()">Save</button>
                                        </div>                               
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4 col-sm-12">
                    <weight-marking-component :applicantInterviewer="applicantInterviewer" :applicantInfo="applicantInfo"/>

                    <div class="card mt-3 card-interview-remarks">
                        <div class="card-body">

                            <label for="interview_remarks">Remarks</label>
                            <textarea id="interview_remarks" class="form-control" rows="3" placeholder="Put remarks here..." v-model="form.interview_remarks.remarks"></textarea>
                            <div class="text-right">
                                <button v-if="applicantInterviewer" class="btn btn-label-secondary btn-sm mt-2" v-on:click="save_interview_remarks()">Save</button>
                            </div>                            

                        </div>
                    </div>


                </div>
            </div>
            <div class="row font-size-14" v-else>
                <div class="col-md-12">
                    <div class="text-center">
                        <div class="card p-4">
                            <h3 v-if="interviewSchedule && interviewSchedule.schedule_datetime">
                                <small>Interview Time :</small> 
                                {{dDateTime(interviewSchedule.schedule_datetime)}}
                                <small class="badge bg-label-warning text-capitalize font-size-16">Upcoming</small>
                            </h3>
                            <h5 v-if="interviewSchedule && interviewSchedule.location_type === 'Online'">
                                URL Link : <a :href="interviewSchedule.url">Click Here</a>
                            </h5>

                            <h5 v-if="interviewSchedule && interviewSchedule.location_type === 'Office'">
                                Office Name : {{interviewSchedule.office.name}}
                                Location : {{interviewSchedule.office.address}}
                            </h5>
                        </div>
                        <div class="row mt-4">
                            <div class="col-md-12 col-lg-6">
                                <job-details-component class="mb-4" :applicantInfo="applicantInfo" :applicantInterviewer="applicantInterviewer"/>
                            </div>
                            <div class="col-md-12 col-lg-6">
                                <job-applicant-component v-if="applicantInfo" :applicantInterviewer="applicantInterviewer" :applicantInfo="applicantInfo"/>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div v-if="applicantInfo">
                <div class="row">
                    <div class="col-12">
                        <interviewers-weight-distribution :applicantInfo="applicantInfo"/>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../../Partials/MainLayout.vue';
import WeightMarkingComponent from './WeightMarking.vue'
//import moment from 'moment';
import JobApplicantComponent from './JobApplicantComponent.vue';
import JobDetailsComponent from './JobDetailsComponent.vue';
import InterviewersWeightDistribution from './InterviewersWeightDistribution.vue';

export default {
    name: 'InterviewPanel',
    components:{
    MainLayout,
    WeightMarkingComponent,
    JobApplicantComponent,
    JobDetailsComponent,
    InterviewersWeightDistribution
},
    data(){
        return{
            interviewSchedule: null,
            applicantInfo: null,
            applicantInterviewer: null,
            diff_min: null,
            job_weights: null,
            applicant: null,
            form:{
                expected_salary:{
                    applicant_id:'',
                    amount:''
                },
                interview_remarks:{
                    interviewer_id:'',
                    remarks:'',
                }
            }
        }
    },
    created(){
        this.setup_urls();
    },
    mounted(){
        this.getInitData();
        
    },
    methods:{
        getInitData: async function(){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/interview_panel_init_data_v2");
            let jq = ref.jq();
            // console.log('this.$route.params.applicantId', this.hash_id(this.$route.params.applicantId, false))
            let qstr = {
                // id: this.$route.params.id
                // applicant_id: this.hash_id(this.$route.params.applicantId, false)[0]
                applicant_id: this.$route.params.applicantId
            }
            // console.log(this.hash_id(this.$route.params.id, false));
            try {
                let res = await jq.get(url, qstr);
                this.applicantInfo = res.data.applicant;
                this.applicantInterviewer = res.data.applicantInterviewer;
                this.interviewSchedule = res.data.interviewSchedule;
                this.job_weights = res.data.job_weights;
                this.diff_min = res.data.diffMin;
                this.applicant=res.data.applicant;
                console.log('this.applicantInfo', this.applicantInfo)

                this.reset_forms();
                // var now = moment(now, );
                // var schedule_datetime = moment(this.dDateTime(this.interviewSchedule.schedule_datetime));
                // var duration = moment.duration(now.diff(schedule_datetime));

                // console.log(duration.minutes())

            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        reset_forms: function(){

          let ref=this;
          ref.form.expected_salary.applicant_id=this.applicant.id;
          ref.form.expected_salary.amount=this.applicant.expected_salary;
          if (this.applicantInterviewer) {
              ref.form.interview_remarks.interviewer_id=this.applicantInterviewer.id;
              ref.form.interview_remarks.remarks=this.applicantInterviewer.interview_remarks;
           }

        },
        save_expected_salary: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/save_interview_expected_salary');

            let form_data=ref.form.expected_salary;

            ref.wait_me('.card-expected-salary');

            try {

                let res=await jq.post(url, form_data);
                ref.alert(res.msg);
                
            } catch (error) {
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('.card-expected-salary', 'hide');
            }

        },
        save_interview_remarks: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/save_interview_remarks');

            let form_data=ref.form.interview_remarks;

            ref.wait_me('.card-interview-remarks');

            try {

                let res=await jq.post(url, form_data);
                ref.alert(res.msg);
                
            } catch (error) {
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('.card-interview-remarks', 'hide');
            }

        }
    }
}
</script>

<style scoped>
    .card-header {
        padding: 1rem 1rem 0 1rem !important;
    }
</style>