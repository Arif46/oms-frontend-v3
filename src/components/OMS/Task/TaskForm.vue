<template>
<section id="task-form">
<div class="form-group task-input">

    <input type="text" class="form-control input-padding" v-model="task.task_name" placeholder="Create New Task">

    
    
    <div class="btn-icon">

        <input type="text" class="form-control form-control-sm mr-2" placeholder="Weight Value" v-model="task.weight" style="width: 124px;"/>

        <i class="fa fa-list icon-style" v-tooltip="'Task Ladder'" @click="ladder_div=!ladder_div"></i>

        <i class="fa fa-tags icon-style" v-tooltip="'Edit Tags'" @click="tag_div = !tag_div"></i>

        <i class="fa fa-user icon-style" v-if="task.task_ladder_id" v-tooltip="'User'"  @click="user_div = !user_div"></i>

        <i class="fa fa-calendar icon-style" v-tooltip="'Deadline'" @click="calendar_div = !calendar_div"></i>

        <i :class="task.priority === 1 ? 'text-warning' : task.priority === 2 ? 'text-primary' : task.priority === 3 ? 'text-info' : task.priority === 4 ? 'text-light' : ''" class="fa fa-flag icon-style" v-tooltip="'Set priority'"  @click="priority_div = !priority_div"></i>

        <span @click="addTask()" class="badge bg-label-secondary button-save">Save</span>

        <i class="fa fa-times cancle-icon" @click="reset_forms()" v-tooltip="'Reset'" aria-hidden="true"></i>

    </div>

    <assign-ladder class="ladder-div" v-if="ladder_div" :task="task" :ladders="ladders" v-click-outside="hideSection" v-on:ladder-updated="update_task_ladder"/>

    <tag-component class="tag-div" v-if="tag_div" :task="task" v-click-outside="hideSection"/>

    <assign-users class="user-div" v-if="user_div" :ladder_id="task.task_ladder_id" :task="task" :users="users" v-click-outside="hideSection" v-on:users-updated="update_task_users"/>

    <calendar-component class="calendar-div" v-if="calendar_div" @endTime="getEndTime" :task="task" :times="times" v-click-outside="hideSection"/>

    <priority-component class="priority-div" v-if="priority_div" :task="task" v-click-outside="hideSection"/>

</div>
</section>
</template>

