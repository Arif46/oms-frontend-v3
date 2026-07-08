<template>
  <section class="own-tasks-section">
    <main-layout>
      <!-- Modern Breadcrumb -->
      <div class="modern-breadcrumb mb-2">
        <span class="breadcrumb-text">Task</span>
        <i class='bx bx-chevron-right'></i>
        <span class="breadcrumb-text active">Own Tasks</span>
      </div>

      <!-- Task Form Component - Same as original -->
      <task-form class="mt-2" v-on:task-added="get_task_list()"></task-form>

      <!-- Modern Filter Card -->
      <div class="filter-card mt-3" v-if="filter_or_new_task == 'filter'">
        <div class="filter-card-body">
          <div class="filter-grid">
            <div class="filter-field">
              <label class="filter-label">
                <i class="bx bx-user"></i> Assignee
              </label>
              <div class="search-wrapper">
                <input 
                  type="text" 
                  class="modern-input" 
                  v-model="filter_query.filter_name" 
                  placeholder="Type name here..."
                />
                <ul class="search-dropdown" v-if="search_user_data.length">
                  <li 
                    v-for="(item, index) in search_user_data" 
                    :key="index" 
                    @click="set_search_value(item.name)"
                  >
                    <i class="bx bx-user-circle"></i>
                    <span v-html="item.name"></span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="filter-field">
              <label class="filter-label">
                <i class="bx bx-check-circle"></i> Status
              </label>
              <treeselect 
                v-model="filter_query.task_status" 
                :options="task_status" 
                placeholder="Select status" 
                class="modern-treeselect"
                :append-to-body="true"
              />
            </div>

            <div class="filter-field">
              <label class="filter-label">
                <i class="bx bx-list-ul"></i> Ladder
              </label>
              <treeselect 
                v-model="filter_query.task_ladder" 
                :options="sort_alphabetical_task_ladders" 
                placeholder="Select ladder" 
                class="modern-treeselect"
                :append-to-body="true"
              />
            </div>

            <div class="filter-field">
              <label class="filter-label">
                <i class="bx bx-flag"></i> Priority
              </label>
              <treeselect 
                v-model="filter_query.priority" 
                :options="priority" 
                placeholder="Select priority" 
                class="modern-treeselect"
                :append-to-body="true"
              />
            </div>

            <div class="filter-field">
              <label class="filter-label">
                <i class="bx bx-calendar"></i> Date
              </label>
              <flat-pickr 
                class="modern-input" 
                id="flat-picker-custom" 
                v-model="filter_query.date" 
                placeholder="Select Date"
              />
            </div>

            <div class="filter-actions">
              <button class="btn-modern btn-primary" @click="apply_filter()">
                <i class="bx bx-search"></i> Search
              </button>
              <button class="btn-modern btn-secondary" @click="reset_filter()">
                <i class="bx bx-reset"></i> Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Action Buttons - Same functionality -->
      <div class="action-buttons">
        <button @click="get_task_list_all()" class="action-btn action-all">
          <i class="bx bx-list-ul"></i> All
        </button>
        <button @click="get_tast_list_in_process()" class="action-btn action-warning">
          <i class="bx bx-loader-circle"></i> In-Process
        </button>
        <button @click="get_tast_list_deadline_miss()" class="action-btn action-danger">
          <i class="bx bx-error-circle"></i> Deadline Missed
        </button>
        <button @click="get_tast_list_deadline_approaching()" class="action-btn action-info">
          <i class="bx bx-time"></i> Deadline Approaching
        </button>
        <button @click="get_tast_list_completed()" class="action-btn action-success">
          <i class="bx bx-check-circle"></i> Completed
        </button>
      </div>

      <!-- Tasks Table Card -->
      <div class="tasks-card">
        <div class="table-responsive wait-me">
          <table class="modern-table">
            <thead>
              <tr class="table-header">
                <th class="text-center">SL</th>
                <th>Task</th>
                <th class="text-center" style="min-width: 200px;">Assignee</th>
                <th class="text-center">Weight</th>
                <th>Priority</th>
                <th>Deadline</th>
                <th class="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="list && !list.length" class="empty-row">
                <td colspan="7">
                  <div class="empty-state">
                    <i class="bx bx-task-x"></i>
                    <p>Found no data</p>
                  </div>
                </td>
              </tr>
              <tr v-else class="task-row" v-for="(item, index) in list" :key="index">
                <td class="text-center sl-number">
                  {{ page_sl(tasks, index) }}
                </td>

                <td class="task-details">
                  <span class="task-name hand" @click="showModal(item, index)">
                    {{item.task_name}}
                  </span>
                  <div class="task-meta">
                    <small @click="edit_calendar_div(item)" class="meta-link">
                      <i class="bx bx-calendar-alt"></i>
                      {{ formatDate(item) }}
                    </small>
                    <small v-if="cn(item, 'task_ladder.ladder_name', null)" class="meta-link">
                      <i class="bx bx-list-ul"></i>
                      {{ item.task_ladder.ladder_name }}
                    </small>
                  </div>
                </td>

                <td class="assignee-cell text-center">
                  <div class="avatar-stack">
                    <template v-for="(tu, tu_index) in item.task_users">
                      <img 
                        v-if="cn(tu, 'user.avatar.exists')" 
                        class="avatar-img" 
                        :src="tu.user.avatar.url" 
                        :title="cn(tu, 'user.name', 'N/A')"
                      />
                      <div 
                        v-else-if="cn(tu, 'user.avatar', null)" 
                        class="avatar-initials" 
                        :title="cn(tu, 'user.name', 'N/A')" 
                        :key="tu_index"
                      >
                        {{ cn(tu, 'user.avatar.ni', 'N/A') }}
                      </div>
                    </template>
                    <span 
                      v-tooltip="'Assign User'" 
                      @click="edit_assigned_user(item)" 
                      class="assign-btn"
                    >
                      <i class="bx bx-plus"></i>
                      <i class="bx bx-user"></i>
                    </span>
                  </div>
                </td>

                <td class="text-center weight-value">
                  <span v-if="item.weight" class="weight-badge">
                    {{ item.weight }}
                  </span>
                  <span v-else class="no-data">-</span>
                </td>

                <td class="priority-cell">
                  <!-- <i 
                    @click="getEditPriority(item)" 
                    :class="getPriorityIconClass(item.priority)"
                    class="bx priority-flag"
                  ></i> -->
                  <i @click="getEditPriority(item)" :class="item.priority === 1 ? 'text-warning' : item.priority === 2 ? 'text-primary' : item.priority === 3 ? 'text-info' : item.priority === 4 ? 'text-light' : ''" class="fa fa-flag"  aria-hidden="true"></i>
                </td>

                <td class="deadline-cell">
                  <span v-if="item.end_time" @click="edit_calendar_div(item)" class="deadline-text">
                    <i class="bx bx-time"></i>
                    {{ formatDateR(item.end_time) }}
                  </span>
                  <span v-else class="deadline-warning" @click="edit_calendar_div(item)">
                    <i class="bx bx-time-five"></i> No end time set
                  </span>
                </td>

                <td class="status-cell text-center">
                  <span v-if="item.task_ladder_stage">
                    <span 
                      v-if="progress_status_colors[item.task_ladder_stage.stage]" 
                      class="status-badge hand" 
                      :class="progress_status_colors[item.task_ladder_stage.stage]" 
                      v-html="item.task_ladder_stage.stage" 
                      @click="change_task_status(item)"
                    ></span>
                    <span 
                      v-else 
                      class="status-badge hand" 
                      :class="progress_status_colors['Ongoing']" 
                      v-html="item.task_ladder_stage.stage" 
                      @click="change_task_status(item)"
                    ></span>
                  </span>
                  <span v-else class="status-badge status-pending hand" @click="change_task_status(item)">
                    Pending
                  </span>
                </td>

                <!-- Dropdown Components - Same positioning as original -->
                <tag-component 
                  class="tag-dropdown" 
                  v-if="item.tag_div" 
                  :task="task" 
                  @addTask="add_task" 
                  v-click-outside="hideSection"
                />
                <priority-component 
                  class="priority-dropdown" 
                  v-if="item.priority_div" 
                  @getName="getName" 
                  :componentName="'TaskList'" 
                  :task="task" 
                  :item="item" 
                  v-click-outside="hideSection"
                />
                <user-component
                  class="user-dropdown"
                  v-if="item.user_div"
                  @getName="getName"
                  :componentName="'TaskList'"
                  :task="task"
                  :users="users"
                  v-click-outside="hideSection"
                  v-on:task-user-updated="task_user_updated()"
                />
                <calendar-component 
                  class="calendar-dropdown" 
                  v-if="item.calendar_div && task_item" 
                  :componentName="'TaskList'" 
                  @getName="getName" 
                  @endTime="getEndTime" 
                  :task="task_item" 
                  :times="times" 
                  v-click-outside="hideSection"
                />
                <div class="subtask-wrapper" v-if="item.subtask">
                  <sub-task 
                    :item="task_item" 
                    :users="users" 
                    :times="times" 
                    @subtaskClose="subtaskClose" 
                    @listReload="get_task_list"
                  />
                </div>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="pagination-wrapper">
          <div class="pagination-info">
            {{ pagination_str(tasks) }}
          </div>
          <b-pagination 
            v-if="tasks" 
            size="sm" 
            v-model="tasks.current_page"
            :per-page="tasks.per_page" 
            :total-rows="tasks.total" 
            @input="get_task_list"
            class="modern-pagination"
          />
        </div>
      </div>

      <!-- Task Details Modal -->
      <task-details 
        v-if="taskDetailsModal" 
        @modalClose="modalClose" 
        v-on:get_task_list="get_task_list" 
        :task="task_item" 
        :users="users" 
        :times="times" 
        :itemIndex="itemIndex" 
        :listLength="list.length"  
        @TaskList="reloadTasks"
      />
      
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from 'moment';
import TaskDetails from './TaskDetails.vue';
import SubTask from './SubTask.vue';
import CalendarComponent from '../Task/Calendar.vue';
import TagComponent from '../Task/Tag.vue';
import UserComponent from '../Task/User.vue';
import PriorityComponent from '../Task/Priority.vue';
import TaskBoard from '../Ladder/TaskBoard.vue';
import { BPagination } from "bootstrap-vue";
import TaskForm from "./TaskForm.vue";
import Swal from 'sweetalert2';

