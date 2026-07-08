<template>
    <section>
        <div class="modal fade show d-block" id="interviewer">
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h6 class="modal-title" id="modalCenterTitle">
                            Interviewer
                            <span class="color-red">*</span>
                        </h6>
                        <button
                            @click="hideModal"
                            type="button"
                            class="btn-close btn-xs"
                            v-tooltip="'Close'"
                        ></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="form-group">
                                <treeselect
                                    :options="employees"
                                    placeholder="Select Interviewer"
                                    @input="selectUser($event)"
                                    v-model="employeeIdArr"
                                    :multiple="true"
                                />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button @click="hideModal" type="button" class="btn btn-label-secondary btn-xs">
                            Close
                        </button>
                        <button type="button" @click="addJobInterviewers" class="btn btn-label-secondary btn-xs">Submit</button>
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

export default {
    props:['employees', 'jobVacancyId', 'employeeIds'],
    components:{
        Treeselect
    },
    data(){
        return{
            interviewers: [],
            employeeIdArr: []
        }
    },
    created(){
        this.setup_urls();
    },
    mounted(){
        this.employeeIdArr = this.employeeIds
    },
    methods:{
        hideModal(){
            this.$emit('closeModal', true)
        },
        selectUser(items){
            this.interviewers = []
            items.forEach(item => {
                this.interviewers.push({
                    job_vacancy_id: this.jobVacancyId,
                    employee_id: item
                })
            })
        },
        addJobInterviewers: async function(){
            // console.log(this.interviewers);
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_job_interviewers");
            let jq = ref.jq();
            try {
                let res = await jq.post(url, {interviewers: this.interviewers});
                ref.alert(res.msg);
                this.$emit('closeModal', true)
                this.$emit('listReload', true)
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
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
</style>