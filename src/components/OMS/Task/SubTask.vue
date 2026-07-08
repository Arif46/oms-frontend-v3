<template>
  <section class="section-sub-tasks">

    <div class="row mb-1">
      <div class="col">
        <span class="todo-font-size">Subtask</span>
      </div>
      <div class="col text-right">
        <button type="button" v-tooltip="'Add Subtask'" @click="add_subtask()" class="btn btn-light btn-xs">
          <i class="fa fa-plus"></i>
        </button>
      </div>
    </div>
    <div class="row">
      <div class="col-md-12">
        <div class="sub-task">
          <div class="card">
            <div class="row p-1 add_task_from" v-for="(subtask, i) in subtasks" :key="i">
              <!-- <i class="fa fa-check"></i> -->
              <div class="right-inner-addon input-container">
                <i class="fa fa-tags tags_icon" v-tooltip="'Edit Tags'" @click="visibleDiv(subtask, 'tag')"></i>
                <i class="fa fa-user user_icon" v-tooltip="'User'" @click="visibleDiv(subtask, 'user-div')"></i>
                <i class="fa fa-clock-o calendar_icon" v-tooltip="'Set Start & End Date'"
                  @click="visibleDiv(subtask, 'calander-div')"></i>
                <i :class="subtask.priority === 1 ? 'text-warning' : subtask.priority === 2 ? 'text-primary' : subtask.priority === 3 ? 'text-info' : subtask.priority === 4 ? 'text-light' : ''"
                  class="fa fa-flag flag_icon" v-tooltip="'Set priority'"
                  @click="visibleDiv(subtask, 'priority-div')"></i>
                <!-- <i class="fa fa-calendar-plus calendar_plus_icon" v-tooltip="'Set Due Date'"  @click="calendar_plus_div = !calendar_plus_div"></i> -->
                <span @click="save_subtask(subtask)" class="badge bg-primary button_save">Save</span>
                <i class="fa fa-times times_icon" @click="remove_subtask(subtask, i)" v-tooltip="'Remove Subtask'"
                  aria-hidden="true"></i>
                <input type="text" v-model="subtask.task_name" class="form-control task_input"
                  placeholder="Enter Subtask" />
              </div>
              <tag-component class="tag-div" v-if="subtask.tag_div" :task="subtask" v-click-outside="hideTagSection">
              </tag-component>

              <assign-users class="user-div" v-if="subtask.user_div" :task="subtask" :users="users"
                v-click-outside="hide_assign_users" v-on:users-updated="subtask_users_updated($event, subtask)"/>

              <calendar-component class="calendar-div"
                :class="componentName === 'task-details' ? 'details-subtask-calendar' : ''" v-if="subtask.calendar_div"
                @endTime="getEndTime" :task="subtask" :times="times" v-click-outside="hideSubtaskSection">
              </calendar-component>
              <priority-component class="priority-div"
                :class="componentName === 'task-details' ? 'details-subtask-priority' : ''" v-if="subtask.priority_div"
                :item="subtask" v-click-outside="hidePrioritySection"></priority-component>
            </div>

            <div class="row p-1 add_task_from" v-if="showInput">
              <!-- <i class="fa fa-check"></i> -->
              <div class="right-inner-addon input-container">
                <i class="fa fa-tags tags_icon" v-tooltip="'Edit Tags'" @click="tagCard()"></i>
                <i class="fa fa-user user_icon" v-tooltip="'User'" @click="user_div = !user_div"></i>
                <i class="fa fa-calendar-check calendar_icon" v-tooltip="'Set Start & End Date'"
                  @click="calendar_div = !calendar_div"></i>
                <i :class="subtask.priority === 1 ? 'text-warning' : subtask.priority === 2 ? 'text-primary' : subtask.priority === 3 ? 'text-info' : subtask.priority === 4 ? 'text-light' : ''"
                  class="fa fa-flag flag_icon" v-tooltip="'Set priority'" @click="priority_div = !priority_div"></i>
                <!-- <i class="fa fa-calendar-plus calendar_plus_icon" v-tooltip="'Set Due Date'"  @click="calendar_plus_div = !calendar_plus_div"></i> -->
                <span @click="save_subtask(null)" class="badge bg-primary button_save">Save</span>
                <i class="fa fa-times times_icon" @click="subtaskClose()" v-tooltip="'Tast Close'"
                  aria-hidden="true"></i>
                  
                <input type="text" v-model="subtask.task_name" class="form-control task_input"
                  placeholder="Enter Subtask" />
              </div>
              <tag-component class="tag-div" v-if="tag_div" :task="subtask" v-click-outside="hideTagSection">
              </tag-component>

              <assign-users class="user-div" v-if="user_div" :task="subtask" :users="users"
                v-click-outside="hideUserSection" v-on:users-updated="subtask_users_updated($event, subtask)"/>

              <calendar-component class="calendar-div"
                :class="componentName === 'task-details' ? 'details-subtask-calendar' : ''" v-if="calendar_div"
                @endTime="getEndTime" :task="subtask" :times="times" v-click-outside="hideCalanderSection">
              </calendar-component>
              <priority-component class="priority-div"
                :class="componentName === 'task-details' ? 'details-subtask-priority' : ''" v-if="priority_div"
                :task="subtask" v-click-outside="hidePrioritySection"></priority-component>
            </div>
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
import CalendarComponent from './Calendar.vue'
import TagComponent from './Tag.vue'
import AssignUsers from './AssignUsers.vue'
import PriorityComponent from './Priority.vue'

