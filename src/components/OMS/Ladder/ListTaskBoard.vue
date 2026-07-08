<template>
    <section class="wait-me">
        <div class="row mb-3">
            <div class="form-group task-input">

                <input type="text" class="form-control input-padding" v-model="task.task_name" placeholder="Create New Task">
                
                <div class="btn-icon">

                    <input type="text" class="form-control form-control-sm mr-2" placeholder="Weight Value" v-model="task.weight" style="width: 124px;"/>

                    <i class="fa fa-tags icon-style" v-tooltip="'Edit Tags'" @click="tag_div = !tag_div"></i>
                    <i class="fa fa-user icon-style" v-tooltip="'User'"  @click="user_div = !user_div"></i>
                    <i class="fa fa-calendar icon-style" v-tooltip="'Set Start & End Date'" @click="calendar_div = !calendar_div"></i>
                    <i :class="task.priority === 1 ? 'text-warning' : task.priority === 2 ? 'text-primary' : task.priority === 3 ? 'text-info' : task.priority === 4 ? 'text-light' : ''" class="fa fa-flag icon-style" v-tooltip="'Set priority'"  @click="priority_div = !priority_div"></i>
                    <span @click="addTask()" class="badge bg-primary button-save">Save</span>
                    <i class="fa fa-times cancle-icon" @click="reset_forms()" v-tooltip="'Reset'" aria-hidden="true"></i>
                </div>

                <tag-component class="tag-div" v-if="tag_div" :task="task" v-click-outside="hideSection"/>

                <assign-users class="user-div" v-if="user_div" :task="task" :users="users" v-click-outside="hideSection" v-on:users-updated="update_task_users"/>

                <calendar-component class="calendar-div" v-if="calendar_div" @endTime="getEndTime" :task="task" :times="times" v-click-outside="hideSection"/>

                <priority-component class="priority-div" v-if="priority_div" :task="task" v-click-outside="hideSection"/>

            </div>
        </div>
    </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import MainLayout from '../Partials/MainLayout.vue';
import CalendarComponent from '../Task/Calendar.vue'
import TagComponent from '../Task/Tag.vue'
import AssignUsers from '../Task/AssignUsers.vue'
import PriorityComponent from '../Task/Priority.vue'
import draggable from 'vuedraggable'
import Hashids from 'hashids';

