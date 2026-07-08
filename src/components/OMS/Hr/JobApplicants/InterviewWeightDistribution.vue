<template>
    <section class="wait_me_list">
        <div class="modal fade show d-block">
            <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h6 class="modal-title" id="modalCenterTitle">
                            Interview Weight Distribution
                        </h6>
                        <button
                            @click="hideModal"
                            v-tooltip="'Close'"
                            type="button"
                            class="btn-close btn-xs"
                        ></button>
                    </div>
                    <div class="modal-body p-2">
                        <div class="row font-size-13" v-if="applicantInfo">
                            <div class="col">
                                <p class="text-truncate fw-semibold text-dark-blue mb-0">
                                    <b>Name:</b> <span v-if="applicantInfo.employee">{{ applicantInfo.employee.first_name + ' ' + applicantInfo.employee.last_name }}</span><br/>
                                </p>
                                <p class="text-truncate fw-semibold">
                                    <b>Designation:</b> <span v-if="applicantInfo.job_vacancy">{{ applicantInfo.job_vacancy.job_title }}</span><br/>
                                </p>
                            </div>
                            <div class="col text-right">
                                <div class="icon-hover" @click="printInterViewWeightDistribution()"><i class="fa fa-print text-secondary font-size-16" aria-hidden="true"></i></div>
                                <p class="text-truncate fw-semibold text-dark-blue">
                                    <b>Interview Date and Time:</b> <span v-if="applicantInfo.interview_schedule">{{ dDate(applicantInfo.interview_schedule.schedule_datetime) }} | {{ dTime(applicantInfo.interview_schedule.schedule_datetime) }}</span><br/>
                                </p>
                            </div>
                        </div>
                        <div class="table-responsive border rounded">
                            <table class="table table-sm">
                                <thead>
                                    <tr class="">
                                        <th class="align-middle">
                                            <small class="text-bold-800">Weight name</small>
                                            
                                        </th>
                                        <th class="align-middle text-center">
                                            <small class="text-bold-800">Weight Value</small>
                                        </th>
                                        <th class="align-middle text-center" v-for="(interviewer, i_index) in list.interviewers" :key="i_index">
                                            <small class="text-bold-800">
                                            Assessed by<br>
                                            {{ cn(interviewer, 'interviewer.first_name', null)+' '+cn(interviewer, 'interviewer.last_name', null) }} 
                                            </small>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(row, index) in list.job_weights" :key="index">
                                        <td class="align-middle">
                                            <small  v-html="row.weight_name"></small>
                                        </td>
                                        <td class="align-middle text-center">
                                            <small v-html="row.weight_value"></small>
                                        </td>
                                        <td class="align-middle text-center" v-for="(interviewer, i_index) in list.interviewers" :key="i_index">
                                            <small v-html="assessment(row.id, interviewer.id)"></small>
                                        </td>
                                    </tr>
                                    <tr class="bg-light-secondary">
                                        <td class="align-middle">
                                            <small class="text-bold-800">Total</small>
                                        </td>
                                        <td class="align-middle text-center">
                                            <small class="text-bold-800">{{ getTotalWeightValue }}</small>
                                        </td>
                                        <td class="align-middle text-center" v-for="(interviewer, i_index) in list.interviewers" :key="i_index">
                                            <small class="text-bold-800" v-html="interviewer.weight_marking">
                                            </small>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="row font-size-13" v-if="applicantInfo">
                            <div class="col text-center" v-if="applicantInfo.interview_rating">
                                <div class="d-flex align-items-center  justify-content-center">
                                    <b class="text-truncate fw-semibold me-2 font-size-14">Average Score:</b>
                                    <div class="avatar avatar-xs">
                                        <span class="avatar-initial rounded-circle bg-success text-bold-600">{{ applicantInfo.interview_rating }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">                        
                        <button @click="hideModal" type="button" class="btn btn-label-secondary btn-xs">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <vue-html2pdf :image="{ type: 'jpg', quality: 1 }" :show-layout="false" :float-layout="true"
            :enable-download="false" :preview-modal="true" :paginate-elements-by-height="1400"
            :filename="applicantInfo && applicantInfo.employee && applicantInfo.employee.first_name ? `Interview Weight Distribution of ${applicantInfo.employee.first_name} (${applicantInfo.employee.employee_code})` : 'Interview Weight Distribution'" :pdf-quality="2" :manual-pagination="true" pdf-format="a4"
            :pdf-margin="10" pdf-orientation="portrait" pdf-content-width="800px" @progress="onProgress($event)"
            ref="InterviewWeightDistributionPdf">
            <section slot="pdf-content">
                <interview-weight-distribution-print-content :applicantInfo="applicantInfo" :list="list"/>
            </section>
        </vue-html2pdf>

    </section>
</template>

<script>
import InterviewWeightDistributionPrintContent from './InterviewWeightDistributionPrintContent.vue'
export default {
    props:['applicant'],
    components:{
        InterviewWeightDistributionPrintContent
    },
    data(){
        return{
            applicantInfo: '',
            list:{
                job_weights:[],
                interview_weights: [],
                interviewers: []
            }
        }
    },
    computed: {
        getTotalWeightValue: function () {
            let sum = 0
            if (this.list.job_weights) {
                this.list.job_weights.forEach(item => {
                    let weight_value = item.weight_value ? parseInt(item.weight_value) : 0
                    sum += weight_value
                })
                return sum
            } else {
                return sum
            }
        },
        getTotalMarks: function () {
            let sum = 0
            if (this.list.job_weights) {
                this.list.job_weights.forEach(item => {
                    let weight_marking = item.weight_marking ? parseInt(item.weight_marking) : 0
                    sum += weight_marking
                })
                return sum
            } else {
                return sum
            }
        }
    },
    created(){
        this.setup_urls();
        this.getInitData()
        // this.list.interviewers=this.applicant.applicant_interviewers;
    },
    mounted(){
        console.log(this.applicant);
    },
    methods:{
        onProgress(event) {
            console.log(`Processed: ${event} / 100`);
        },
        hideModal(){
            this.$emit('closeModal', true)
        },
        getInitData: async function(){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/get_interview_weights");
            let jq = ref.jq();

            let qstr = {
                aplicant_id: this.applicant.id
            }

            
            try {
                ref.wait_me('.wait_me_list')
                let res = await jq.get(url, qstr);
                ref.applicantInfo = res.data.applicant;
                ref.list.job_weights = res.data.job_weights;
                ref.list.interview_weights = res.data.interview_weights;
                
                if (this.applicant.applicant_interviewers.length) {

                    this.list.interviewers=this.applicant.applicant_interviewers.map(item => {

                        const i_weights = res.data.interview_weights.filter(row => row.job_interviewer_id==item.id)
                        item.weight_marking = 0
                        if(i_weights.length) {
                            i_weights.forEach(weight => {
                                let weight_marking = weight.weight_marking ? parseInt(weight.weight_marking) : 0
                                item.weight_marking += weight_marking
                            })
                        }
                        return Object.assign(item)
                    });
                }

            }catch(error){
                ref.alert(ref.err_msg(error), "error");
            }finally{
                ref.wait_me('.wait_me_list', 'hide')
            }
        },
        assessment: function(weight_id, interviewer_id){

            let ref=this;
            let i_weight=ref.list.interview_weights.find(row=>{
                return row.job_weight_id==weight_id && row.job_interviewer_id==interviewer_id;
            });

            if(i_weight) return i_weight.weight_marking;
            else return '-';

        },
        printInterViewWeightDistribution() {
            this.$refs.InterviewWeightDistributionPdf.generatePdf();
        }
    }
}
</script>

<style scoped>
    .modal-body {
        padding: 1rem 1rem 0 1rem !important;
    }
    .modal-header {
        padding: 1rem 1rem 0 1rem !important;
    }
    .modal-footer {
        padding: 0 1rem 1rem;
    }
</style>