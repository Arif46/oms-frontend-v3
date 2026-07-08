<template>
  <section>
    <main-layout>
      <div class="row g-3">
          <div class="col-md-2 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600">Task<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-primary"><router-link to="/ladders/list">Projects</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark" v-if="ladder">{{ladder.ladder_name}}</span>
          </div>

           <div class="col-md-7" style="display:flex">
          <list-ladder-milestion
            v-if="ladderMilestone.length > 0"
            :items="ladderMilestone"
            @statusUpdate="statusUpdate"
          />
          <span v-if="ladder" class="btn btn-sm" style="margin-left:10px;" @click="mLadder()"> <i v-tooltip="'Milestone'" class="fa fa-plus"></i>&nbsp;
            Milestone</span>
        </div>
          
          <div class="col-md-3 mb-2 p-0" >
              <div class="card" style="background:#EFEFEF">
                  <div class="card-body">
                    <div class="d-flex justify-content-around">
                      <div class="ladder-width">
                        <b-form-select size="sm" v-model="ladder_view" :options="ladderViewList" @change="saveViewType"></b-form-select>
                      </div>
                    <div>
                      <router-link :to="{name: 'LadderList', params: { id: $route.params.id }}" class="btn btn-light btn-sm">
                        <i class="fa fa-angle-left"></i>
                        Back
                      </router-link>
                    </div>
                    <div @click="ladderBoardHidden = !ladderBoardHidden" >
                       <span class="btn btn-sm btn-primary">
                        <i class="fa fa-eye" v-if="ladderBoardHidden" v-tooltip="'Hide Notes & Documents'"></i>
                        <i class="fa fa-eye-slash"   v-tooltip="'Show Notes & Documents'" v-else></i>
                       </span>
                    </div>
                    </div>
                  </div>
              </div>
          </div>
      </div>
      <template v-if="ladderBoardHidden">
        <task-ladder></task-ladder>
      </template>
      <div class="wait-me" v-if="ladder_view === 2">
        <template v-if="can_create_task">
          <ListTaskBoard  @TaskList="reloadTasks"/>
        </template>
          <div class="row add_task_from">
            <div class="tags_div"  v-if="tags_div" v-click-outside="hideTagSection">
              <span class="badge bg-label-primary" style="margin:4px 4px 0px 0px;padding-right:5px" v-for="(item,index) in task.task_tags" :key="index">{{item.tag}}<i class="fa fa-times tag-remove" style="padding: 1px" @click="removeTag(index, null)"  v-tooltip="'Close'"></i></span>
              <input type="text" class="form-control tags_search" placeholder="Search Or Create New" v-model="tag"  @keyup.enter="addTag($event, null)" @keypress="addTag($event, null)"/>
            </div>
            <div class="user_div" v-if="user_div" v-click-outside="hideUserSection">
              <input type="text" class="form-control user_search" v-model="keyword" placeholder="Search..." />
              <ul class="list-group">
                  <li class="list-group-item user_row" v-for="(user,index) in userFilteredList" :key="index">
                    <span>
                        <div>
                            <span style="padding: 0px 0px 0 8px;">
                              <input
                                @click="select_task_user($event, user, null)"
                                style="font-size: 12px; margin-top: 6px;"
                                class="form-check-input"
                                :id="'user-checkbox'+index"
                                type="checkbox"
                              >
                            </span>
                            <span v-if="user.avatar"><img width="25" :src="user.avatar" class="rounded" :alt="getInitials(user.name)">{{user.name}}</span>
                            <span v-else class="badge bg-primary profile_name">{{ getInitials(user.name) }}</span><i class="fa fa-times user_remove_icon"  v-tooltip="'Close'"></i>
                            <span>{{user.name}}</span>
                            <span class="badge bg-primary float-end profile">Profile</span>
                        </div>

                    </span>
                  </li>
              </ul>
            </div>
            <calendar v-if="calendar_div" @endTime="getEndTime" :task="task" :times="times" v-click-outside="hideCalanderSection"/>
            <div class="priority_div"  v-if="priority_div" v-click-outside="hidePrioritySection">
              <ul class="list-group">
                <li @click="getFlag(1)" class="list-group-item tags-item"><i class="fa fa-flag text-warning flag_icon button_mt_4" aria-hidden="true"></i> Urgent </li>
                <li @click="getFlag(2)" class="list-group-item tags-item"><i class="fa fa-flag text-primary flag_icon button_mt_4" aria-hidden="true"></i> High </li>
                <li @click="getFlag(3)" class="list-group-item tags-item"><i class="fa fa-flag text-info flag_icon button_mt_4" aria-hidden="true"></i> Normal </li>
                <li @click="getFlag(4)" class="list-group-item tags-item"><i class="fa fa-flag text-light flag_icon button_mt_4" aria-hidden="true"></i> Low </li>
                <li @click="getFlag(0)" class="list-group-item tags-item"><i class="fa fa-times  text-danger flag_icon button_mt_4" aria-hidden="true"></i> Clear</li>
              </ul>
            </div>
          </div>
          <div class="row">
            <div class="col-sm-12">
              <div class="card">
                <div class="row p-1">
                  <div class="col-md-6 pl-4 pt-1">
                    <template v-for="(item, item_index) in ladderUserList">
                      <img v-if="cn(item, 'user.avatar.exists')" class="task-avater" :src="item.user.avatar.url" v-tooltip="cn(item, 'user.name', 'User photo')" :key="'image'+item_index"/>

                      <div v-else-if="cn(item, 'user.avatar', null)" class="task-users-initials"  v-tooltip="cn(item, 'user.name', 'N/A')" :key="item_index">
                          {{ cn(item, 'user.avatar.ni', 'N/A') }}
                      </div>                                    

                    </template>

                    <span v-tooltip="'Assign Project User'" @click="addLadderUser()" class="profile_name hand">
                        <i class="fa fa-plus user-add"></i>
                        <i class="fa fa-user" style="font-size: 13px;color: #aeacb0;"></i>
                    </span>
                  </div>
                  <div class="col-md-6 text-right">
                    <!-- <div class="icon-hover has-tooltip"><i class="fa fa-cloud-download text-secondary"></i></div> -->
                    <a :href="download_url" download v-tooltip="'Download to excel'" class="me-1">
                        <i class="fa fa-cloud-download text-secondary font-size-22 icon-hover" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>
                  <div class="table-responsive text-nowrap wait-me">
                      <table class="table table-sm">
                          <thead>
                              <tr class="bg-color">
                                  <th class="px-2 text-center">SL</th>
                                  <th width="35%">Task</th>
                                  <th>Assignee</th>
                                  <!-- <th>DUE Date</th> -->
                                  <th class="text-center">Weight</th>
                                  <th>Priority</th>
                                  <th>Deadline</th>
                                  <th class="text-center">Task Status</th>
                                  <!-- <th style="width:50px;"></th> -->
                              </tr>
                          </thead>
                          <tbody class="table-border-bottom-0">
                            <tr v-if="list === null">
                              <td class="text-center text-warning" colspan="7">Loading data...</td>
                            </tr>
                            <tr v-else-if="list && !list.length">
                              <td class="text-center text-danger" colspan="7">Found no data</td>
                            </tr>
                            <tr class="table_row" v-for="(item, index) in list" :key="index" style="position: relative;">
                                <td class="text-center align-middle d-font-size m-0 px-2">
                                  {{ index+1 }}
                                </td>
                                <td width="35%" class="lh-1 align-middle">
                                  <span class="d-font-size d-link-hover hand" v-on:click="showModal(item, index)">
                                    {{ item.task_name }}
                                  </span>
                                  <div>
                                    <small v-on:click="edit_calendar_div(item)">
                                      <i class="fa fa-clock-o" v-tooltip="'Due Date'"></i>
                                      {{ formatDate(item) }}
                                    </small>
                                    </div>
                                </td>
                                <td class="align-middle" style="display:flex;">

                                  <div v-for="(tu, tu_index) in item.task_users" :key="tu_index">

                                    <img v-if="cn(tu, 'user.avatar.exists')" class="task-avater" :src="tu.user.avatar.url" v-tooltip="cn(tu, 'user.name', 'N/A')"/>        

                                    <div v-else-if="cn(tu, 'user.avatar', null)" class="task-users-initials"  v-tooltip="cn(tu, 'user.name', 'N/A')" :key="tu_index">
                                      {{ cn(tu, 'user.avatar.ni', 'N/A') }}
                                    </div>                                    

                                  </div>

                                  <span style="cursor:pointer;" v-tooltip="'Assign User'" @click="edit_assigned_user(item)" class="profile_name">
                                    <i class="fa fa-plus user-add"></i>
                                    <i class="fa fa-user" style="font-size: 13px;color: #aeacb0;"></i>
                                  </span>

                                </td>
                                <!-- <td>
                                  <span style="cursor: pointer" @click="edit_calendar_div(item)">{{formatDate(item)}}</span>
                                </td> -->

                                <td class="text-center">
                                  <span v-if="item.weight">
                                    {{ item.weight }}
                                  </span>
                                  <span v-else>-</span>
                                </td>

                                <td>
                                  <i @click="getEditPriority(item)" :class="item.priority === 1 ? 'text-warning' : item.priority === 2 ? 'text-primary' : item.priority === 3 ? 'text-info' : item.priority === 4 ? 'text-light' : ''" class="fa fa-flag"  aria-hidden="true"></i>
                                </td>

                                <!-- <td class="align-middle text-center">
                                  <span v-if="item.progress_status" class="badge hand" :class="progress_status_colors[item.progress_status]" v-html="item.progress_status" v-on:click="change_task_status(item)"></span>
                                  <span v-else class="badge bg-warning hand" v-on:click="change_task_status(item)">Pending</span>
                                </td> -->

                                <!-- <td class="d-font-size text-secondary align-middle">
                                  {{formatDateR(item.end_time)}}
                                </td> -->

                                <td class="align-middle" style="font-size:14px">
                                  <span v-if="item.end_time" v-on:click="edit_calendar_div(item)">
                                    {{ formatDateR(item.end_time) }}
                                  </span>
                                  <span v-else class="text-danger">
                                    ⚠ End time not set
                                  </span>
                                </td>

                                <td class="align-middle text-center">
                                  <span v-if="item.task_ladder_stage">
                                    <span v-if="progress_status_colors[item.task_ladder_stage.stage]" class="badge hand" :class="progress_status_colors[item.task_ladder_stage.stage]" v-html="item.task_ladder_stage.stage" v-on:click="change_task_status(item)"></span>
                                      <span v-else class="badge hand" :class="progress_status_colors['Ongoing']" v-html="item.task_ladder_stage.stage" v-on:click="change_task_status(item)"></span>
                                  </span>
                                  <span v-else class="badge bg-warning hand" v-on:click="change_task_status(item)">Pending</span>
                                </td>




                              

                                <!-- <td>
                                  <i class="fa fa-ellipsis-h float-end table_action" aria-hidden="true"></i>
                                </td> -->

                                <tag-component class="tag-div" v-if="item.tag_div" :task="task" @addTask="add_task" v-click-outside="hideSection"/>
                                <priority-component class="priority-div" v-if="item.priority_div" @getName="getName" :componentName="'TaskList'" :task="task" :item="item" v-click-outside="hideSection"/>

                                <user-component
                                  class="user-div"
                                  v-if="item.user_div"
                                  @getName="getName"
                                  :componentName="'TaskList'"
                                  :task="task"
                                  :users="users"
                                  v-click-outside="hideSection"
                                />

                                <calendar-component class="calendar-div" v-if="item.calendar_div && task_item" :componentName="'TaskList'" @getName="getName" @endTime="getEndTime" :task="task_item" :times="times" v-click-outside="hideSection"/>
                                <div class="sub-task" v-if="item.subtask">
                                  <sub-task :item="task_item" :users="users" :times="times" @subtaskClose="subtaskClose" @listReload="get_task_list"/>
                                </div>
                                <!-- <div class="task-comments" v-if="item.comments" v-click-outside="hideSection">
                                    <div class="card form-group">
                                      <textarea v-model="comments" @input="getComments(item)" class="form-control" cols="10" rows="3" placeholder="Enter Your Comments"></textarea>
                                    </div>
                                </div> -->
                            </tr>
                          </tbody>
                      </table>
                  </div>
                    <div class="col-sm-12 mb-3 mt-3">
                      <div class="row">
                        <div class="col-md-6 col-12 oms-mc">
                          <div class="dataTables_info table-number-of-row">{{ pagination_str(listPagi) }}</div>
                        </div>
                        <div class="col-md-6 col-12 oms-mc oms-mt-2 oms-md-2">
                          <b-pagination v-if="listPagi" size="sm oms-pagination" v-model="listPagi.current_page" pills
                          :per-page="listPagi.per_page" :total-rows="listPagi.total" @input="get_task_list">
                          </b-pagination>
                        </div>
                      </div>
                    </div>
              </div>

             
            </div>
          </div>

      </div>
      
      <task-details v-if="taskDetailsModal" 
        @modalClose="modalClose" 
        v-on:get_task_list="get_task_list" 
        :task="task_item" :users="users" 
        :times="times" :itemIndex="itemIndex" 
        :listLength="list.length" 
        @TaskList="reloadTasks" 
        :taskId="selectedTaskId"
        @taskUpdated="handleTaskUpdated"/>

      <task-board v-if="ladder_view === 1" @TaskList="reloadTasks" @showModal="showModal" ref="taskBoard" :ladder="ladder" v-show="ladder"/>
       <update-status-milestion
        v-if="statusModal"
        :item="statusItem"
        @modalClose="modalClose"
        @updateStatusNow="updateStatusNow"
      />
                    
      <b-modal ref="ladderUsersListModal" size="md" centered scrollable>
          <template #modal-title>
              <div class="row">
                <div class="col">
                  <span class="text-dark-blue" v-html="'Project Users'"></span>
                </div>
              </div>
          </template>

          <div class="wait_me_leadlist">
            <div v-if="ladderUserListShow" class="form-row mt-2">
              <div class="col-sm-12 text-right">
                <span v-tooltip="'Assign Project User'" @click="addNewLadderUser()" class="profile_name hand">
                    <i class="fa fa-plus user-add"></i>
                    <i class="fa fa-user" style="font-size: 13px;color: #aeacb0;"></i>
                </span>
              </div>
            </div>
            <div v-if="!ladderUserListShow" class="row mt-2 wait_me_ladder_users">
              <div class="col">
                <div class="row">
                  <div class="col">
                    <div class="form-group">
                        <label class="form-label" for="lead_id">Project User <span class="text-danger">*</span></label>
                        <treeselect v-model="ladderUserForm.user_id" :options="all_user_sorted_data" placeholder="Select access type"
                        id="lead_id" />
                    </div>
                  </div>
                  <div class="col">
                    <div class="form-group">
                        <label class="form-label" for="lead_id">Access Type <span class="text-danger">*</span></label>
                        <treeselect v-model="ladderUserForm.access_type_id" :options="ladderStatusList" placeholder="Select access type"
                        id="lead_id" />
                    </div>
                  </div>
                </div>
                    <div class="table-responsive">
                    <table class="table table-sm no-head-bg">
                    <thead>
                    <tr>
                        <th class="text-center">View</th>
                        <th class="text-center">Edit</th>
                        <th class="text-center">Create Task</th>
                        <th class="text-center">Update Stage</th>
                        <th class="text-center">View Logs</th>
                        <th class="text-center">Sensitive Data</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_view"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_edit"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_create_task"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_update_stage"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_view_logs"></td>
                        <td class="text-center"><input type="checkbox" v-model="ladderUserForm.can_view_sensitive"></td>
                    </tr>
                    </tbody>
                    </table>
                </div>
                <div class="row">
                  <div class="col">
                    <b-button class="btn btn-danger btn-sm mr-2" @click="ladderUserListShow = true">Cancel</b-button>
                    <b-button class="btn btn-secondary btn-sm" @click="saveLadderUser()">Save</b-button>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="ladderUserListShow" class="row mt-2 wait_me_ladder_users">
              <div class="col">
                <div class="table-responsive text-nowrap load">
                  <table class="table">
                    <thead>
                      <tr>
                        <th class="text-center text-white">SL#</th>
                        <th width="70%" class="text-left text-white">User Name</th>
                        <th width="70%" class="text-left text-white">Access Type</th>
                        <th class="text-right text-white" style="padding-right: 10px;">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="ladderUserList && !ladderUserList.length">
                        <td class="text-center text-danger" colspan="4">Found no data</td>
                      </tr>
                      <template v-else >
                        <tr v-for="(item, index) in ladderUserList" :key="index">
                          <td class="text-center">{{index+1}}</td>
                          <td class="text-left">
                            <img v-if="cn(item, 'user.avatar.exists')" class="task-avater mr-1" :src="item.user.avatar.url" v-tooltip="cn(item, 'user.name', 'User photo')" :key="'image'+index"/>
                            <span class="text-body text-truncate fw-semibold" v-html="cn(item, 'user.name')"></span>
                          </td>
                          <td class="text-left">
                            <span v-if="item.access_type" class="text-body text-truncate fw-semibold" v-html="item.access_type.name"></span>
                          </td>
                          <td class="text-right">
                            <button v-tooltip="'Delete User'" class="btn btn-sm btn-icon icon-hover text-danger" @click="deleteLadderUser(item)"><i class="bx bx-trash"></i></button>
                          </td>
                        </tr>
                      </template>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <template #modal-footer>
            <div class="w-100">
              <b-button
                variant="danger"
                size="sm"
                class="float-right"
                @click="$refs.ladderUsersListModal.hide()"
              >
                Close
              </b-button>
            </div>
          </template>
      </b-modal>

       <add-ladder-milestion
        v-if="mModal"
        :items="mItem"
        @modalClose="modalClose"
        @addMilestone="addMilestone"
      />

    </main-layout>
  </section>