export default {
  props:['task', 'times', 'users', 'componentName'],
  components:{
    Treeselect,
    CalendarComponent,
    TagComponent,
    AssignUsers,
    PriorityComponent
  },
  data(){
    return{
      flag: null,
      tag_div: false,
      edit_tags_div: false,
      user_div: false,
      visibleStartTask: true,
      visibleEndTask: true,
      calendar_div: false,
      priority_div: false,
      showInput: false,
      task_date_input: "start-date",
      task_date: null,
      edit_task_date: null,
      endTime: null,
      config: {
        inline: true,
        minDate: null     
      },
      flatpickr_config: {
        inline: true,
        minDate: null     
      },
      subtasks: [],
      subtask:{
        id: "",
        parent_task_id: null,
        task_name: "",
        priority: null,
        start_date: null,
        start_time: null,
        end_date: null,
        end_time: null,
        task_users: [],
        task_tags: [],
        selected: null
      },
      keyword: "",
      tag: ""
    }
  },
  methods:{
    fetch_subtasks: async function(){

      let ref=this;
      let jq=ref.jq();
      let url=ref.apiUrl('api/v1/client/ajax/task_related_subtasks');

      try{

        let res=await jq.get(url, {
          task_id: ref.task.id
        });

        ref.subtasks=res.data.subtasks;
                
      }catch(error){
        console.log(error);
      }

    },
    add_subtask: function(){

      this.subtasks.push({
        id:'',
        parent_task_id:'',
        task_name:'',
        start_time:'',
        end_time:'',
        priority:'',
        task_users:[],
        task_tags:[],
        tag_div: false,
        user_div: false,
        calendar_div: false,
        priority_div: false
      });

    },
    hideSubtaskSection(){
      this.subtasks.forEach(item => {
        item.tag_div = false
        item.user_div = false
        item.calendar_div = false
        item.priority_div = false
      })
    },
    remove_subtask: async function(row, index){

      let ref=this;
      
      if(row.id){
        
        let jq=ref.jq();
        let url=ref.apiUrl('api/v1/client/ajax/delete_subtask');

        ref.wait_me('.section-sub-tasks');

        let form_data={
          task_id: row.id
        }

        try{

          let res=await jq.post(url, form_data);
          ref.alert(res.msg);
          ref.remove_row(ref.subtasks, index);

        }catch(err){
          ref.alert(ref.err_msg(err), 'error');
        }finally{
          ref.wait_me('.section-sub-tasks', 'hide');
        }

      }else{
        ref.remove_row(ref.subtasks, index);
      }

    },
    save_subtask: async function(item){

        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/add_subtask');
        let jq=ref.jq();

        if(item){
          this.subtask = null
          this.subtask = item
        }

        this.subtask.parent_task_id = this.task.id

        ref.wait_me('.section-sub-tasks');

        try {
            let res=await jq.post(url, this.subtask);

            item.id=res.data.task_id;

            //this.$emit('listReload', true)
            ref.alert(res.msg);
        }catch (err){

          ref.alert(ref.err_msg(err), 'error');

        }finally{
          ref.wait_me('.section-sub-tasks', 'hide');
        }

    },
    resetDateTime(val){
      if (val === 'start') {
        this.subtask.start_date = null
        this.subtask.start_time = null
        this.visibleStartTask = true;
        this.config.minDate = null
      }else{
        this.subtask.end_date = null
        this.subtask.end_time = null
        this.visibleEndTask = true;
      }
    },
    editTaskDate(val, item){
      if (this.task_date_input === "start-date" || item.start_date === null && item.start_time === null && this.flatpickr_config.minDate === null) {
        this.flatpickr_config.minDate = val
        item.start_date = val
      }else if(this.task_date_input === "end-date" || item.start_date != null && item.start_time != null && this.flatpickr_config.minDate != null){
        item.end_date = val
      }
    },
    getTaskDate(val){
      if (this.task_date_input === "start-date" || this.subtask.start_date === null && this.subtask.start_time === null && this.config.minDate === null) {
        this.config.minDate = val
        this.subtask.start_date = val
      }else if(this.task_date_input === "end-date" || this.subtask.start_date != null && this.subtask.start_time != null && this.config.minDate != null){
        this.subtask.end_date = val
      }
    },
    visibleDateTimeInput(e, val){
      if(this.task_date_input === "start-date" || this.subtask.start_date != null && this.subtask.start_time != null && this.config.minDate != null){
        this.task_date_input = "end-date"
      }
    },
    visibleDiv(item, val){

          if (val === 'tag') {
            item.tag_div = !item.tag_div;
            item.user_div = false;
            item.calendar_div = false;
            item.priority_div = false;
          }else if(val === 'user-div'){
            this.users.forEach((ele) => {
              ele.checked = false;
            })
            if(item.task_users.length > 0){
              item.task_users.forEach((val) => {
                this.users.map((ele) => {
                  if (ele.id === val.user_id && ele.checked != 1) {
                    ele.checked = 1
                  }
                })
              })
            }
            item.tag_div = false;
            item.calendar_div = false;
            item.priority_div = false;
            item.user_div = !item.user_div;
          }else if(val === 'calander-div'){
            item.user_div = false;
            item.tag_div = false;
            item.priority_div = false;
            item.calendar_div = !item.calendar_div;
          }else if(val === 'priority-div'){
            item.calendar_div = false;
            item.user_div = false;
            item.tag_div = false;
            item.priority_div = !item.priority_div;
          }
    },
    tagCard(){
        this.subtask.task_tags = [];
        this.tag_div = !this.tag_div;
    },
    hidePrioritySection(){
        this.priority_div = false
    },
    addTag(e, item){
        if (e.code === 'Comma' || e.code === 'Enter') {
          if (item && item.id) {
            item.task_tags.push({tag:this.tag})
                this.tag = ""
            }else{
              this.subtask.task_tags.push({tag:this.tag})
              this.tag = ""
            }
        }
    },
    removeTag (index, item) {
        this.tag = ""
        this.subtask.task_tags.splice(index,1)
    },
    changeInput(val){
        this.task_date_input = val
    },
    hideUserSection () {
        this.keyword = ''
        this.user_div = false
    },
    hideCalanderSection(){
    this.calendar_div = false
    },
    hideTagSection(){
        this.tags_div = false
    },
    getFlag(val, item){
        if (item && item.id) {
          item.priority = val;
        }else{
          this.subtask.priority = val;
        }
    },
    select_task_user (e, user, item){
        if (item && item.id) {
          if (e.target.checked === true) {
              item.task_users.push({user_id : user.id})
          }else{
              item.task_users = item.task_users.filter(itm => {
                  return itm.user_id !== user.id;
              });
          }
        }else{
          if (e.target.checked === true) {
              this.subtask.task_users.push({user_id : user.id})
          }else{
              this.subtask.task_users = this.subtask.task_users.filter(item => {
                  return item.user_id !== user.id;
              });
          }
        }
        
    },
    getEndTime(time){
      this.endTime = time
    },
    subtask_users_updated: function(ev, subtask){

      subtask.task_users=ev.map(row=>{
        return {
          task_id: subtask.id,
          employee_id: row
        };
      });

    },
    click_outside_event: function(ev){
      console.log(ev);
    },
    hide_assign_users: function(){

      this.subtasks.forEach(row=>{
        row.user_div=false;
      });

    }
  },
  created: function(){
      this.setup_urls();
      this.fetch_subtasks();
  }
}
</script>