export default {
  name: 'TaskList',
  components: {
    MainLayout,
    Treeselect,
    TaskDetails,
    SubTask,
    TagComponent,
    CalendarComponent,
    PriorityComponent,
    UserComponent,
    TaskBoard,
    BPagination,
    TaskForm,
  },
  data() {
    return {
      flag: null,
      itemIndex: null,
      edit_tags_div: false,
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
      task_item: null,
      endTime: null,
      ladderViewList: [{ value: 1, text: 'Card View' }, { value: 2, text: 'List View' }],
      ladder_view: 2,
      list: null,
      times: [],
      users: [],
      sortedUser: [],
      keyword: '',
      yourValue: '',
      tag: "",
      task_date: null,
      comment_id: null,
      ladder: null,
      task: {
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
        comment_id: null
      },
      config: {
        inline: true,
        minDate: null
      },
      tasks: null,
      progress_status_colors: {
        Completed: 'status-completed',
        Pending: 'status-pending-badge',
        Ongoing: 'status-ongoing'
      },
      filter_or_new_task: 'filter',
      filter_query: {
        filter_name: '',
        task_status: null,
        date: '',
        task_ladder: null,
        priority: null,
        tab_search_type: null,
      },
      active_task: null,
      flag: {
        task_user_updated: false
      },
      task_status: [{
        id: 'Pending',
        label: 'Pending'
      }, {
        id: 'Ongoing',
        label: 'Ongoing',
      }, {
        id: 'Completed',
        label: 'Completed',
      }],
      priority: [{
        id: 1,
        label: 'Urgent'
      }, {
        id: 2,
        label: 'High',
      }, {
        id: 3,
        label: 'Normal',
      }, {
        id: 4,
        label: 'Low',
      }, {
        id: 0,
        label: 'Clear',
      }],
      search_user_data: [],
      task_ladders: [],
    }
  },
  computed: {
    sort_alphabetical_task_ladders() {
      return this.task_ladders.sort((a, b) => {
        return a.label.localeCompare(b.label);
      })
    }
  },
  methods: {
    getPriorityIconClass(priority) {
      if (priority === 1) return 'priority-urgent';
      if (priority === 2) return 'priority-high';
      if (priority === 3) return 'priority-normal';
      if (priority === 4) return 'priority-low';
      return 'priority-default';
    },
    getName(name) {
      this.actionName = name
    },
    getEndTime(time) {
      this.endTime = time
    },
    dataAssign(item) {
      this.task = item
    },
    subTask(item) {
      this.task_item = item
      item.subtask = true;
    },
    subtaskClose(item) {
      item.subtask = false;
    },
    showModal(item, index) {
      if (item.name === 'details') {
        const obj = this.list.find(task => task.id === item.id);
        let taskIndex = this.list.indexOf(obj)
        this.task_item = obj
        this.itemIndex = taskIndex + 1
      } else {
        this.task_item = item
        this.itemIndex = index + 1
      }
      this.taskDetailsModal = true
    },
    modalClose() {
      this.taskDetailsModal = false;
    },
    changeInput(val) {
      this.task_date_input = val
    },
    getTaskDate(val) {
      if (this.task_date_input === "start-date" || this.task.start_date === null && this.task.start_time === null && this.config.minDate === null) {
        this.config.minDate = val
        this.task.start_date = val
      } else if (this.task_date_input === "end-date" || this.task.start_date != null && this.task.start_time != null && this.config.minDate != null) {
        this.task.end_date = val
      }
    },
    resetDateTime(val) {
      if (val === 'start') {
        this.task.start_date = null
        this.task.start_time = null
        this.start_time_label = null
        this.visibleStartTask = true;
        this.config.minDate = null
      } else {
        this.task.end_date = null
        this.task.end_time = null
        this.end_time_label = null
        this.visibleEndTask = true;
      }
    },
    visibleDateTimeInput(e, val) {
      if (this.task_date_input === "start-date" || this.task.start_date != null && this.task.start_time != null && this.config.minDate != null) {
        this.task_date_input = "end-date"
      }
    },
    formatDate(item) {
      if (item.end_time === undefined || item.end_time === null || item.end_time === '') {
        return 'No end time set';
      } else if (item && item.end_time !== undefined) {
        return moment(item.end_time).format("MMMM Do, h:mm A");
      }
    },
    getEditPriority(item) {
      this.task.id = item.id;
      this.task.task_name = item.task_name;
      item.priority_div = true;
    },
    getFlag(val, item) {
      if (item && item.id) {
        item.priority = val;
      } else {
        this.task.priority = val;
      }
    },
    hideUserSection() {
      this.keyword = ''
      this.user_div = false
    },
    hideCalanderSection() {
      this.calendar_div = false
    },
    hideTagSection() {
      this.tags_div = false
    },
    hideSection() {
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
      } else if (this.actionName === 'task-employee') {
        this.editTaskEmployee({
          id: this.task.id,
          employees: this.task.task_users
        })
      } else if (this.actionName === 'task-priority') {
        this.editTaskPriority({
          id: this.task.id,
          priority: this.task.priority
        })
      } else if (this.actionName == 'task-users' && this.flag.task_user_updated) {
        this.get_task_list();
        this.flag.task_user_updated = false;
      }
    },
    editTag(item) {
      this.task.task_tags = [];
      this.task.id = item.id;
      this.task.task_name = item.task_name;
      this.task.task_tags = item.task_tags;
      item.tag_div = true;
    },
    hidePrioritySection() {
      this.priority_div = false
    },
    hideEditPrioritySection() {
      this.edit_priority_div = false
    },
    select_task_user(e, user, item) {
      if (item && item.id) {
        if (e.target.checked === true) {
          item.task_users.push({ user_id: user.id })
        } else {
          item.task_users = item.task_users.filter(itm => {
            return itm.user_id !== user.id;
          });
        }
        this.task.task_users = item.task_users;
      } else {
        if (e.target.checked === true) {
          this.task.task_users.push({ user_id: user.id })
        } else {
          this.task.task_users = this.task.task_users.filter(itm => {
            return itm.user_id !== user.id;
          });
        }
      }
    },
    edit_calendar_div(item) {
      this.task_item = this.clone_object(item)
      item.calendar_div = true;
    },
    edit_assigned_user(item) {
      this.task.id = item.id;
      this.task.task_name = item.task_name;
      this.task.task_users = item.task_users;
      item.user_div = true;
    },
    addTag(e, item) {
      if (e.code === 'Comma' || e.code === 'Enter') {
        if (this.tag != "") {
          if (item && item.id) {
            item.task_tags.push({ tag: this.tag })
            this.tag = "";
            this.task = item
          } else {
            this.task.task_tags.push({ tag: this.tag })
            this.tag = "";
          }
        }
      }
    },
    removeTag(index, item) {
      if (item && item.id) {
        item.task_tags.splice(index, 1)
        this.task = item
      } else {
        this.task.task_tags.splice(index, 1)
      }
    },
    editTaskName(item) {
      if (item && item.id) {
        this.task = item
      }
    },
    async reloadTasks() {
      await this.get_task_list();
    },
    get_task_init_data: async function() {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/task_init_data');
      let jq = ref.jq();

      ref.wait_me(".wait-me");
      try {
        let res = await jq.get(url);
        this.users = res.data.users

        res.data.times.map((item) => {
          if (parseInt(item.id) >= 9 && parseInt(item.id) < 22) {
            this.times.push({
              id: item.id,
              label: item.label
            })
          }
        })
        this.times.splice(this.times.length - 3, 3);
      } catch (error) {
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    get_task_list_all() {
      this.filter_query.tab_search_type = null;
      this.clear_filter_data();
      this.get_task_list();
    },
    get_tast_list_in_process() {
      this.filter_query.tab_search_type = 'in-process';
      this.clear_filter_data();
      this.get_task_list();
    },
    get_tast_list_deadline_miss() {
      this.filter_query.tab_search_type = 'deadline-missed';
      this.clear_filter_data();
      this.get_task_list();
    },
    get_tast_list_deadline_approaching() {
      this.filter_query.tab_search_type = 'deadline-approaching';
      this.clear_filter_data();
      this.get_task_list();
    },
    get_tast_list_completed() {
      this.filter_query.tab_search_type = 'Completed';
      this.clear_filter_data();
      this.get_task_list();
    },
    get_task_list: async function(page = 1) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/get_own_tasks');
      let jq = ref.jq();

      ref.wait_me('.own-tasks');

      let qstr = Object.assign({
        page: page
      }, this.filter_query);

      try {
        let res = await jq.get(url, qstr);

        ref.tasks = res.data.tasks;
        ref.list = res.data.tasks.data;

        res.data.tasks.data.map((item) => {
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
        });

      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');

      } finally {
        ref.wait_me('.own-tasks', 'hide');
      }

    },
    add_task: async function(item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/add-task');
      let jq = ref.jq();
      if (item) {
        this.task.tag_name = item
      }
      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, this.task);
        this.get_task_list();
      } catch (error) {
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    visibleTaskName(item) {
      item.tag_input = true
    },
    tagCard() {
      this.task.task_tags = [];
      this.tags_div = !this.tags_div;
    },
    editTaskDateTime: async function(obj) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/update-task-date-time');
      let jq = ref.jq();
      try {
        let res = await jq.post(url, obj);
        this.actionName = null
        this.get_task_list();
        ref.alert(res.msg);
      } catch (error) {
      }
    },
    editTaskEmployee: async function(obj) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/update-task-employee');
      let jq = ref.jq();
      try {
        let res = await jq.post(url, obj);
        this.actionName = null
        this.get_task_list();
        ref.alert(res.msg);
      } catch (error) {
      }
    },
    editTaskPriority: async function(obj) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/update-task-priority');
      let jq = ref.jq();
      try {
        let res = await jq.post(url, obj);
        this.actionName = null
        this.get_task_list();
        ref.alert(res.msg);
      } catch (error) {
      }
    },
    apply_filter: function() {
      this.get_task_list();
    },
    clear_filter_data() {
      this.filter_query.filter_name = '';
      this.filter_query.task_status = null;
      this.filter_query.task_ladder = null;
      this.filter_query.priority = null;
      this.filter_query.date = '';
    },
    reset_filter: async function() {
      this.filter_query.filter_name = '';
      this.filter_query.task_status = null;
      this.filter_query.task_ladder = null;
      this.filter_query.priority = null;
      this.filter_query.date = '';
      await this.get_task_list();
    },
    formatDateR(dateString) {
      let date = new Date(dateString)
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleString('default', { month: 'long' });
      const year = date.getFullYear();
      return `${day} ${month} ${year}`;
    },
    convertData(arrayOfObjects) {
      const result = {};
      arrayOfObjects.forEach(obj => {
        result[obj.id] = obj.stage;
      });
      return result;
    },
    change_task_status: function(task) {
      let ref = this;
      this.active_task = task;
      let progress_status = task.progress_status ? task.progress_status : 'Pending';
      let dataPart = task.task_ladder.ladder_stages;
      const convertedData = this.convertData(dataPart);

      Swal.fire({
        title: 'Update task status',
        input: 'radio',
        inputValue: progress_status,
        inputOptions: convertedData,
        showCancelButton: true,
        confirmButtonText: 'Change Status',
        customClass: {
          confirmButton: 'btn-modern btn-primary',
          cancelButton: 'btn-modern btn-secondary'
        }
      }).then((result) => {
        if (result.isConfirmed) {
          ref.confirm_change_task_status(task, result.value);
        }
      });
    },
    confirm_change_task_status: async function(task, new_status) {
      let ref = this;
      let jq = this.jq();
      let url = ref.apiUrl('api/v1/client/ajax/change_task_progress_status');
      let form_data = {
        task_id: task.id,
        task_stage_id: new_status
      }
      try {
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        task.progress_status = new_status;
        ref.get_task_list();
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    task_user_updated: function() {
      this.flag.task_user_updated = true;
    },
    search_user: async function() {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/search_user');
      let jq = ref.jq();
      let qstr = {
        name: this.filter_query.filter_name
      };
      try {
        let res = await jq.get(url, qstr);
        ref.search_user_data = res.data.user;
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    set_search_value: function(name) {
      this.filter_query.filter_name = name;
      this.search_user_data = [];
    },
    remove_search_data: function() {
      let ref = this;
      setTimeout(function() {
        ref.search_user_data = [];
      }, 500);
    },
    get_task_ladder: async function() {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/get_task_ladder');
      let jq = ref.jq();
      try {
        let res = await jq.get(url);
        ref.task_ladders = res.data.list;
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    downloadExcelReport: function() {
      var ref = this;
      var jq = this.jq();
      let download_url = ref.apiUrl('download/task_list_report');
      var auth_id = ref.auth_user.id;
      const params = ref.filter_query;
      params.auth_id = auth_id;
      var params_query = jq.param(params);
      download_url += '?' + params_query;
      window.location.href = download_url;
    }
  },
  created: function() {
    this.setup_urls();
  },
  mounted: function() {
    this.get_task_init_data();
    this.get_task_list();
    this.get_task_ladder();
  }
}
</script>

<style scoped>
/* Modern Design System */
.own-tasks-section {
  --primary: #6366f1;
  --primary-dark: #4f46e5;
  --primary-light: #eef2ff;
  --success: #10b981;
  --warning: #f59e0b;
  --danger: #ef4444;
  --info: #3b82f6;
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --transition: all 0.2s ease;
}

/* Modern Breadcrumb */
.modern-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.breadcrumb-text {
  color: var(--gray-600);
}

.breadcrumb-text.active {
  color: var(--primary);
  font-weight: 600;
}

.bx-chevron-right {
  font-size: 1rem;
  color: var(--gray-400);
}

/* Filter Card */
.filter-card {
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-200);
  overflow: hidden;
}

.filter-card-body {
  padding: 1.5rem;
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  align-items: end;
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-label {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--gray-500);
}

.filter-label i {
  font-size: 0.875rem;
}

.modern-input {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  transition: var(--transition);
  background: white;
}

.modern-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.search-wrapper {
  position: relative;
}

.search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  max-height: 200px;
  overflow-y: auto;
  z-index: 1000;
  margin-top: 0.25rem;
  list-style: none;
  padding: 0;
}

.search-dropdown li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 0.875rem;
  cursor: pointer;
  transition: var(--transition);
}

.search-dropdown li:hover {
  background: var(--primary-light);
}

.search-dropdown i {
  color: var(--gray-400);
  font-size: 1rem;
}

.filter-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
}

