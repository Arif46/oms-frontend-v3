<template>
    <section>
        <div class="modal fade show d-block wait-me" id="interview-schedule-modal">
            <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h6 class="modal-title" id="modalCenterTitle">
                            Interview Schedule
                        </h6>
                        <button
                            @click="hideModal"
                            v-tooltip="'Close'"
                            type="button"
                            class="btn-close btn-xs"
                        ></button>
                    </div>
                    <div class="modal-body">

                        <div class="row g-2">
                            <div class="col-md-4 form-group">
                                <label>
                                    Location Type
                                    <span class="text-danger">*</span>
                                </label>
                                <treeselect
                                    :options="interview_location"
                                    placeholder="Select Location"
                                    v-model="interviewSchedule.location_type"
                                    @input="getLocation(interviewSchedule.location_type)"
                                    :disabled="interviewSchedule.interview_completed ? true : false"
                                />
                            </div>
                            <div class="col-md-8 form-group">
                                <label v-if="interviewSchedule.location_type === 'Online'">
                                    Interview Link
                                    <span class="text-danger">*</span>
                                </label>
                                <input type="text" v-if="interviewSchedule.location_type === 'Online'" v-model="interviewSchedule.url" class="form-control form-control-sm" placeholder="Enter Url"
                                :disabled="interviewSchedule.interview_completed?true:false"
                                />
                                <label v-if="interviewSchedule.location_type === 'Office'">
                                    Office
                                    <span class="text-danger">*</span>
                                </label>
                                <treeselect
                                    v-if="interviewSchedule.location_type === 'Office'"
                                    :options="offices"
                                    placeholder="Select Office"
                                    v-model="interviewSchedule.office_id"
                                    :disabled="interviewSchedule.interview_completed ? true : false"
                                />
                            </div>
                        </div>

                        <div class="row g-2">
                            <div class="col-md-6">
                                <div class="row g-2">
                                    <label class="mb-0">
                                        Datetime
                                        <span class="text-danger">*</span>
                                    </label>
                                    <div class="col-md-6 form-group">
                                        <flat-pickr :config="config" class="form-control" v-model="interviewSchedule.date" placeholder="Date"
                                        :disabled="interviewSchedule.interview_completed ? true : false"
                                        ></flat-pickr>
                                    </div>
                                    <div class="col-md-6 form-group">
                                        <treeselect
                                            :options="times"
                                            placeholder="Time"
                                            v-model="interviewSchedule.time"
                                            @input="getTime(time)"
                                            :disabled="interviewSchedule.interview_completed ? true : false"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>
                                    Interviewers
                                    <span class="text-danger">*</span>
                                </label>
                                <treeselect
                                    v-model="interviewSchedule.interviewer_ids"
                                    :options="interviewers"
                                    placeholder="Select Interviewer"
                                    :multiple="true"
                                    @deselect="getDselectedData($event)"
                                    @input="selectInterviewer($event)"
                                    :disabled="interviewSchedule.interview_completed ? true : false"
                                />
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-8 form-group" v-if="!interviewSchedule.interview_completed">
                                <label>Send Email Function</label>
                                <treeselect v-model="interviewSchedule.send_email_option" :options="sendEmailOptionList" placeholder="Select Email Option"/>
                            </div>
                            <div v-if="interviewSchedule.id" class="col" :class="interviewSchedule.interview_completed ? 'mt-1 mb-4': 'mt-4'">
                                <label class="switch switch-square">
                                <input type="checkbox"
                                :disabled="interviewSchedule.interview_completed ? true : false"
                                class="switch-input"
                                v-model="interviewSchedule.interview_completed"
                                v-on:change="mark_interview_as_completed()"/>
                                <span class="switch-toggle-slider">
                                    <span class="switch-on"></span>
                                    <span class="switch-off"></span>
                                </span>
                                <span class="switch-label">Mark as Completed</span>
                                </label>
                            </div>
                        </div>

                    </div>

                    <div class="modal-footer" v-if="!interviewSchedule.interview_completed">

                        <button @click="hideModal" type="button" class="btn btn-label-secondary btn-xs">
                            Close
                        </button>
                        <button type="button" @click="addInterviewSchedule()" class="btn btn-label-secondary btn-xs">Submit</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from "moment";