<style scoped>
.right-inner-addon {
  position: relative;
  /* margin-left: 10px; */
}

.input-container {
  /* width: 99%; */
}

.fa-check {
  margin-top: -5px;
  width: 4%;
  position: absolute;
  z-index: 1000;
  left: -7px;
  top: 18px;
}

.add_task_from {
  position: relative;
  /* background: #ddd; */
  /* margin-left: 0px; */
}

.right-inner-addon input {
  padding-right: 35px !important;
}

.right-inner-addon .tags_icon {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #ddd;
  top: 5px;
  font-size: 12px;
  margin-right: 14rem;
}

.right-inner-addon .user_icon {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #aeacb0;
  top: 5px;
  font-size: 12px;
  margin-right: 11.6rem;
}

.right-inner-addon .calendar_icon {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #aeacb0;
  top: 5px;
  font-size: 12px;
  margin-right: 9.2rem;
}

.right-inner-addon .flag_icon {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #aeacb0;
  top: 5px;
  font-size: 12px;
  margin-right: 6.7rem;
}

.right-inner-addon .calendar_plus_icon {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #aeacb0;
  top: 5px;
  font-size: 12px;
  margin-right: 7.3rem;
}

.right-inner-addon .button_save {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  /* box-shadow:  0 1px 10px #00000040; */
  padding: 0.5em 0.5em;
  margin-top: 7px;
  margin-right: 3.1rem;
}