export default {
    name: "TaskBoard",
    components:{
        MainLayout,
        Treeselect,
        CalendarComponent,
        TagComponent,
        AssignUsers,
        PriorityComponent,
        draggable
    },
    data(){
        return{
            endTime: false,
            calendar_div: false,
            tag_div: false,
            user_div: false,
            priority_div: false,
            ladder: null,
            times: [],
            users: [],
            ladderViewList:[{id:1, label: 'Card View'},{id:2, label:'List View'}],
            ladder_view: 1,
            task:{
                id: null,
                task_ladder_id: null,
                task_ladder_stage_id: null,
                task_name: "",
                priority: null,
                start_date: null,
                start_time: null,
                end_date: null,
                end_time: null,
                task_users: [],
                task_tags: [],
                selected: null,
                weight: ''
            },
            config: {
                inline: true,
                minDate: null     
            },
            download_url: '#'
        }
    },
    methods:{
        taskDetails(id){
            this.$emit('showModal', {id: id, name: 'details'})
        },
      
        getEndTime(time){
            this.endTime = time
        },

        hideSection(){
            this.user_div = false
            this.tag_div = false
            this.calendar_div = false
            this.priority_div = false
        },

        addTask: async function(){

            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/add_task');
            let jq=ref.jq();
            ref.task.task_ladder_id = ref.ladder.id
            ref.task.task_ladder_stage_id = ref.ladder.ladder_stages[0].id
            if (ref.endTime) {
                ref.task.end_time = ref.endTime
            }

            ref.wait_me(".wait-me");

            try {
                let res=await jq.post(url, ref.task);
                ref.reset_forms();
                ref.ladder = res.data.ladder
                ref.$emit('TaskList', true)
                ref.alert(res.msg);

            } catch (error) {
                ref.alert(ref.err_msg(error), "error");
            }finally{
                ref.wait_me(".wait-me", "hide");
            }
        },

        getInitData: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/ladder-task-board-init-data');
            let jq=ref.jq();
            let qstr = {
                id: this.$route.params.id
            };
            ref.wait_me(".wait-me");
            try {
                let res=await jq.get(url, qstr);
                this.ladder = res.data.ladder
                //console.log(this.ladder);
                // this.users = res.data.users
                this.users = res.data.ladder_user_list
                res.data.times.map((item) => {
                    if(parseInt(item.id) >= 9 && parseInt(item.id) < 22){
                        this.times.push({
                            id: item.id,
                            label: item.label
                        })
                    }
                })
                this.times.splice(this.times.length - 3, 3);
            } catch (error) {
            }finally{
                ref.wait_me(".wait-me", "hide");
            }
            this.gen_download_url()
        },



        gen_download_url: function () {
            var ref=this;
            var jq=this.jq();
            var hash_ids  = new Hashids('sams_pay_export_hash_salt', 30);
            var company_id = ref.auth_user.company_id;
            this.download_url = ref.apiUrl('download/download_task_list_report/'+hash_ids.encode(company_id));
            const params = { 
            auth_id: ref.auth_user.id,
            id: this.hash_id(this.$route.params.id, false)[0]
            }
            var params_query = jq.param(params)
            this.download_url += '?' + params_query
        },

        get_hash_id(){
            this.$router.push({
                name: "TaskList",
                params: { id: this.$route.params.id }
            });
        },
        update_task_users: function(ev){
            
            this.task.task_users=ev.map(row=>{
                return {
                    task_id:'',
                    user_id: row
                };
            });

        },
        reset_forms: function(){

            let ref=this;

            ref.task.task_name="";
            ref.task.priority="";
            ref.task.start_date=null;
            ref.task.start_time=null;
            ref.task.end_date=null;
            ref.task.end_time=null;
            ref.task.task_users=[];
            ref.task.task_tags=[];
            ref.task.weight='';

        }
    },
    created(){
        this.setup_urls();
    },
    mounted(){
        if (this.$route.params.id != undefined) {
            this.getInitData();
        }
    }
}
</script>

<style scoped>
    .modal-body{
        min-height: 200px !important;
        padding: .8rem !important;
    }
    .modal .btn-close {
        background-color: none !important;
        padding: 0 0 0px 0px !important;
        margin: 0px 38px 0 auto !important;
        z-index: 1;
    }
    .modal-simple .modal-content {
        padding: 0.5rem !important;
    }
    .modal-simple .btn-close {
        position: absolute;
        top: -6px !important;
    }
    .bg-body{
        background: #fff !important;
    }
    .title-style{
        margin-top: -1%;
        margin-bottom: .5%;
    }
    .card-header{
        border-bottom: 1px solid #ddd;
        padding: 5px 0px 5px 0px;
        text-align: center;
        text-transform: capitalize;
        background: #5a8dee;
        color: #fff;
        font-size: 16px;
    }
    .card-body{
        padding: 10px !important;
        background: #fff5ee;
        min-height: 100px;
        /*max-height: 250px;*/
    }
    .fa-star{
        font-size: 12px;
        margin-right: 5px;
    }
    .task-font-size{
        font-size: 14px;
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
    .task-input{
        position: relative;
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
    .button-save {
        cursor: pointer;
        display: inline-block;
        margin-right: 6%;
    }
    .calendar-div{
        width: 40%;
        height: 277px;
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
        min-height: 150px;
        padding: 0.5rem;
        background-color: white;
        border-radius: 5px;
        position: absolute;
        /* top: 38%; */
        right: 13px;
        z-index: 1111;
        float: right;
        overflow-x: auto;
        box-shadow: 0 1px 10px #00000040;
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
    .fa-thumbtack{
        font-size: 12px;
    }
    .task-item{
        display: flow-root;
        padding: 3%;
        cursor: pointer;
    }
    .ladder-width{
        width: 46% !important;
        margin-left: 29%;
    }
    .input-padding{
        padding: 1.1rem !important;
    }

    .row-fluid {
     white-space: nowrap;
    }
    .row-fluid .col-md-3{
        display: inline-block;
    }
    .scrolling-wrapper{
        /* width: 30%; */
        overflow-x: auto;
        /* height: 450px; */
    }
</style>