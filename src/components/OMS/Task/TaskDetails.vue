<template>
  <div
    class="modal fade show d-block"
    id="task-details-modal"
    @click.self="modalClose()"
  >
    <div class="modal-dialog modal-lg modal-dialog-centered modal-pricing">
      <div
        class="modal-content"
        style="padding: 0 !important; overflow: hidden; border-radius: 24px; border: none; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);"
      >
        <div class="modal-body" style="padding: 0px !important">
          <!-- Modern Header with Gradient -->
         <div class="modal-header-modern">
          <div class="d-flex justify-content-between align-items-start w-100">
            <div class="flex-grow-1">
              <p class="task-description-text">{{ task.task_name || 'No description provided' }}</p>
            </div>
            <button
              type="button"
              class="btn-close-modern"
              @click="modalClose()"
            >
              <i class="fa fa-times"></i>
            </button>
          </div>
        </div>

          <div class="modal-content-body px-4 pb-4">
            <!-- Two Column Layout -->
            <div class="row g-4">
              <!-- Left Column -->
              <div class="col-12 col-md-6">
                <!-- Assigned To Section -->
                <div class="info-section">
                  <label class="section-label">
                    <i class="fa fa-users me-2"></i>Assigned To
                  </label>
                  <div class="assigned-users-wrapper">
                    <div class="assigned-users-list">
                      <div
                        v-for="(tu, tu_index) in info.task.task_users"
                        :key="tu.id"
                        class="user-avatar-wrapper"
                        v-tooltip="cn(tu, 'user.name', 'N/A')"
                      >
                        <img
                          v-if="cn(tu, 'user.avatar.exists')"
                          class="user-avatar"
                          :src="tu.user.avatar.url"
                        />
                        <div
                          v-else-if="cn(tu, 'user.avatar', null)"
                          class="user-initials"
                          :key="tu_index"
                        >
                          {{ cn(tu, "user.avatar.ni", "N/A") }}
                        </div>
                      </div>
                      <button
                        class="add-user-btn"
                        @click="showUserDiv()"
                        v-tooltip="'Assign User'"
                      >
                        <i class="fa fa-plus"></i>
                      </button>
                    </div>
                    <user-component
                      class="user-dropdown"
                      v-if="user_div"
                      :task="info.task"
                      :users="users"
                      v-click-outside="hideSection"
                      v-on:task-user-updated="handleUserUpdated"
                    />
                  </div>
                </div>

                <!-- Priority Section -->
                <div class="info-section">
                  <label class="section-label">
                    <i class="fa fa-flag me-2"></i>Priority
                  </label>
                  <div class="priority-selector">
                    <button
                      class="priority-trigger"
                      :class="priorityClass"
                      @click="priority_div = !priority_div"
                    >
                      <i :class="priorityIcon" class="me-2"></i>
                      {{ priorityLabel }}
                      <i class="fa fa-chevron-down ms-2" style="font-size: 10px;"></i>
                    </button>
                    <priority-component
                      class="priority-dropdown"
                      v-if="priority_div"
                      @getName="getName"
                      :componentName="'TaskDetails'"
                      :item="task"
                      v-click-outside="hideSection"
                      @priority-updated="handlePriorityUpdated"
                    />
                  </div>
                </div>

                <!-- Time Track Section -->
                <div class="info-section time-track-section">
                  <label class="section-label">
                    <i class="fa fa-clock me-2"></i>Time Track
                  </label>
                  <div class="time-track-card">
                    <div class="time-track-controls">
                      <button
                        v-if="info.task_timeline.track_type == 'Pending'"
                        class="track-btn start-btn"
                        @click="task_timeline('Started')"
                      >
                        <i class="fa fa-play me-1"></i> Start
                      </button>
                      <button
                        v-if="info.task_timeline.track_type == 'Started'"
                        class="track-btn pause-btn"
                        @click="task_timeline('Paused')"
                      >
                        <i class="fa fa-pause me-1"></i> Pause
                      </button>
                      <button
                        v-if="info.task_timeline.track_type == 'Paused'"
                        class="track-btn resume-btn"
                        @click="task_timeline('Started')"
                      >
                        <i class="fa fa-play me-1"></i> Resume
                      </button>
                      <span class="time-display">{{ info.task_timewatch }}</span>
                    </div>
                  </div>
                </div>

                <!-- Work Stage Select -->
                <div class="info-section">
                  <label class="section-label">
                    <i class="fa fa-chart-line me-2"></i>Work Stage
                  </label>
                  <b-form-select
                    size="sm"
                    v-model="task.task_ladder_stage_id"
                    :options="
                      map_bv_select(computed_ladder_stages, 'id', 'stage')
                    "
                    class="stage-select"
                    v-on:change="updateTaskStage()"
                  ></b-form-select>
                </div>

                <!-- Dates Section -->
                <div class="info-section">
                  <label class="section-label">
                    <i class="fa fa-calendar-alt me-2"></i>Timeline
                  </label>
                  <div class="date-range-card">
                    <div class="date-item" @click="calendar_div = !calendar_div">
                      <span class="date-label">Start Date</span>
                      <span class="date-value" v-if="tempData">
                        <i class="far fa-calendar-alt me-1"></i>
                        {{ dDateTime(tempData.created_at) }}
                      </span>
                    </div>
                    <div class="date-separator">
                      <i class="fa fa-arrow-right"></i>
                    </div>
                    <div class="date-item" @click="calendar_div1 = !calendar_div1">
                      <span class="date-label">End Date</span>
                      <span class="date-value" v-if="tempData">
                        <i class="far fa-calendar-alt me-1"></i>
                        {{ dDateTime(tempData.end_date) }}
                      </span>
                    </div>
                  </div>
                  <calendar-component 
                    class="calendar-dropdown" 
                    v-if="calendar_div" 
                    :componentName="'TaskDetails'" 
                    :task="task" 
                    :times="times" 
                    @getName="getName" 
                    @date-updated="handleDateUpdated"
                    v-click-outside="hideSection"
                  />
                  <EndDateCalendar 
                    class="calendar-dropdown" 
                    v-if="calendar_div1" 
                    :componentName="'TaskDetails'" 
                    :task="task" 
                    :times="times" 
                    @getName="getName" 
                    @date-updated="handleDateUpdated"
                    v-click-outside="hideSection" 
                  />
                </div>
              </div>

              <!-- Right Column -->
              <div class="col-12 col-md-6">
                <!-- Sub Tasks -->
                <div class="info-section">
                  <label class="section-label">
                    <i class="fa fa-tasks me-2"></i>Sub Tasks
                  </label>
                  <sub-task
                    :task="task"
                    :users="users"
                    :times="times"
                    :componentName="'task-details'"
                    @subtask-updated="handleSubTaskUpdated"
                    @refresh-task="refreshTaskData"
                  />
                </div>

                <!-- Attachments -->
                <div class="info-section">
                  <label class="section-label">
                    <i class="fa fa-paperclip me-2"></i>Attachments
                  </label>
                  <div class="attachments-list">
                    <div
                      class="attachment-item"
                      v-for="(attachment, attachIndex) in this.task.attachments"
                      :key="attachIndex"
                    >
                      <div class="attachment-preview">
                        <img
                          v-if="checkFiletype(attachment) == false"
                          src="https://atlas-content-cdn.pixelsquid.com/stock-images/file-folder-64mEGwE-600.jpg"
                          alt="file"
                        />
                        <img
                          v-else
                          :src="cn(attachment, 'media_url', '')"
                          alt="Task Attachment"
                        />
                      </div>
                      <div class="attachment-info">
                        <a
                          class="attachment-name"
                          :href="cn(attachment, 'aws_media.document_url', '')"
                          download="download"
                        >{{ attachment.name }}</a>
                        <span class="attachment-date">{{ humanReadableDate(attachment.created_at) }}</span>
                      </div>
                      <div class="attachment-actions">
                        <a :href="attachment.media_url" download="download" class="action-icon">
                          <i class="fa fa-download"></i>
                        </a>
                        <a href="#" @click="deleteAttachment(attachment)" class="action-icon delete-icon">
                          <i class="fa fa-trash-alt"></i>
                        </a>
                      </div>
                    </div>

                    <div v-if="add_attach" class="upload-form">
                      <form @submit.prevent="uploadAttachment">
                        <div class="upload-form-group">
                          <input
                            type="text"
                            v-model="attachmentName"
                            placeholder="Attachment name"
                          />
                          <input
                            type="file"
                            multiple
                            @change="getAttachments($event)"
                          />
                          <button type="submit" class="upload-submit-btn">
                            Upload
                          </button>
                        </div>
                      </form>
                    </div>

                    <button v-if="!add_attach" class="add-attachment-btn" @click="addAttachMethod">
                      <i class="fa fa-plus me-1"></i> Add Attachment
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Description Section - Full Width -->
            <div class="description-section mt-4">
              <label class="section-label">
                <i class="fa fa-align-left me-2"></i>Description
              </label>
              
              <div v-if="!isEditing && task.description" class="description-card">
                <p>{{ task.description }}</p>
                <button class="edit-desc-btn" @click="startEditing">
                  <i class="fa fa-pencil-alt me-1"></i> Edit
                </button>
              </div>

              <div v-if="isEditing || !task.description" class="description-form">
                <form @submit.prevent="uploadDescription">
                  <textarea
                    v-model="descriptions"
                    rows="5"
                    placeholder="Enter task description..."
                  ></textarea>
                  <div class="form-actions">
                    <button type="submit" class="save-btn">Save</button>
                    <button type="button" class="cancel-btn" @click="cancelEditing">Cancel</button>
                  </div>
                </form>
              </div>
            </div>

            <!-- Comments Section -->
            <div class="comments-section mt-4">
              <label class="section-label">
                <i class="fa fa-comment-dots me-2"></i>Comments
                <span v-if="task.task_comments && task.task_comments.length" class="comment-count">
                  {{ task.task_comments.length }}
                </span>
              </label>

              <div class="comments-list" v-if="task.task_comments && task.task_comments.length">
                <div
                  class="comment-item"
                  v-for="tk_comment in task.task_comments"
                  :key="tk_comment.id"
                >
                  <div class="comment-avatar">
                    <img
                      v-if="tk_comment.user && tk_comment.user.avatar"
                      :src="tk_comment.user.avatar.url"
                      alt=""
                    />
                    <div v-else class="default-avatar">
                      <i class="fa fa-user"></i>
                    </div>
                  </div>
                  <div class="comment-content">
                    <div class="comment-header">
                      <strong>{{ tk_comment.user.name || 'Unknown' }}</strong>
                      <span class="comment-time">{{ humanReadableDate(tk_comment.created_at) }}</span>
                    </div>
                    <p>{{ tk_comment.comments }}</p>
                  </div>
                </div>
              </div>

              <div class="comment-form">
                <form @submit.prevent="uploadComment">
                  <textarea
                    v-model="comments"
                    rows="3"
                    placeholder="Write a comment..."
                  ></textarea>
                  <button type="submit" class="submit-comment-btn">
                    <i class="fa fa-paper-plane me-1"></i> Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from "moment";