.right-inner-addon .times_icon {
  position: absolute;
  right: 0px;
  cursor: pointer;
  display: inline-block;
  padding: 0.5em 0.5em;
  margin-top: 4px;
  margin-right: 1.3rem;
}

.user {
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.3em 0.3em;
  background: white;
  color: #aeacb0;
  margin-top: 0.39rem;
  margin-right: 14.6rem;
}

.task_input {
  width: 100%;
  padding: 1.1rem !important;
  margin: 0em !important;
  box-sizing: border-box;
}

.tags_div {
  width: 300px;
  min-height: 100px;
  padding: 1rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 39px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}

.tag-div {
  width: 47%;
  min-height: 45%;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 90%;
  right: 1%;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}

.tag-badge {
  color: red;
  font-weight: 500;
  padding: 0px 5px 3px 5px;
  background: #ddd;
  margin-right: 5px;
  border-radius: 2px;
}

.user-div {
  width: 300px;
  min-height: 150px;
  padding: 1rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 39px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}

.calendar-div {
  width: 42%;
  height: 271px;
  padding: .5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 39px;
  right: 13px;
  z-index: 1111;
  float: right;
  box-shadow: 0 1px 10px #00000040;
}

.details-subtask-calendar {
  width: 94% !important;
}

.priority-div {
  width: 10%;
  height: 157px;
  padding: .5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 39px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}

.details-subtask-priority {
  width: 25% !important;
  right: 3% !important;
}

.list-group {
  border-radius: unset;
}

.list-group-item {
  padding: 0.3rem 1rem;
}

.button_mt_4 {
  margin-top: 4px;
  margin-right: 10px;
}

.tags-item {
  border-left: none;
  border-right: none;
  cursor: pointer;
  border-top: none;
  padding: 2px 0px 2px 0px !important;
}

.flatpickr-input[readonly] {
  cursor: pointer;
  display: none !important;
}

.task-start-time {
  position: absolute;
  left: 92px;
  z-index: 1;
  width: 31%;
  top: 10px;
}

.task-end-time {
  position: absolute;
  right: -3px;
  z-index: 1;
  width: 31%;
  top: 10px;
}

.start-time-cancle-btn {
  font-size: 12px;
  font-weight: bold;
  color: #000;
  cursor: pointer;
  position: absolute;
  z-index: 4;
  right: 44px;
  top: 9px;
}

.end-time-cancle-btn {
  font-size: 12px;
  font-weight: bold;
  color: #000;
  cursor: pointer;
  position: absolute;
  z-index: 4;
  right: 39px;
  top: 9px;
}

.reset-date-time {
  color: #000;
  background: #ddd;
  border-radius: 5px;
  padding: 1px 3px 1px 3px;
  font-size: 10px;
}

.task-form-control {
  padding: 0 0 0 8px !important;
  font-size: 0.8rem !important;
  height: 30px !important;
  line-height: 3;
  position: relative;
}

.tags_search,
.user_search {
  border: unset;
}

.tags_search {
  padding: 0 0 0 0px !important;
  font-size: 0.8rem !important;
  height: 26px !important;
  line-height: 3;
  margin-top: 5px;
}

.user-add {
  position: absolute;
  right: 3px;
  top: 14px;
  font-size: 8px;
  background: #979797;
  border-radius: 20px;
  padding: 2px;
}

.user_remove_icon {
  cursor: pointer;
  border-radius: 6px;
  border: 2px solid white;
  padding: 0.01em 0.2em;
  background: red;
  color: white;
  font-size: 8px;
  left: 32px;
  top: 19px;
  position: absolute;
  display: none;
}

.user_row {
  position: relative;
  border-left: none;
  border-right: none;
  border-top: none;
  border-bottom: 1px solid #ddd !important;
}

.todo-font-size {
  font-size: 16px;
}
</style>