.btn-modern {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
  border: none;
}

.btn-primary {
  background: var(--primary);
  color: white;
}

.btn-primary:hover {
  background: var(--primary-dark);
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--gray-100);
  color: var(--gray-700);
}

.btn-secondary:hover {
  background: var(--gray-200);
}

/* Action Buttons */
.action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  padding-left: 0;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: var(--transition);
}

.action-all {
  background: var(--success);
  color: white;
}

.action-warning {
  background: var(--warning);
  color: white;
}

.action-danger {
  background: var(--danger);
  color: white;
}

.action-info {
  background: var(--info);
  color: white;
}

.action-success {
  background: var(--success);
  color: white;
}

.action-btn:hover {
  transform: translateY(-1px);
  filter: brightness(105%);
}

/* Tasks Card */
.tasks-card {
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-200);
  overflow: hidden;
}

.modern-table {
  width: 100%;
  border-collapse: collapse;
}

.table-header th {
  padding: 1rem;
  background: var(--gray-50);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--gray-500);
  border-bottom: 1px solid var(--gray-200);
}

.modern-table tbody td {
  padding: 1rem;
  border-bottom: 1px solid var(--gray-100);
  vertical-align: middle;
}

.task-row {
  transition: var(--transition);
  position: relative;
}

.task-row:hover {
  background: var(--gray-50);
}

