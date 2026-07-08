<template>
    <section>
        <div class="form-row" v-if="tempData">
           
            <div class="col-sm-7" style="position: relative;">
                <div class="form-group">
                <input type="text" @click="changeInput('end-date')" readonly class="form-control task-form-control" v-model="tempData.end_date" placeholder="End Date">
                    
                </div>
                <span title="Reset" class="end-time-cancle-btn" @click="visibleDateTimeInput(null, 'end')" v-if="tempData.end_date && end_time">
                <i class="fa fa-close reset-date-time" @click="resetDateTime('end')"></i>
                </span>
            </div>
            <div class="col-sm-5">
                <div v-if="tempData.end_time && visibleEndTask">
                <treeselect
                    :options="times"
                    @input="visibleDateTimeInput(end_time, 'end-time')"
                    placeholder="End Time"
                    v-model="tempData.end_time"
                />
            </div>
            </div>
            <!-- <div v-if="tempData.end_date && visibleEndTask" :class="tempData.end_date ? 'task-end-time' : ''">
                <treeselect
                    :options="times"
                    @input="visibleDateTimeInput(end_time, 'end-time')"
                    placeholder="End Time"
                    v-model="tempData.end_time"
                />
            </div> -->
        </div>
        <div class="row" style="margin-top: -11px">
            <div class="col-md-12">
                <div class="form-group" id="flat_pickr_custom" >
                    <flat-pickr ref="inline_flat_pickr" :config="config" class="form-control" @input="getTaskDate(task_date)" v-model="task_date" placeholder="Start Date"></flat-pickr>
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
    props:['task', 'times', 'componentName'],
    components:{
        Treeselect
    },
    data(){
        return{
            visibleEndTask: true,
            visibleStartTask: true,
            task_date: null,
            task_date_input: "start-date",
            end_time: null,
            tempData: null,
            config: {
                inline: true,
                // minDate: 'today',
                dateFormat: 'd m Y'
            },
        }
    },
    mounted(){
        if (this.componentName === 'TaskDetails' || this.componentName === 'TaskList') {
            this.$emit('getName', 'calendar')
        }
        this.tempData = this.clone_object(this.task)
        if (this.tempData && this.tempData.start_time== undefined && this.tempData.end_time && this.tempData.start_date === undefined) {

            var endDateTime = this.tempData.end_time.split(" ");
            this.tempData.end_date = endDateTime[0]
            this.tempData.end_time = endDateTime[1]
            this.task.end_date = endDateTime[0]
            this.task.end_time = endDateTime[1]
            this.end_time = endDateTime[1]
            this.tempData_date = dateObj[0]
            //this.config.minDate = dateObj[0]
            
        }
    },
    methods:{
        visibleDateTimeInput(end_time, val){
            this.task.end_time = this.tempData.end_time
        },
        changeInput(val){

            this.task_date_input=val;

            let fpi=this.$refs.inline_flat_pickr;

            //console.log(fpi);

           if(val=='end-date'){
                fpi.fp.setDate(this.tempData.end_date);
            }

            // this.$emit('dataAssign', this.task)
        },
        getTaskDate(val){
            console.log('end', val);
            console.log('start_date',  this.tempData.start_date);
            console.log('start_time', this.tempData.start_time);
            console.log('end_date', this.tempData.end_date);
            console.log('end_time', this.tempData.end_time);
           if(this.task_date_input === "end-date" || this.tempData.start_date == null  && this.config.minDate != null){
            console.log('ok');
                this.tempData.end_date = val
                this.task.end_date = val
                this.task.time = this.tempData.end_time
                this.$emit('dataAssign', this.task)
            }
        },
        resetDateTime(val){
           
        this.tempData.end_date = null
        this.end_time = null
        this.visibleEndTask = true;
            
        }
    }
}
</script>

<style>
    .calender-right{
        position:absolute;
        right: 13%;
    }
    .task-start-time{
        position: absolute;
        left: 21%;
        z-index: 1;
        width: 27%;
        margin-left: .4rem;
        /* top: 3%; */
    }
    .task-end-time{
        position: absolute;
        right: .5rem;
        z-index: 1;
        width: 27%;
        /* top: 3%; */
    }
    .flatpickr-input[readonly] {
        cursor: pointer;
        display: none !important;
    }
    .start-time-cancle-btn{
        font-size: 12px;
        font-weight: 700;
        color: #000;
        cursor: pointer;
        position: absolute;
        z-index: 4;
        right: 16%;
        top: 20%;
    }
    .end-time-cancle-btn{
        font-size: 12px;
        font-weight: bold;
        color: #000;
        cursor: pointer;
        position: absolute;
        z-index: 4;
        right: 16%;
        top: 20%;
    }
    #flat_pickr_custom .flatpickr-day {
        max-width: 68px!important;
        height: 26px!important;
        line-height: 26px!important;
    }
</style>