export default {
    props:['applicant'],
    components:{
        Treeselect
    },
    data(){
        return{
            offices: [],
            config: {
                minDate: 'today',
                dateFormat: "d.m.Y"
            },
            interview_location: [
                {
                    id: 'Office',
                    label: 'Office'
                },
                {
                    id: 'Online',
                    label: 'Online'
                },
            ],
            times: [],
            offices: [],
            officeList: [],
            interviewers: [],
            interviewSchedule: {
                id: null,
                job_vacancy_id: null,
                job_applicant_id: null,
                schedule_datetime: null,
                location_type: 'Online',
                office_id: null,
                interview_panels_url: null,
                address: "",
                office_name: "",
                applicant_interviewers:[],
                interviewer_ids:[],
                clock_division: "",
                time_label: null,
                date: null,
                time: null,
                interview_completed: 0,
                send_email_option: null
            },
            deselected_interviewer: null,
            selectedInterviewers: [],
            applicant_interviewers: [],
            sendEmailOptionList: [
                {
                    id: 'dontanyone',
                    label: 'Don\'t email anyone'
                },
                {
                    id: 'everyone',
                    label: 'Email everyone'
                },
                {
                    id: 'dontcandidate',
                    label: 'Don\'t email candidate only'
                },
            ],
        }
    },
    created(){
        this.setup_urls();
        this.interviewSchedule.date = moment().format('DD.MM.YYYY')
    },
    mounted(){
        this.getInitData()
        this.interviewSchedule.job_applicant_id = this.applicant.job_applicant_id
        this.interviewSchedule.job_vacancy_id = this.applicant.job_vacancy_id
    },
    watch:{
        'interviewSchedule.office_id': function(newVal, oldVal){
            if (newVal) {
                let obj = this.officeList.find(item => item.id === newVal)
                if (obj != null) {
                    this.interviewSchedule.office_name = obj.name
                    if (obj.address != null) {
                        this.interviewSchedule.address = obj.address.address
                    }
                }
                this.interviewSchedule.url = ""

            }
        }
    },
    methods:{
        hideModal(){
            this.$emit('closeModal', true)
        },
        getInitData: async function(){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/job_interview_schedule_init_data");
            let jq = ref.jq();
            let qstr = {
                job_vacancy_id: this.applicant.job_vacancy_id,
                job_applicant_id: this.applicant.job_applicant_id
            }

            try {
                let res = await jq.get(url, qstr);
                this.times = res.data.times
                this.officeList = res.data.offices
                if (res.data.interviewerSchedule) {
                    this.interviewSchedule = res.data.interviewerSchedule
                    this.applicant_interviewers = res.data.applicantInterviewers

                    var dateObj = res.data.interviewerSchedule.schedule_datetime.split(" ");
                    // console.log('dateObj', dateObj)
                    // this.date = moment(dateObj[0]).format('DD MMM YYYY');
                    this.interviewSchedule.date =  moment(dateObj[0]).format('DD.MM.YYYY')
                    const timeItem = res.data.times.find(item => item.id == dateObj[1])
                    this.interviewSchedule.time =  timeItem ? timeItem.id : null
                    // this.time = dateObj[1]
                    // let split_time = dateObj[1].split(":")
                    // let obj = parseInt(split_time[0])+6
                    // let obj1 = split_time[1]
                    // let obj2 = split_time[2]
                    // if (obj < 10) {
                    //     this.time = '0'+obj+':'+obj1+':'+obj2
                    // }else{
                    //     this.time = obj+':'+obj1+':'+obj2
                    // }

                }

                if (res.data.applicantInterviewers.length) {
                    this.interviewSchedule.interviewer_ids = res.data.applicantInterviewers.map((item) => {
                        return item.employee_id
                    })
                }

                if (res.data.offices.length) {

                    this.offices = res.data.offices.map((item) => {
                        return {
                            id: item.id,
                            label: item.name,
                            address_id: item.address_id
                        }
                    })
                }

                if (res.data.interviewers.length) {

                    this.interviewers = res.data.interviewers.map((item) => {
                        return {
                            id: item.employee.id,
                            label: item.employee.first_name
                        }
                    })
                }

            } catch (error) {
                ref.alert(ref.err_msg(error), "error");
            }
        },
        addInterviewSchedule: async function(){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_or_update_job_interview_schedule_v2");
            let jq = ref.jq();
            if (this.interviewSchedule.date && this.interviewSchedule.time) {
                this.interviewSchedule.schedule_datetime = this.interviewSchedule.date +' '+ this.interviewSchedule.time
            }
            // console.log(this.interviewSchedule);
            ref.wait_me('.wait-me')
            try {
                let res = await jq.post(url, {...this.interviewSchedule, deselected_interviewer : this.deselected_interviewer});
                ref.alert(res.msg);
                this.$emit('getListData', true)
                this.$emit('closeModal', true)
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.wait-me', 'hide')
            }
        },
        selectInterviewer(){
            if (this.applicant_interviewers.length) {
                let data = []
                this.selectedInterviewers.map((item) => {
                    this.applicant_interviewers.map(ele => {
                        if (ele.employee_id === item) {
                            data.push({
                                id: ele.id,
                                employee_id: item,
                                interview_panels_url: ele.interview_panels_url
                            })
                        }
                    })
                })
                this.interviewSchedule.applicant_interviewers = []
                this.interviewSchedule.applicant_interviewers = data
            }else{
                this.interviewSchedule.applicant_interviewers = this.selectedInterviewers.map((item) => {
                    return {
                        id: null,
                        employee_id: item,
                        interview_panels_url: null
                    }
                })
                this.deselected_interviewer = null
            }

        },
        getDselectedData(item){
            if (this.applicant_interviewers.length) {
                this.applicant_interviewers.map((ele) => {
                    if (ele.employee_id === item.id) {

                        this.deselected_interviewer.push({
                            id: ele.id
                        })
                    }
                })
            }else{
                this.deselected_interviewer = null
            }
        },
        getOffice(office){
            // console.log(office);
            // let obj = this.officeList.find(item => item.id === office)
            // this.interviewSchedule.office_name = obj.name
            // this.interviewSchedule.address = obj.address.address
            // this.interviewSchedule.url = ""
        },
        getTime(time){
            let obj = this.times.find((item) => item.id === time)
            this.interviewSchedule.time_label = obj.label
        },
        getLocation(location){
            // console.log(location);
            if (location === 'Online') {
                this.interviewSchedule.office_name = 'Revinr'
                this.interviewSchedule.address = ''
            }
        },
        mark_interview_as_completed: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/mark_interview_as_completed');

            let form_data={
                iv_schedule_id: ref.interviewSchedule.id,
                iv_completed: ref.interviewSchedule.interview_completed
            }

            ref.wait_me('#interview-schedule-modal');

            try{

                const res = await jq.post(url, form_data);
                this.alert(res.msg)
                if (res.success) {
                    this.$emit('getListData')
                    this.$emit('getTopCandidates')
                }

            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
                ref.interviewSchedule.interview_completed=!ref.interviewSchedule.interview_completed;
            }finally{
                ref.wait_me('#interview-schedule-modal', 'hide');
            }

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
/* label {
    font-size: 12px;
    color: #000;
} */
</style>