</template>
<script>
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from 'moment';
import TaskDetails from './TaskDetails.vue'
import SubTask from './SubTask.vue'
import CalendarComponent from '../Task/Calendar.vue'
import TagComponent from '../Task/Tag.vue'
import UserComponent from '../Task/User.vue'
import PriorityComponent from '../Task/Priority.vue'
import TaskBoard from '../Ladder/TaskBoard.vue';
import ListTaskBoard from '../Ladder/ListTaskBoard.vue';
import ListLadderMilestion from "../Ladder/ListLadderMilestion.vue";
import UpdateStatusMilestion from "../Ladder/UpdateStatusMilestion.vue";
import AddLadderMilestion from "../Ladder/AddLadderMilestion.vue";
import Hashids from 'hashids';
import Swal from 'sweetalert2';
import TaskLadder from '../Ladder/TaskLadder.vue';

export default {
  name: 'TaskList',
  data(){
    return{
      can_create_task: true,
      flag: null,
      itemIndex: null,
      ladderMilestone: [],
      tags_div: false,
      edit_tags_div: false,
      user_div: false,
      calendar_div: false,
      priority_div: false,
      actionName: null,
      edit_priority_div: false,
      visibleStartTask: true,
      visibleEndTask: true,
      calendar_plus_div: false,
      start_time_label: null,
      end_time_label: null,
      edit_task_name: false,
      taskDetailsModal: false,
      task_date_input: "start-date",
      task_item : null, 
      endTime : null, 
      ladderViewList:[{value:1, text: 'Card View'},{value:2, text:'List View'}],
      ladder_view: 2,
      ladderBoardHidden:false,
      ladder_id: null,
      list: null,
      listPagi: null,
        mModal: false,
        mItem: null,
      times: [],
      users: [],
      all_users:[],
      sortedUser: [],
      keyword: '',
      yourValue: '',
      tag: "",
      task_date: null,
      // comments: "",
      comment_id: null,
      ladder: {},
      // milestone
      statusModal:false,
      statusItem:null,
      task:{
          id: "",
          task_name: "",
          priority: null,
          start_date: null,
          start_time: null,
          end_date: null,
          end_time: null,
          task_users: [],
          task_tags: [],
          selected: null,
          // comments: null,
          comment_id: null
      },
      config: {
          inline: true,
          minDate: null     
      },
      download_url: '#',
      progress_status_colors:{
        Completed: 'bg-success',
        Pending: 'bg-warning',
        Ongoing: 'bg-info'
      },
      ladderUserList: [],
      ladderUserListShow: true,
      ladderUserForm: {
          task_ladder_id: null,
          user_id: null,
          access_type_id: null,
          can_view: true,
          can_edit: true,
          can_create_task: true,
          can_update_stage: false,
          can_view_logs: false,
          can_view_sensitive: false
      },
      ladderUserSearch: {
          name: ''
      },
      selectedTaskId: null, 
    }
  },
  components:{
    MainLayout,
    Treeselect,
    TaskDetails,
    SubTask,
    TagComponent,
    CalendarComponent,
    PriorityComponent,
    UserComponent,
    TaskBoard,
    ListTaskBoard,
    TaskLadder,
    TaskLadder,
    ListLadderMilestion,
    UpdateStatusMilestion,
    AddLadderMilestion
  },
  computed: {
      userFilteredList() {
          if(this.keyword){
              return this.users.filter((user) => {
                  return this.keyword.toLowerCase().split(' ').every(v => user.name.toLowerCase().includes(v));
              });
          } else {
              return this.users
          }
      },
      all_user_sorted_data: function() {
          const all_users = this.all_users;
      
          if (all_users && all_users.length) {
              const formatted_users = all_users.map(item => {
                  return {
                      id: item.id,
                      label: item.name,
                  };
              });
              
              formatted_users.sort((a, b) => a.label.localeCompare(b.label));
              
              return formatted_users;
          } else {
              return [];
          }
      },
      ladderStatusList: function () {
          const ladderStatuses = this.getStatuseByGroupCode('ladder_access_types')
          if (ladderStatuses && ladderStatuses.length) {
              return ladderStatuses.map(item => {
                  return {
                      id: item.id,
                      label: item.name,
                  }
              })
          } else {
              return []
          }
      }
  },
  methods: {
    openModal(data) {
      this.selectedTaskId = data.id
    },
    handleTaskUpdated(data) {
      this.$refs.taskBoard.updateLocalTask(data)
    },
    saveViewType: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/save-ladder-view-type");
      let jq = ref.jq();

      ref.wait_me(".wait-me");
      try {

          const payload = {
            task_ladder_id: ref.ladder_id,
            view_type: ref.ladder_view
          };

        let res = await jq.post(url, payload);
        ref.alert(res.msg);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    mLadder() {
      this.mModal = true;
      this.mItem =  this.ladder;
      
    },
     statusUpdate(item){
        this.statusItem = item;
        this.statusModal = true;
    },
     addMilestone: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/add_task_ladder_milestone");
      let jq = ref.jq();

      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, item);
        this.getLadderMilestoneData();
        ref.alert(res.msg);
        // location.reload();
        ref.mModal = false;
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
     updateStatusNow: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/change-task-ladder-milestone-status");
      let jq = ref.jq();
     
      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, item);
        this.getLadderMilestoneData();
        this.statusModal = false;
        ref.alert(res.msg);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
       formatDateR(dateString) {
        let date = new Date(dateString)
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleString('default', { month: 'long' });
      const year = date.getFullYear();
      return `${day} ${month} ${year}`;
    },
    getName(name){
        this.actionName = name
    },
    getEndTime(time){
      this.endTime = time
    },
    dataAssign(item){
      this.task = item
    },
    subTask(item){
      this.task_item = item
      item.subtask = true;
    },
    subtaskClose(item){
      item.subtask = false;
    },
    showModal(item, index){
      if (item.name === 'details') {
        const obj = this.list.find(task=> task.id === item.id);
        let taskIndex = this.list.indexOf(obj)
        this.task_item = obj
        this.itemIndex = taskIndex+1
      }else{
        this.task_item = item
        this.itemIndex = index + 1
      }
      this.taskDetailsModal = true
    },
    modalClose(){
      this.taskDetailsModal = false;
        this.statusModal = false;
        this.mModal = false;
    },
    changeInput(val){
      this.task_date_input = val
    },
    getTaskDate(val){
      if (this.task_date_input === "start-date" || this.task.start_date === null && this.task.start_time === null && this.config.minDate === null) {
        this.config.minDate = val
        this.task.start_date = val
      }else if(this.task_date_input === "end-date" || this.task.start_date != null && this.task.start_time != null && this.config.minDate != null){
        this.task.end_date = val
      }
    },
    resetDateTime(val){
      if (val === 'start') {
        this.task.start_date = null
        this.task.start_time = null
        this.start_time_label = null
        this.visibleStartTask = true;
        this.config.minDate = null
      }else{
        this.task.end_date = null
        this.task.end_time = null
        this.end_time_label = null
        this.visibleEndTask = true;
      }
    },
    visibleDateTimeInput(e, val){
      if(this.task_date_input === "start-date" || this.task.start_date != null && this.task.start_time != null && this.config.minDate != null){
        this.task_date_input = "end-date"
      }
    },
    formatDate(item) {
      if (item.end_date === undefined) {
        return moment(item.end_time).format("MMMM Do, h:mm A")
      }else if(item && item.end_date !== undefined){
        const dateTime = item.end_date+' '+item.end_time
        return moment(dateTime).format("MMMM Do, h:mm A")
      }
    },
    getEditPriority(item){
      this.task.id = item.id;
      this.task.task_name = item.task_name;
      item.priority_div = true;
    },
    getFlag(val, item){
      if (item && item.id) {
        item.priority = val;
      }else{
        this.task.priority = val;
      }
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
    hideSection(){
      this.list.forEach(item => {
        item.tag_input = false
        item.tag_div = false
        item.user_div = false
        item.calendar_div = false
        item.priority_div = false
        item.comments = ""
      })
    
      if (this.actionName === 'calendar') {
        this.editTaskDateTime({
            id: this.task_item.id,
            start_date: this.task_item.start_date,
            start_time: this.task_item.start_time,
            end_date: this.task_item.end_date,
            end_time: this.task_item.end_time
        })
      }else if(this.actionName === 'task-employee'){
        this.editTaskEmployee({
            id: this.task.id,
            employees: this.task.task_users
        })
      }else if(this.actionName === 'task-priority'){
        this.editTaskPriority({
            id: this.task.id,
            priority: this.task.priority
        })
      }
    },
    editTag(item){
      this.task.task_tags = [];
      this.task.id = item.id;
      this.task.task_name = item.task_name;
      this.task.task_tags = item.task_tags;
      item.tag_div = true;
    },
    hidePrioritySection(){
      this.priority_div = false
    },
    hideEditPrioritySection(){
      this.edit_priority_div = false
    },
    select_task_user (e, user, item){
      if (item && item.id) {
        if (e.target.checked === true) {
          item.task_users.push({user_id: user.id})
          // this.task = item
        }else{
          item.task_users = item.task_users.filter(itm => {
            return itm.user_id !== user.id;
          });
        }
        this.task.task_users = item.task_users;
      }else{
        if (e.target.checked === true) {
          this.task.task_users.push({user_id: user.id})
        }else{
          this.task.task_users = this.task.task_users.filter(itm => {
            return itm.user_id !== user.id;
          });
        }
        
      }
    },
    edit_calendar_div(item){
      this.task_item = this.clone_object(item)
      item.calendar_div = true;
    },
    edit_assigned_user(item){
      this.task.id = item.id;
      this.task.task_name = item.task_name;
      this.task.task_users = item.task_users;
      item.user_div = true;
    },
    addTag(e, item){
        if (e.code === 'Comma' || e.code === 'Enter') {
          if (this.tag != "") {
            if (item && item.id) {
              item.task_tags.push({tag:this.tag})
              this.tag = "";
              this.task = item
            }else{
              this.task.task_tags.push({tag:this.tag})
              this.tag = "";
            }
          }
        }
    },
    removeTag (index, item) {
      if (item && item.id) {
        item.task_tags.splice(index,1)
        this.task = item
      }else{
        this.task.task_tags.splice(index,1)
      }
    },
    editTaskName(item){
      if (item && item.id) {
        this.task = item
      }
    },
    async reloadTasks() {
      await this.get_task_list();
    },
    get_task_init_data: async function(){
      
      let ref=this;
      let url=ref.apiUrl('api/v1/client/ajax/task_init_data');
      let jq=ref.jq();
      ref.ladder_id = ref.hash_id(this.$route.params.id, false)[0];

      let form_data={
        ladder_id: ref.ladder_id
      }

      try {
          let res=await jq.get(url, form_data);
          this.users = res.data.users;

          res.data.times.map((item) => {
            if(parseInt(item.id) >= 9 && parseInt(item.id) < 22){
              this.times.push({
                id: item.id,
                label: item.label
              })
            }
          });

          this.times.splice(this.times.length - 3, 3);

          if (res.data.ladder_view) { 
            this.ladder_view = res.data.ladder_view.view_type;
          } else {
            this.ladder_view = 2; // Default to List View
          }

      }catch(error){
        console.log(error);
      }

    },
    get_task_list: async function(page=1){
      let ref=this;
      let qstr = {
          id: this.hash_id(this.$route.params.id, false)[0],
          page:page
      };
      let url=ref.apiUrl('api/v1/client/ajax/task_list');
      let jq=ref.jq();
      ref.wait_me(".wait-me");
      try {
          let res=await jq.get(url, qstr);
          this.list = res.data.tasks
          this.listPagi = res.data.pagination

          this.ladder = res.data.ladder
          res.data.tasks.map((item) => {
            if (item.subtasks.length > 0 && item.subtasks[0].subtask === undefined) {
              item.subtasks = []
            }
            res.data.subtasks.map((ele) => {
              if (ele.parent_task_id === item.id) {
                item.subtasks.push(ele)
              }
            })
            if (this.task_item) {
              if (item.id === this.task_item.id) {
                this.task_item = item
              }
            }
          })
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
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
    add_task: async function(item){
      let ref=this;
      let url=ref.apiUrl('api/v1/client/ajax/add-task');
      let jq=ref.jq();
      // if (this.endTime) {
      //   this.task.end_time = this.endTime
      // }
      if(item){
        this.task.tag_name = item
      }
      ref.wait_me(".wait-me");
      try {
          let res=await jq.post(url, this.task);
          this.get_task_list();
            // ref.alert(res.msg)
      } catch (error) {
        // ref.alert(ref.err_msg(error), "error");
      }finally{
        ref.wait_me(".wait-me", "hide");
      }
    },
    visibleTaskName(item){
      item.tag_input = true
    },
    tagCard(){
      this.task.task_tags = [];
      this.tags_div = !this.tags_div;
    },
    editTaskDateTime: async function(obj){
        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/update-task-date-time');
        let jq=ref.jq();
        try {
            let res = await jq.post(url, obj);
            this.actionName = null
            this.get_task_list();
            ref.alert(res.msg);
        } catch (error) {
        }
    },
    editTaskEmployee: async function(obj){
        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/update-task-employee');
        let jq=ref.jq();
        try {
            let res = await jq.post(url, obj);
            this.actionName = null
            this.get_task_list();
            ref.alert(res.msg);
        } catch (error) {
        }
    },
    editTaskPriority: async function(obj){
        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/update-task-priority');
        let jq=ref.jq();
        try {
          let res = await jq.post(url, obj);
          this.actionName = null
          this.get_task_list();
          ref.alert(res.msg);
        } catch (error) {
        }
    },


   convertData(arrayOfObjects) {
    const result = {};
    arrayOfObjects.forEach(obj => {
        result[obj.id] = obj.stage;
    });
    return result;
},
    change_task_status: function(task){
    

      let ref=this;
      this.active_task=task;
      let progress_status=task.progress_status?task.progress_status:'Pending';
      let dataPart = this.ladder.ladder_stages;
      const convertedData = this.convertData(dataPart);

      Swal.fire({
        title: 'Update task status',
        input: 'radio',
        inputValue: progress_status,
        inputOptions: convertedData,
        showCancelButton: true,
        confirmButtonText: 'Change Status',
        customClass: {
          confirmButton: 'btn btn-sm btn-label-secondary',
          cancelButton: 'btn btn-sm btn-secondary'
        }
      }).then((result) => {

        if (result.isConfirmed){
          ref.confirm_change_task_status(task, result.value);
        }
      });

    },
    confirm_change_task_status: async function(task, new_status){

      let ref=this;
      let jq=this.jq();
      let url=ref.apiUrl('api/v1/client/ajax/change_task_progress_status');

      let form_data={
        task_id: task.id,
        task_stage_id: new_status
      }

      try {
        let res=await jq.post(url, form_data);
        ref.alert(res.msg);
        task.progress_status=new_status;
      }catch(error){
        ref.alert(ref.err_msg(error), 'error');
      }

    },
    ladderUserSearchData() {
        this.getLadderUsersData()
    },
    clearLadderSearch() {
        this.ladderUserSearch = {
            name: ''
        }
        this.getLadderUsersData()
    },
    getLadderUsersData: async function(){
        let ref=this;
        let jq=ref.jq();
        ref.ladder_id = ref.hash_id(this.$route.params.id, false)[0];
        let form_data={
          ladder_id: ref.ladder_id
        }

        try {
          ref.wait_me(".wait_me_ladder_users");
          // let res=await jq.get(ref.apiUrl('api/v1/client/ajax/get_ladder_users_list'), this.ladderUserSearch);
          let res=await jq.get(ref.apiUrl('api/v1/client/ajax/get_ladder_users_list'), form_data);

          this.ladderUserList = res.data.list
          this.all_users = res.data.users

          res.data.list.map((user) => {
              if (user.user_id === ref.auth_user.id) {
                if (user.can_create_task === 1) {
                  this.can_create_task = true
                } else {
                  this.can_create_task = false
                }
              }
          })

        } catch (error) {
            ref.alert(ref.err_msg(error), 'error')
        } finally{
            ref.wait_me(".wait_me_ladder_users", "hide");
        }
    },
    addLadderUser() {
        this.$refs.ladderUsersListModal.show()
    },
    addNewLadderUser() {
        this.ladderUserListShow = false
    },
    deleteLadderUser:async function (item) {
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
            },
            buttonsStyling: false
        })

        swalWithBootstrapButtons.fire({
            title: 'Are you sure to delete?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes',
            cancelButtonText: 'No',
            reverseButtons: true,
            customClass: {
                confirmButton: 'btn btn-success ml-3',
                cancelButton: 'btn btn-danger'
            },
        }).then((result) => {
            if (result.isConfirmed) {
                this.deleteLadderUserConfirmed(item)
            }
        })
    },
    deleteLadderUserConfirmed: async function (item) {
        let ref = this;
        let jq = ref.jq();

        try {
            ref.wait_me(".wait_me_ladder_users");
            let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_ladder_user'), { id: item.id });
            Swal.fire({
                // position: 'top-end',
                icon: 'success',
                title: res.msg,
                showConfirmButton: false,
                timer: 1500
            })
            this.getLadderUsersData();
            this.get_task_init_data();
        } catch (err) {
            ref.alert(ref.err_msg(err), "error");
        } finally{
            ref.wait_me(".wait_me_ladder_users", "hide");
        }
    },
    resetLadderUserForm () {
      this.ladderUserForm = {
          task_ladder_id: null,
          user_id: null,
          access_type_id: null,
      }
    },
    saveLadderUser: async function () {
        let ref = this;
        let jq = ref.jq();

        try {
          this.ladderUserForm.task_ladder_id = this.hash_id(this.$route.params.id, false)[0]
            ref.wait_me(".wait_me_ladder_users");
            let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_ladder_user'), this.ladderUserForm);
            Swal.fire({
                // position: 'top-end',
                icon: 'success',
                title: res.msg,
                showConfirmButton: false,
                timer: 1500
            })
            this.getLadderUsersData();
            this.resetLadderUserForm();
            this.get_task_init_data();
            this.ladderUserListShow = true
        } catch (err) {
            ref.alert(ref.err_msg(err), "error");
        } finally{
            ref.wait_me(".wait_me_ladder_users", "hide");
        }
    },


    getLadderMilestoneData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/ladder-milestone-data");
       let qstr = {
          id: this.hash_id(this.$route.params.id, false)[0]
      };
      let jq = ref.jq();
      try {
        let res = await jq.get(url, qstr);

        this.ladderMilestone = res.data.data;
      } catch (error) {}
    },
  },
  created: function(){
      this.setup_urls();
  },
  mounted: function(){
      this.get_task_init_data();
      if (this.$route.params.id != undefined) {
        this.get_task_list();
      }
      this.getLadderUsersData();
      this.getLadderMilestoneData();
  }
}
</script>
<style scoped>