.sl-number {
  font-weight: 500;
  color: var(--gray-400);
}

.task-details {
  max-width: 300px;
}

.task-name {
  font-weight: 600;
  color: var(--gray-800);
  cursor: pointer;
  transition: var(--transition);
  display: inline-block;
  margin-bottom: 0.5rem;
}

.task-name:hover {
  color: var(--primary);
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.meta-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.75rem;
  color: var(--gray-500);
  cursor: pointer;
  transition: var(--transition);
}

.meta-link:hover {
  color: var(--primary);
}

.meta-link i {
  font-size: 0.75rem;
}

/* Assignee Section */
.assignee-cell {
  min-width: 200px;
}

.avatar-stack {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.avatar-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
  box-shadow: var(--shadow-sm);
}

.avatar-initials {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-light);
  color: var(--primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  border: 2px solid white;
  box-shadow: var(--shadow-sm);
}

.assign-btn {
  position: relative;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: white;
  border: 1px dashed var(--gray-300);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
}

.assign-btn i {
  font-size: 0.875rem;
  color: var(--gray-400);
}

.assign-btn:hover {
  background: var(--primary-light);
  border-color: var(--primary);
}

.assign-btn:hover i {
  color: var(--primary);
}

/* Weight Badge */
.weight-value .weight-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  padding: 0.25rem 0.5rem;
  background: var(--gray-100);
  border-radius: 2rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--gray-600);
}