import SubTask from "./SubTask.vue";
import UserComponent from "../Task/User.vue";
import PriorityComponent from "../Task/Priority.vue";
import CalendarComponent from "./CurrentCalendar.vue";
import StartDateCalendar from './StartDateCalendar.vue';
import EndDateCalendar from './EndDateCalendar.vue';
import Editor from '@tinymce/tinymce-vue';

const date = new Date();
export default {
  props: ["task", "times", "users", "itemIndex", "listLength", 'taskId'],
  components: {
    Treeselect,
    SubTask,
    UserComponent,
    PriorityComponent,
    CalendarComponent,
    EndDateCalendar,
    StartDateCalendar,
    Editor
  },
  data() {
    return {
      comments: "",
      attachmentName: "",
      add_attach: false,
      startTime: false,
      user_div: false,
      priority_div: false,
      calendar_div: false,
      calendar_div1: false,
      actionName: null,
      tag_div: false,
      tags_div: false,
      subtask: null,
      attachments: [],
      attachmentImages: [],
      attachmentFiles: [],
      todo: [{ id: 1, label: "Subtask" }],
      progress_status: [
        { id: "Pending", label: "Pending" },
        { id: "Ongoing", label: "Ongoing" },
        { id: "Completed", label: "Completed" },
      ],
      keyword: "",
      tag: "",
      timeline_id: null,
      hours: date.getHours(),
      minutes: date.getMinutes(),
      seconds: date.getSeconds(),
      interval: 0,
      star_time: "",
      end_time: "",
      tempData: null,
      info: {
        task: {},
        task_timeline: {
          track_date_time: null,
          track_type: "Pending",
          diff_in_seconds: 0,
        },
        task_timewatch: "00:00:00",
        task_timewatch_counter: 0,
      },
      list: {
        ladder_stages: null,
        task_ladders: null,
      },
      task_statuses: [
        { id: "Pending", color: "outline-warning" },
        { id: "Ongoing", color: "outline-info" },
        { id: "Completed", color: "outline-success" },
      ],
      task_status: {
        task_id: "",
        status: "Pending",
        color: "outline-warning",
      },
      isEditing: true, 
      descriptions: this.task.description || ''
    };
  },
  computed: {
    priorityClass() {
      const priority = this.task.priority;
      if (priority === 1) return 'priority-high';
      if (priority === 2) return 'priority-medium';
      if (priority === 3) return 'priority-low';
      return 'priority-none';
    },
    priorityIcon() {
      return 'fa fa-flag';
    },
    priorityLabel() {
      const priority = this.task.priority;
      if (priority === 1) return 'High';
      if (priority === 2) return 'Medium';
      if (priority === 3) return 'Low';
      return 'None';
    },
    task_act_logs: function () {
      return this.task.activity_log.sort(function (a, b) {
        return b.id - a.id;
      }) || [];
    },
    taskattachmentFiles: function () {
      let attachmentData = [];
      if (this.task.attachments && this.task.attachments.length) {
        this.task.attachments.map((item) => {
          if (
            item.aws_media.type !== "image/png" &&
            item.aws_media.type !== "image/jpeg"
          ) {
            attachmentData.push(item);
          }
        });
      }
      return attachmentData;
    },
    taskattachmentImages: function () {
      let attachmentData = [];
      if (this.task.attachments && this.task.attachments.length) {
        this.task.attachments.map((item) => {
          if (
            item.aws_media.type == "image/png" ||
            item.aws_media.type == "image/jpeg"
          ) {
            attachmentData.push(item);
          }
        });
      }
      return attachmentData;
    },
    computed_ladder_stages: function () {
      if (this.task.task_ladder_id && this.list.ladder_stages) {
        return this.list.ladder_stages.filter((row) => {
          return row.task_ladder_id == this.task.task_ladder_id;
        });
      } else if (this.list.ladder_stages) {
        return this.list.ladder_stages;
      } else return [];
    },
  },
  methods: {
    // Handle real-time updates from subtask component
    handleSubTaskUpdated(data) {
      this.refreshTaskData();
      this.$emit('get_task_list');
      this.$emit('taskUpdated', {
        id: this.task.id,
        type: 'subtask',
        data: data
      });
    },
    
    // Handle user updates
    handleUserUpdated() {
      this.refreshTaskData();
      this.$emit('get_task_list');
    },
    
    // Handle priority updates
    handlePriorityUpdated() {
      this.refreshTaskData();
      this.$emit('get_task_list');
    },
    
    // Handle date updates
    handleDateUpdated() {
      this.refreshTaskData();
      this.$emit('get_task_list');
    },
    
    // Refresh task data without closing modal
    async refreshTaskData() {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/task_details_init_data");
      let qstr = {
        task_id: this.task.id,
      };
      try {
        let res = await jq.get(url, qstr);
        // Update the task object with fresh data
        Object.assign(this.task, res.data.task);
        this.info.task = res.data.task;
        this.tempData = this.clone_object(res.data.task);
        
        // Update timeline
        if (res.data.task_timeline) {
          this.info.task_timeline = res.data.task_timeline;
        }
      } catch (err) {
        console.error('Error refreshing task data:', err);
      }
    },
    
    startEditing() {
      this.isEditing = true;
      this.descriptions = this.task.description || '';
    },
    
    cancelEditing() {
      this.isEditing = false;
      this.descriptions = this.task.description || '';
    },
    
    addAttachMethod() {
      this.add_attach = !this.add_attach;
    },
    
    checkFiletype(item) {
      if (!item.aws_media.type) return false;
      if (
        item.aws_media.type !== "image/png" &&
        item.aws_media.type !== "image/jpeg"
      ) {
        return false;
      } else {
        return true;
      }
    },
    
    humanReadableDate(data) {
      if (!data) return 'N/A';
      const date = new Date(data);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    
    async uploadComment() {
      if (!this.comments.trim()) return;
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/task_add_comment");
      ref.wait_me(".wait-me");
      const dataInit = {
        comments: this.comments,
        task_id: this.task.id,
      };
      try {
        let res = await jq.post(url, dataInit);
        await this.refreshTaskData();
        this.$emit("get_task_list");
        this.comments = '';
        if (res.msg) ref.alert(res.msg);
      } catch (error) {
        console.error('Error uploading comment:', error);
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    
    async uploadDescription() {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/task_add_description");
      ref.wait_me(".wait-me");
      const dataInit = {
        descriptions: this.descriptions,
        task_id: this.task.id,
      };
      try {
        let res = await jq.post(url, dataInit);
        this.isEditing = false;
        await this.refreshTaskData();
        this.$emit("get_task_list");
        if (res.msg) ref.alert(res.msg);
      } catch (error) {
        console.error('Error uploading description:', error);
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    
    init_data: async function () {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/task_details_init_data");
      let qstr = {
        task_id: this.task.id,
      };
      try {
        ref.wait_me("#task-details-modal");
        let res = await jq.get(url, qstr);
        ref.info.task = res.data.task;
        ref.list.ladder_stages = res.data.ladder_stages;
        ref.list.task_ladders = res.data.task_ladders;
        
        // Update the original task object
        Object.assign(this.task, res.data.task);
        
        if (res.data.task_timeline) {
          ref.info.task_timeline = res.data.task_timeline;
          if (ref.info.task_timeline.track_type == "Started") {
            this.interval = setInterval(this.update_task_timewatch, 1000);
          } else if (ref.info.task_timeline.track_type == "Paused") {
            this.update_task_timewatch();
          }
        }
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me("#task-details-modal", "hide");
      }
    },
    
    getName(name) {
      this.actionName = name;
    },
    
    getHourMin(minutes) {
      var hours = Math.floor(minutes / 60);
      var minutes = minutes % 60;
      return hours + ":" + minutes + " min";
    },
    
    modalClose() {
      clearInterval(this.interval);
      this.$emit("modalClose", true);
    },
    
    hideSection() {
      this.keyword = "";
      this.user_div = false;
      this.priority_div = false;
      this.tags_div = false;
      this.calendar_div = false;
      this.calendar_div1 = false;
      if (this.actionName === "calendar") {
        this.addTaskDateTime({
          id: this.task.id,
          start_date: this.task.start_date,
          start_time: this.task.start_time,
          end_date: this.task.end_date,
          end_time: this.task.end_time,
        });
      } else if (this.actionName === "task-employee") {
        this.editTaskEmployee({
          id: this.task.id,
          employees: this.task.task_users,
        });
      } else if (this.actionName === "task-priority") {
        this.editTaskPriority({
          id: this.task.id,
          priority: this.task.priority,
        });
      }
    },
    
    updateTaskStage: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update_task_stage");
      let jq = ref.jq();
      let obj = {
        id: this.task.id,
        task_ladder_stage_id: this.task.task_ladder_stage_id,
      };
      ref.wait_me("#task-details-modal");
      try {
        let res = await jq.post(url, obj);
        await this.refreshTaskData();
        ref.alert(res.msg);
        ref.$emit('taskUpdated', {
          id: this.task.id,
          stage_id: this.task.task_ladder_stage_id,
          fullTask: this.task
        });
        ref.$emit('get_task_list');
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me("#task-details-modal", "hide");
      }
    },
    
    showUserDiv() {
      this.users.forEach((ele) => {
        ele.checked = false;
      });
      if (this.task.task_users.length > 0) {
        this.task.task_users.forEach((val) => {
          this.users.map((ele) => {
            if (ele.id === val.user_id && ele.checked != 1) {
              ele.checked = 1;
            }
          });
        });
      }
      this.user_div = true;
    },
    
    addTaskDateTime: async function (obj) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-date-time");
      let jq = ref.jq();
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        await this.refreshTaskData();
        ref.alert(res.msg);
        ref.$emit('get_task_list');
      } catch (error) {}
    },
    
    editTaskEmployee: async function (obj) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-employee");
      let jq = ref.jq();
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        await this.refreshTaskData();
        ref.alert(res.msg);
        ref.$emit('get_task_list');
      } catch (error) {}
    },
    
    editTaskPriority: async function (obj) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-priority");
      let jq = ref.jq();
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        await this.refreshTaskData();
        ref.alert(res.msg);
        ref.$emit('get_task_list');
      } catch (err) {}
    },
    
    task_timeline: async function (action = "Started") {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/update_task_timeline");
      let form_data = {
        task_id: this.task.id,
        action: action,
      };
      if (action == "Started") {
        this.interval = setInterval(this.update_task_timewatch, 1000);
      } else if (action == "Paused") {
        clearInterval(this.interval);
      }
      try {
        let res = await jq.post(url, form_data);
        ref.info.task_timeline = res.data.task_timeline;
        ref.$emit('get_task_list');
      } catch (error) {
        console.log(error);
      }
    },
    
    update_task_timewatch: function () {
      let ref = this;
      if (!ref.info.task_timeline.track_date_time) return;
      
      let start_time = moment
        .utc(ref.info.task_timeline.track_date_time)
        .subtract(ref.info.task_timeline.total_seconds || 0, "seconds")
        .local();
      let end_time = moment.utc(ref.info.task_timeline.track_date_time).local();
      if (ref.info.task_timeline.track_type == "Started") {
        end_time = moment();
      }
      let diff_in_days = end_time.diff(start_time, "days");
      let diff_in_hours = end_time.diff(start_time, "hours");
      let diff_in_minutes = end_time.diff(start_time, "minutes");
      let diff_in_seconds = end_time.diff(start_time, "seconds");
      if (!ref.info.task_timewatch_counter) {
        ref.info.task_timewatch_counter = diff_in_seconds % 60;
      } else {
        ref.info.task_timewatch_counter = ref.info.task_timewatch_counter % 60;
      }
      let counted_moment = moment()
        .hour(diff_in_hours % 24)
        .minutes(diff_in_minutes % 60)
        .second(ref.info.task_timewatch_counter++);
      if (diff_in_days) {
        ref.info.task_timewatch =
          "(" +
          diff_in_days +
          " days) " +
          counted_moment.format("HH : mm : ss");
      } else {
        ref.info.task_timewatch = counted_moment.format("HH:mm:ss");
      }
    },
    
    getAttachments(e) {
      const attachtedData = e.target.files;
      for (let i = 0; i < attachtedData.length; i++) {
        const fileObj = {
          name: attachtedData[i].name,
          file: attachtedData[i],
        };
        this.attachments.push(fileObj);
        if (
          attachtedData[i].type === "image/jpeg" ||
          attachtedData[i].type === "image/png"
        ) {
          let reader = new FileReader();
          reader.onload = () => {
            this.attachmentImages.push({
              name: attachtedData[i].name,
              file: reader.result,
            });
          };
          reader.readAsDataURL(attachtedData[i]);
        } else {
          this.attachmentFiles.push(fileObj);
        }
      }
    },
    
    uploadAttachment: async function () {
      if (this.attachments.length === 0) return;
      let ref = this;
      let payload = new FormData();
      for (let i = 0; i < this.attachments.length; i++) {
        payload.append("attachment_name", this.attachmentName || 'attachment');
        payload.append("files[]", this.attachments[i].file);
        payload.append("task_id", this.task.id);
      }
      let jq = ref.jq();
      ref.wait_me(".attachment-upload-section");
      jq.ajax({
        url: this.base_url + "/api/v1/client/ajax/add_task_attachments",
        data: payload,
        cache: false,
        contentType: false,
        processData: false,
        type: "POST",
        success: async function (res) {
          ref.alert(res.msg);
          await ref.refreshTaskData();
          ref.$emit("get_task_list");
          ref.attachments = [];
          ref.attachmentImages = [];
          ref.attachmentFiles = [];
          ref.add_attach = false;
          ref.wait_me(".attachment-upload-section", "hide");
        },
        error: function(error) {
          console.error('Upload error:', error);
          ref.wait_me(".attachment-upload-section", "hide");
        }
      });
    },
    
    deleteAttachment: async function (attachment) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/delete_task_attachment");
      let jq = ref.jq();
      try {
        ref.wait_me(".attachment-upload-section");
        let res = await jq.post(url, attachment);
        await this.refreshTaskData();
        ref.alert(res.msg);
        this.$emit("get_task_list");
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".attachment-upload-section", "hide");
      }
    },
    
    reset_task_status: function () {
      let ref = this;
      let cur_status = ref.task.progress_status;
      let selectedTstatus = ref.task_statuses.find((row) => {
        return row.id == cur_status;
      });
      if (selectedTstatus) {
        ref.task_status.task_id = ref.task.id;
        ref.task_status.status = selectedTstatus.id;
        ref.task_status.color = selectedTstatus.color;
      } else {
        ref.task_status.task_id = ref.task.id;
      }
    },
  },
  
  watch: {
    task: {
      handler(newVal) {
        if (newVal) {
          this.descriptions = newVal.description || '';
          this.tempData = this.clone_object(newVal);
        }
      },
      deep: true,
      immediate: true
    }
  },
  
  created: function () {
    this.setup_urls();
  },
  
  mounted() {
    if (this.task.task_comments.length) {
      let obj = this.task.task_comments[this.task.task_comments.length - 1];
      this.task.comment_id = obj.id;
      this.task.comments = obj.comments;
    }
    this.tempData = this.clone_object(this.task);
    this.init_data();
    this.reset_task_status();
  },
  
  beforeDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  },
};
</script>

