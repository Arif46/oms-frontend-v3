<template>
    <div class="card">
        <div class="card-body wait-me">
            <h5 class="card-title">
                Weight Marking
            </h5>
            <table class="table table-striped table-borderless font-size-14">
                <thead class="table-light">
                    <tr>
                        <th>Weight Name</th>
                        <th class="text-center" width="35%">Weight Value</th>
                        <th class="text-center" width="25%">Marking</th>
                    </tr>
                </thead>
                <tbody>
                <tr v-for="(weight, index) in job_weights" :key="index">
                    <td>{{ weight.weight_name }}</td>
                    <td class="text-center">{{ weight.weight_value }} </td>
                    <td class="text-center">
                        <input type="number" class="form-control form-control-sm text-right" v-model="weight.weight_marking" autocomplete="off" placeholder="Mark"/>
                    </td>
                </tr>
                <tr class="text-bold-600" style="border-top: 1px solid lightgray">
                    <td colspan="2"  class="text-right">Total Marks = </td>
                    <td class="text-center">{{ getTotalMarks }}</td>
                </tr>
                <tr v-if="applicantInterviewer">
                    <td colspan="3" class="text-right">
                        <button type="button" @click="add_weight_marking" class="btn btn-label-secondary btn-xs">Submit</button>
                    </td>
                </tr>
                </tbody>
            </table>
            <!-- <div class="row border-bottom">
                <div class="col-md-6">Weight Name</div>
                <div class="col-md-3">Weight Value</div>
                <div class="col-md-3">Marking</div>
            </div>
            <div class="row mt-2" v-for="(weight, index) in job_weights" :key="index">
                <div class="col-md-6 form-group">
                    <input readonly type="text" class="form-control form-control-sm" v-model="weight.weight_name"/>
                </div>
                <div class="col-md-3 form-group">
                    <input readonly type="text" class="form-control form-control-sm text-right" v-model="weight.weight_value"/>
                </div>
                
                <div class="col-md-3 form-group">
                    <input type="number" :id="'weight'+index" class="form-control form-control-sm text-right" :max="weight.weight_value" v-model="weight.weight_marking"/>
                </div>
            </div>
            <div class="row">
                <div class="text-right">
                    <button type="button" @click="add_weight_marking" class="btn btn-label-secondary btn-xs">Submit</button>
                </div>
            </div> -->
        </div>
    </div>
</template>

<script>

export default {
    name: "WeightMarking",
    props:['applicantInterviewer', 'applicantInfo'],
    data(){
        return{
            job_weights: [],
            weight_marking: []
        }
    },
    computed: {
        getTotalMarks: function () {
            let sum = 0
            if (this.job_weights) {
                this.job_weights.forEach(item => {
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
        this.setup_urls()
    },
    mounted(){
        this.get_weight_marking_init_data()
    },
    methods:{
        get_weight_marking_init_data: async function(){
            let ref = this;
            let jq = ref.jq();
            try {
                ref.wait_me('.wait-me');
                const params = {
                    job_vacancy_id : this.applicantInfo.job_vacancy_id,
                    interviewer_id : this.applicantInterviewer ? this.applicantInterviewer.id : '',
                }
                let res = await jq.get(ref.apiUrl("api/v1/client/ajax/job_interview_weight_marking_init_data"), params);
                if(res.data.job_weights.length) {
                    ref.job_weights = res.data.job_weights.map(item => {
                        item.weight_marking = 0
                        return Object.assign(item)
                    });
                }
                ref.weight_marking = res.data.weight_marking;

                if(this.job_weights.length){

                    ref.job_weights.map((item)=>{

                        let weight_mark=ref.weight_marking.find(nested_item=>{
                            return nested_item.job_weight_id==item.id;
                        });

                        if(weight_mark && weight_mark.weight_marking){
                            item.weight_marking=weight_mark.weight_marking;
                        }else{
                            item.weight_marking = '';
                        }

                    });

                }

            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.wait-me', 'hide')
            }
        },
        add_weight_marking: async function(){
            // console.log(this.job_weights);
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_or_update_job_interview_weight_marking");
            let jq = ref.jq();
            let obj = null
            if (this.applicantInterviewer != null) {
                obj = {
                    job_vacancy_id : this.applicantInfo.job_vacancy_id,
                    job_applicant_id : this.applicantInfo.id,
                    job_interviewer_id : this.applicantInterviewer.id,
                    job_interview_schedule_id : this.applicantInterviewer.job_interview_schedule_id
                }
            }
            ref.wait_me('.wait-me')
            try {

                let res = await jq.post(url, {...obj, job_weights: this.job_weights});

                this.get_weight_marking_init_data();

                /* this.job_weights = []
                this.job_weights = res.data.job_weights
                if (this.job_weights.length) {
                    this.job_weights.forEach(item => {
                        if (item.job_interview_weight != null) {
                            item.weight_marking = item.job_interview_weight.weight_marking
                        }else{
                            item.weight_marking = 0
                        }
                    })
                } */

                ref.alert(res.msg);
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.wait-me', 'hide')
            }
        }
    }
}
</script>

<style>
.table > :not(caption) > * > * {
    padding: 10px;
}
</style>