.no-data {
  color: var(--gray-400);
}

/* Priority Icons */
.priority-flag {
  font-size: 1.25rem;
  cursor: pointer;
  transition: var(--transition);
}

.priority-flag:hover {
  transform: scale(1.1);
}

.priority-urgent {
  color: var(--danger);
}

.priority-high {
  color: var(--warning);
}

.priority-normal {
  color: var(--info);
}

.priority-low {
  color: var(--gray-400);
}

.priority-default {
  color: var(--gray-300);
}

/* Deadline Cell */
.deadline-cell {
  font-size: 0.875rem;
}

.deadline-text {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--gray-600);
  cursor: pointer;
}

.deadline-text i {
  font-size: 0.875rem;
  color: var(--gray-400);
}

.deadline-warning {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--danger);
  font-size: 0.75rem;
}

/* Status Badges */
.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 2rem;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.status-badge:hover {
  transform: translateY(-1px);
}

.status-completed {
  background: rgba(16, 185, 129, 0.1);
  color: var(--success);
}

.status-ongoing {
  background: rgba(59, 130, 246, 0.1);
  color: var(--info);
}

.status-pending-badge {
  background: rgba(245, 158, 11, 0.1);
  color: var(--warning);
}

/* Dropdown Components - Same positions as original */
.tag-dropdown {
  width: 280px;
  min-height: 150px;
  padding: 0.5rem;
  background-color: white;
  border-radius: var(--radius-md);
  position: absolute;
  top: 100%;
  left: 17%;
  z-index: 1111;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
}