<style scoped>
/* Modern CSS Reset */
.modal-content {
  border-radius: 24px !important;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%) !important;
}

/* Modern Header */

.modal-header-modern {
    background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
    padding: 17px 28px;
    color: white;
    position: relative;
    min-height: 60px;
}

.task-description-text {
  font-size: 0.95rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  padding-right: 20px;
}

.btn-close-modern {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-close-modern:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(90deg);
}

.task-title {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.task-subtitle {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 0;
}

/* Badges */
.priority-badge, .stage-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 500;
}

.priority-badge.priority-high {
  background: rgba(239, 68, 68, 0.15);
  color: #f87171;
}

.priority-badge.priority-medium {
  background: rgba(245, 158, 11, 0.15);
  color: #fbbf24;
}

.priority-badge.priority-low {
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
}

.stage-badge {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

/* Content Body */
.modal-content-body {
  padding: 28px !important;
  max-height: 70vh;
  overflow-y: auto;
}

/* Section Styles */
.info-section {
  margin-bottom: 24px;
}

.section-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #64748b;
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

/* Assigned Users */
.assigned-users-wrapper {
  position: relative;
}

.assigned-users-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.user-initials {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #818cf8);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  border: 2px solid white;
}

.add-user-btn {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: #f1f5f9;
  border: 1px dashed #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;
}

.add-user-btn:hover {
  background: #e2e8f0;
  border-color: #6366f1;
  color: #6366f1;
}

/* Priority Selector */
.priority-selector {
  position: relative;
}

.priority-trigger {
  padding: 8px 16px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  background: white;
  font-size: 0.875rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
}

.priority-trigger.priority-high {
  background: #fef2f2;
  border-color: #fecaca;
  color: #dc2626;
}

.priority-trigger.priority-medium {
  background: #fffbeb;
  border-color: #fde68a;
  color: #d97706;
}

.priority-trigger.priority-low {
  background: #f0fdf4;
  border-color: #bbf7d0;
  color: #16a34a;
}

/* Time Track */
.time-track-card {
  background: #f8fafc;
  border-radius: 16px;
  padding: 12px 16px;
}

.time-track-controls {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.track-btn {
  padding: 6px 14px;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.start-btn, .resume-btn {
  background: #22c55e;
  color: white;
}

.start-btn:hover, .resume-btn:hover {
  background: #16a34a;
}

.pause-btn {
  background: #f59e0b;
  color: white;
}

.pause-btn:hover {
  background: #d97706;
}

.time-display {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  background: white;
  padding: 4px 12px;
  border-radius: 8px;
  letter-spacing: 0.5px;
}

/* Date Range */
.date-range-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: #f8fafc;
  border-radius: 16px;
  padding: 12px 20px;
}

.date-item {
  cursor: pointer;
  flex: 1;
  padding: 8px;
  border-radius: 12px;
  transition: all 0.2s;
}

.date-item:hover {
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.date-label {
  display: block;
  font-size: 0.7rem;
  color: #94a3b8;
  margin-bottom: 4px;
}

.date-value {
  font-size: 0.875rem;
  font-weight: 500;
  color: #1e293b;
}

.date-separator {
  color: #cbd5e1;
}

/* Stage Select */
.stage-select {
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  padding: 6px 12px;
  font-size: 0.875rem;
  width: 100%;
}

/* Attachments */
.attachments-list {
  background: #f8fafc;
  border-radius: 16px;
  padding: 12px;
}

.attachment-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  background: white;
  border-radius: 12px;
  margin-bottom: 8px;
  transition: all 0.2s;
}

.attachment-item:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.attachment-preview img {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  object-fit: cover;
}

.attachment-info {
  flex: 1;
}

.attachment-name {
  display: block;
  font-size: 0.8rem;
  font-weight: 500;
  color: #1e293b;
  text-decoration: none;
}

.attachment-name:hover {
  color: #6366f1;
}

.attachment-date {
  font-size: 0.7rem;
  color: #94a3b8;
}

.attachment-actions {
  display: flex;
  gap: 12px;
}

.action-icon {
  color: #94a3b8;
  transition: color 0.2s;
}

.action-icon:hover {
  color: #6366f1;
}

.delete-icon:hover {
  color: #ef4444;
}

/* Description Section */
.description-section {
  border-top: 1px solid #e2e8f0;
  padding-top: 24px;
  margin-top: 8px;
}

.description-card {
  background: #f8fafc;
  border-radius: 16px;
  padding: 16px;
  position: relative;
}

.description-card p {
  margin-bottom: 12px;
  font-size: 0.875rem;
  color: #334155;
  line-height: 1.5;
}

.edit-desc-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: white;
  border: 1px solid #e2e8f0;
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 0.7rem;
  cursor: pointer;
}

.description-form textarea {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 12px;
  font-size: 0.875rem;
  font-family: inherit;
}

/* Comments Section */
.comments-section {
  border-top: 1px solid #e2e8f0;
  padding-top: 24px;
}

.comment-count {
  background: #e2e8f0;
  padding: 2px 8px;
  border-radius: 100px;
  font-size: 0.7rem;
  margin-left: 8px;
}

.comments-list {
  max-height: 250px;
  overflow-y: auto;
  margin-bottom: 16px;
}

.comment-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9;
}

