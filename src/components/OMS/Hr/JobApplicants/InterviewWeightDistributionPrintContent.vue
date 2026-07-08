<template>
    <div class="card p-5">
        <div class="card-body">
            <div class="row mb-3">
                <div class="col text-center">
                    <h5>Interview Weight Distribution</h5>
                </div>
            </div>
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
    </div>
</template>

<script>

export default {
    props:['applicantInfo', 'list'],
    components:{},
    data(){
        return{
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
    },
    mounted(){
    },
    methods:{
        assessment: function(weight_id, interviewer_id){

            let ref=this;
            let i_weight=ref.list.interview_weights.find(row=>{
                return row.job_weight_id==weight_id && row.job_interviewer_id==interviewer_id;
            });

            if(i_weight) return i_weight.weight_marking;
            else return '-';

        },
    }
}
</script>

<style scoped>
</style>