.priority-dropdown {
  width: 160px;
  min-height: 120px;
  padding: 0.5rem;
  background-color: white;
  border-radius: var(--radius-md);
  position: absolute;
  right: 24%;
  top: 94%;
  z-index: 1111;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
}

.user-dropdown {
  width: 280px;
  min-height: 150px;
  padding: 0.5rem;
  background-color: white;
  border-radius: var(--radius-md);
  position: absolute;
  top: 100%;
  right: 45%;
  z-index: 1111;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
}

.calendar-dropdown {
  width: 320px;
  height: auto;
  padding: 0.5rem;
  background-color: white;
  border-radius: var(--radius-md);
  position: absolute;
  top: 100%;
  right: 29%;
  z-index: 1111;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
}

.subtask-wrapper {
  position: absolute;
  left: 0;
  width: 100%;
  z-index: 1000;
  top: 21px;
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}

/* Empty State */
.empty-row td {
  text-align: center;
  padding: 3rem !important;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: var(--gray-400);
}

.empty-state i {
  font-size: 3rem;
}

.empty-state p {
  font-size: 0.875rem;
  margin: 0;
}

/* Pagination */
.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: var(--gray-50);
  border-top: 1px solid var(--gray-200);
  flex-wrap: wrap;
  gap: 1rem;
}