.comment-avatar img {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  object-fit: cover;
}

.default-avatar {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1, #818cf8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
  flex-wrap: wrap;
}

.comment-time {
  font-size: 0.7rem;
  color: #94a3b8;
}

.comment-content p {
  font-size: 0.8rem;
  color: #334155;
  margin: 0;
}

.comment-form textarea {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 12px;
  font-size: 0.875rem;
  font-family: inherit;
  margin-bottom: 8px;
}

.submit-comment-btn {
  background: #6366f1;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-comment-btn:hover {
  background: #4f46e5;
}

/* Form Actions */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 12px;
}

.save-btn, .upload-submit-btn {
  background: #6366f1;
  color: white;
  border: none;
  padding: 6px 16px;
  border-radius: 10px;
  font-size: 0.75rem;
  cursor: pointer;
}

.cancel-btn {
  background: #f1f5f9;
  color: #64748b;
  border: none;
  padding: 6px 16px;
  border-radius: 10px;
  font-size: 0.75rem;
  cursor: pointer;
}

/* Upload Form */
.upload-form {
  margin-top: 12px;
}

.upload-form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-form-group input {
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.8rem;
}

.add-attachment-btn {
  width: 100%;
  padding: 8px;
  border: 1px dashed #cbd5e1;
  background: transparent;
  border-radius: 12px;
  color: #64748b;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
}

.add-attachment-btn:hover {
  background: #f8fafc;
  border-color: #6366f1;
  color: #6366f1;
}

/* Dropdowns */
.user-dropdown, .priority-dropdown, .calendar-dropdown {
  position: absolute;
  z-index: 1000;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.02);
  margin-top: 8px;
}

/* Scrollbar */
.modal-content-body::-webkit-scrollbar {
  width: 6px;
}

.modal-content-body::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 10px;
}

.modal-content-body::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

/* Responsive */
@media (max-width: 768px) {
  .modal-header-modern {
    padding: 20px;
  }
  
  .task-title {
    font-size: 1.2rem;
  }
  
  .date-range-card {
    flex-direction: column;
    gap: 12px;
  }
  
  .date-separator {
    transform: rotate(90deg);
  }
  
  .time-track-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .track-btn {
    text-align: center;
  }
}
</style>