.task-users-initials{
    height: 28px;
    width: 28px;
    border: 1px solid rgb(123, 30, 194);
    color: rgb(123, 30, 194);
    text-align: center;
    border-radius: 50%;
    font-weight: 600;
    display: inline;
    font-size: 9px;
    padding: 5px 4px;
    margin-right: -5px;
    background-color: #ffffff;
  }
  

.right-inner-addon {
    position: relative;
}
.add_task_from {
    position: relative;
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
		padding: .7em !important;
		margin: 0em !important;
		box-sizing: border-box;
}

.tags_div{
  width:300px;
  min-height:100px;
  padding:1rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 50px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow:  0 1px 10px #00000040;
}

.edit_tags_div{
  width: 23%;
  min-height: 100px;
  padding: 5px 5px 5px 5px;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 35px;
  z-index: 1000;
  box-shadow:  0 1px 10px #00000040;
  left: 7%;
}
.tag-badge{
  color: red;
  font-weight: 500;
  padding: 0px 5px 3px 5px;
  background: #ddd;
  margin-right: 5px;
  border-radius: 2px;
}
/* .badge{
  font-size: 8px !important;
} */
.user_div{
  width:300px;
  min-height: 150px;
  padding:1rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 50px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow:  0 1px 10px #00000040;
}
.edit-user-div{
  width:25%;
  min-height: 150px;
  padding:.5rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 35px;
  left: 25%;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow:  0 1px 10px #00000040;
}
.priority_div{
  width: 10%;
  height: 157px;
  padding:.5rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 35px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow:  0 1px 10px #00000040;
}