<script>
import AssignLadder from './TaskForm/AssignLadder.vue';
import CalendarComponent from './Calendar.vue';
import TagComponent from './Tag.vue';
import PriorityComponent from './Priority.vue';
import AssignUsers from './AssignUsers.vue';
// import moment from 'moment';
export default {
    name: 'TaskForm',
    components:{
        CalendarComponent,
        TagComponent,
        PriorityComponent,
        AssignUsers,
        AssignLadder
    },
    data(){
        return {
            ladder_div: false,
            calendar_div: false,
            tag_div: false,
            user_div: false,
            priority_div: false,
            task:{
                id: null,
                task_ladder_id: null,
                task_ladder_stage_id: null,
                task_name: "",
                priority: 3,
                start_date: null,
                start_time: null,
                end_date: null,
                end_time: null,
                task_users: [],
                task_tags: [],
                selected: null,
                weight: ''
            },
            users:[],
            times:[],
            ladders:[],
        }
    },
    methods:{
        init_data: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/task_form_init_data');

            try{
                let res=await jq.get(url);
                ref.users=res.data.users;
                ref.times=res.data.times;
                ref.ladders=res.data.ladders;
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        hideSection: function(){
            this.ladder_div = false;
            this.user_div = false;
            this.tag_div = false;
            this.calendar_div = false;
            this.priority_div = false;
        },
        reset_forms: function(){

            let ref=this;

            ref.task.task_ladder_id=null;
            ref.task.task_name="";
            ref.task.priority="";
            ref.task.start_date=null;
            ref.task.start_time=null;
            ref.task.end_date=null;
            ref.task.end_time=null;
            ref.task.task_users=[];
            ref.task.task_tags=[];
            ref.task.weight='';

        },
        update_task_users: function(ev){

            this.task.task_users=ev.map(row=>{
                return {
                    task_id:'',
                    user_id: row
                };
            });

        },
        getEndTime(time){
            this.endTime = time
        },
        addTask: async function(){

            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/add_task');
            let jq=ref.jq();

            //ref.task.task_ladder_id = ref.ladder.id
            //ref.task.task_ladder_stage_id = ref.ladder.ladder_stages[0].id

            if(!this.task.task_name){
                ref.alert('Please insert task title.', "error");
                return;
            }

            if(!this.task.task_ladder_id){
                ref.alert('Please select task ladder', "error");
                return;
            }

            if (ref.endTime) {
                ref.task.end_time = ref.endTime
            }

            ref.wait_me("#task-form", {
                effect: "facebook"
            });

            
            try {
                let res=await jq.post(url, ref.task);

                ref.reset_forms();
                ref.$emit('task-added', true)
                ref.alert(res.msg);

            } catch (error) {
                ref.alert(ref.err_msg(error), "error");
            }finally{
                ref.wait_me("#task-form", "hide");
            }

        },
        update_task_ladder: async function(ev){
            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/task_form_init_data');
            let form_data={
                ladder_id: ev
            }
            let res=await jq.get(url, form_data);
            ref.users=res.data.users;
            ref.task.task_ladder_id=ev;
        }
    },
    created: function(){
        this.setup_urls();
    },
    mounted: function(){
        this.init_data();
        // var start_date = this.dDate(moment())
        this.task.start_date = null;
    }
}
</script>

<style>
.task-input{
    position: relative;
}

.input-padding{
    padding: 1.1rem !important;
    padding-right: 270px !important;
}

.btn-icon{
    position: absolute;
    right: 14px;
    top: 3%;
    display: inline-flex;
    background-color: #fff;
    width: 28%;
    height: 35px;
}

.icon-style {
    cursor: pointer;
    border-radius: 60px;
    border: 0.6px dashed #aeacb0;
    padding: 0.5em 0.5em;
    background: white;
    color: #ddd;
    font-size: 12px;
    margin-right: 10px;
}

.cancle-icon{
    font-size: 18px;
    cursor: pointer;
}

.button-save {
    cursor: pointer;
    display: inline-block;
    margin-right: 6%;
}

.ladder-div{
    width: 25%;
    min-height: 200px;
    padding: 0.5rem;
    background-color: white;
    border-radius: 5px;
    position: absolute;
    /* top: 38%; */
    right: 185px;
    z-index: 1111;
    float: right;
    overflow-x: auto;
    box-shadow: 0 1px 10px #00000040;
}

.tag-div{
    width: 29%;
    min-height: 45%;
    padding: 0.5rem;
    background-color: white;
    border-radius: 5px;
    position: absolute;
    /* top: 38%; */
    right: 1%;
    z-index: 1111;
    float: right;
    overflow-x: auto;
    box-shadow: 0 1px 10px #00000040;
}

.user-div{
    width: 25%;
    min-height: 200px;
    padding: 0.5rem;
    background-color: white;
    border-radius: 5px;
    position: absolute;
    /* top: 38%; */
    right: 160px;
    z-index: 1111;
    float: right;
    overflow-x: auto;
    box-shadow: 0 1px 10px #00000040;
}

.calendar-div{
    width: 32%;
    height: 273px;
    padding:.5rem;
    background-color:white;
    border-radius:5px;
    position:absolute;
    /* top: 31%; */
    right: 1%;
    z-index: 1111;
    float: right;
    box-shadow:  0 1px 10px #00000040;
}

.priority-div{
    width: 10%;
    min-height: 58%;
    padding: 0.5rem;
    background-color: white;
    border-radius: 5px;
    position: absolute;
    /* top: 38%; */
    right: 8%;
    z-index: 1111;
    float: right;
    overflow-x: auto;
    box-shadow: 0 1px 10px #00000040;
}
@media only screen and (max-width: 600px) {
  .btn-icon {
      position: absolute;
      right: 14px;
      top: 3%;
      display: inline-flex;
      background-color: #fff;
      width: 62%;
      height: 35px;
  }
}
.btn-label-secondary,.bg-label-secondary, .btn-primary{
    background: #13426C!important;
    color:#ffffff!important;
  }
</style>