.pagination-info {
  font-size: 0.75rem;
  color: var(--gray-500);
}

.modern-pagination >>> .page-item .page-link {
  border-radius: var(--radius-md);
  margin: 0 0.125rem;
  border: none;
  color: var(--gray-600);
  background: transparent;
}

.modern-pagination >>> .page-item.active .page-link {
  background: var(--primary);
  color: white;
}

.modern-pagination >>> .page-item .page-link:hover {
  background: var(--primary-light);
  color: var(--primary);
}

/* Treeselect Styling */
.modern-treeselect >>> .vue-treeselect__control {
  border: 1px solid var(--gray-300);
  border-radius: var(--radius-md);
  padding: 0.5rem 0.875rem;
  min-height: 40px;
}

.modern-treeselect >>> .vue-treeselect__control:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.modern-treeselect >>> .vue-treeselect__placeholder {
  color: var(--gray-400);
  font-size: 0.875rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .filter-grid {
    grid-template-columns: 1fr;
  }
  
  .filter-actions {
    justify-content: stretch;
  }
  
  .filter-actions .btn-modern {
    flex: 1;
    justify-content: center;
  }
  
  .pagination-wrapper {
    flex-direction: column;
    text-align: center;
  }
  
  .modern-table {
    font-size: 0.75rem;
  }
  
  .modern-table thead th,
  .modern-table tbody td {
    padding: 0.75rem;
  }
  
  .action-buttons {
    overflow-x: auto;
    flex-wrap: nowrap;
    padding-bottom: 0.5rem;
  }
  
  .action-btn {
    white-space: nowrap;
  }
  
  .tag-dropdown,
  .priority-dropdown,
  .user-dropdown,
  .calendar-dropdown {
    width: 90%;
    left: 5%;
    right: 5%;
  }
}

/* Utilities */
.hand {
  cursor: pointer;
}

#flat-picker-custom {
  display: block !important;
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.filter-card,
.tasks-card {
  animation: fadeIn 0.3s ease;
}
</style>