.edit_priority_div{
  width: 10%;
  min-height: 157px;
  padding:.5rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 35px;
  right: 32%;
  z-index: 1000;
  float: right;
  overflow-x: auto;
  box-shadow:  0 1px 10px #00000040;
}

/* .calendar_div{
  width:37%;
  height:271px;
  padding:.5rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 35px;
  right: 13px;
  z-index: 1111;
  float: right;
  box-shadow:  0 1px 10px #00000040;
} */
.edit-calendar-div{
  width: 37%;
  height: 272px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 35px;
  right: 27%;
  z-index: 1111;
  float: right;
  box-shadow:  0 1px 10px #00000040;
}
.calendar_plus_div{
  width:500px;
  height:350px;
  padding:1rem;
  background-color:white;
  border-radius:5px;
  position:absolute;
  top: 50px;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow:  0 1px 10px #00000040;
}
.list-group {
    border-radius: unset;
}
.list-group-item {
    padding: 0.3rem 1rem;
}
.button_mt_4{
  margin-top: 4px;
  margin-right: 10px;
}
.table_action{
  margin-top: 4px;
  display:none;
}
.table_row:hover .table_action{
    margin-top: 4px;
    display:block;
}
.profile_name{
    position: relative;
    width: 25px;
    height: 25px;
    border-radius: 50px;
    padding: 7px 3px;
    margin-right:5px;
    border: 0.6px dashed #aeacb0;
    padding: 0 5px 0 5px;
    background: white;
    color: #ddd;
}
.user-add{
  position: absolute;
  right: 3px;
  top: 13px;
  font-size: 6px;
  background: #979797;
  border-radius: 20px;
  padding: 2px;
}
.tags_search,.user_search{
  border:unset;
}
.tags_search {
    padding: 0 0 0 0px !important;
    font-size: 0.8rem !important;
    height: 26px !important;
    line-height: 3;
}

.tags-item{
  border-left:none;
  border-right:none;
  cursor: pointer;
  border-top: none;
  padding: 2px 0px 2px 0px !important;
}
.bg-color{
  background-color:#F3F4F4;
}
.table-badge{
    text-transform: uppercase;
    line-height: 0.4;
    padding: 0.4em 0.5em;
    border-radius: 2px 13px 13px 2px!important;
}
.table td {
    padding: 0.25rem 0.5rem;
}
.table th {
    padding: 0.25rem 0.5rem;
}
.table_row:hover .table_tags_icon{
    display:block;
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    box-shadow:  0 1px 10px #00000040;
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
}
.table_row:hover .table_project_icon{
    display:block;
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    box-shadow:  0 1px 10px #00000040;
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
}
.table_row:hover .table_edit_icon{
    display:block;
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    box-shadow:  0 1px 10px #00000040;
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
}
.table_row:hover .table_description_icon{
    display:block;
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    box-shadow:  0 1px 10px #00000040;
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
}
.table_tags_icon{
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    /* box-shadow:  0 1px 10px #00000040; */
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
    /* display:none; */

}
.table_project_icon{
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    /* box-shadow:  0 1px 10px #00000040; */
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
    /* display:none; */

}
.table_edit_icon{
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    /* box-shadow:  0 1px 10px #00000040; */
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
    /* display:none; */

}
.table_description_icon{
    cursor: pointer;
    display: inline-block;
    border-radius: 6px;
    /* box-shadow:  0 1px 10px #00000040; */
    border: 0.6px dashed #aeacb0;
    padding: 0.2em 0.3em;
    background: white;
    color: #aeacb0;
    font-size:10px;
    margin-left:5px;
    /* display:none; */

}
.table_square_icon{
    cursor: pointer;
    color: #D3D3D3;
    font-size:10px;
}
.table_hand_point_left_icon{
    margin-left:5px;
    cursor: pointer;
    color: #FDD641;
    font-size:12px;
}
.user_row{
  position:relative;
  border-left: none;
  border-right: none;
  border-top: none;
  border-bottom: 1px solid #ddd !important;
}
.user_remove_icon{
    cursor: pointer;
    border-radius: 6px;
    border: 2px solid white;
    padding: 0.01em 0.2em;
    background: red;
    color: white;
    font-size:8px;
    left: 32px;
    top: 19px;
    position:absolute;
    display:none;
}
.user_row:hover .user_remove_icon{
    display:block;
}
.tag-remove{
    cursor: pointer;
    background: #000;
    color: white;
    font-size: 8px;
    display: inline-block;
    border-radius: 6px;
    border: 2px solid white;
    padding: 2px 3px 2px 3px !important;
}
.profile{
    padding: 0.3em 0.3em;
    margin-top: 5.5px;
    font-size: 9px;
}
.task-form-control {
  padding: 0 0 0 8px !important;
  font-size: 0.8rem !important;
  height: 30px !important;
  line-height: 3;
  position: relative;
}
.flatpickr-input[readonly] {
    cursor: pointer;
    display: none !important;
}
/* .task-start-time{
    position: absolute;
    left: 92px;
    z-index: 1;
    width: 31%;
    top: 10px;
}
.task-end-time{
    position: absolute;
    right: -3px;
    z-index: 1;
    width: 31%;
    top: 10px;
} */
.form-control:focus, .form-select:focus {
    border-color: none !important;
}
/* .start-time-cancle-btn{
  font-size: 12px;
  font-weight: bold;
  color: #000;
  cursor: pointer;
  position: absolute;
  z-index: 4;
  right: 44px;
  top: 5px;
} */
/* .end-time-cancle-btn{
  font-size: 12px;
  font-weight: bold;
  color: #000;
  cursor: pointer;
  position: absolute;
  z-index: 4;
  right: 42px;
  top: 5px;
} */
.reset-date-time{
  color: #000;
  background: #ddd;
  border-radius: 5px;
  padding: 1px 3px 1px 3px;
  font-size: 10px;
}
.flatpickr-calendar {
  -webkit-box-shadow: none !important;
}
.table-responsive{
  min-height: 400px !important;
}
.sub-task{
  position: absolute;
  left: 0;
  width: 100%;
  z-index: 1000;
  top: 21px;
}
.task-comments{
  position: absolute;
  z-index: 1000;
  right: 0%;
  width: 40%;
  top: 20px;
}

.calendar-div{
    width: 38%;
    height: 277px;
    padding:.5rem;
    background-color:white;
    border-radius:5px;
    position:absolute;
    top: 100%;
    right: 36%;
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
    right: 41%;
    top: 94%;
    z-index: 1111;
    overflow-x: auto;
    box-shadow: 0 1px 10px #00000040;
}
.tag-div{
    width: 25%;
    min-height: 45%;
    padding: 0.5rem;
    background-color: white;
    border-radius: 5px;
    position: absolute;
    top: 100%;
    left: 17%;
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
    top: 100%;
    right: 53%;
    z-index: 1111;
    overflow-x: auto;
    box-shadow: 0 1px 10px #00000040;
}
.ladder-width{
  width: 46% !important;
  /*margin-left: 29%;*/
}
/* .vue-treeselect__x-container{
  display: none !important;
} */
    .no-head-bg thead th {
        background-color: transparent !important;
    }
 
</style>
