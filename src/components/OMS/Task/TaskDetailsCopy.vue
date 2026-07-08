<template>
  <div
    class="modal fade show d-block"
    id="task-details-modal"
    @click.self="modalClose()"
  >
    <div class="modal-dialog modal-lg modal-simple modal-pricing">
      <div
        class="modal-content bg-body"
        style="padding: 0 !important; overflow: hidden"
      >
        <div class="modal-body" style="padding: 0px !important">
          <div class="row">
            <div class="offset-5">
              <button
                style="top: 10px !important"
                type="button"
                class="btn-close"
                @click="modalClose()"
              ></button>
            </div>
          </div>

          <div class="row px-4 m-2 modal-body">
            <div class="col-12 col-md-8" style="margin-left: -10px;">
              <div class="row py-3">
                <div class="col-3">Title</div>
              
                <div class="col-9">{{ task.task_name }}</div>
              </div>

              <div class="row py-3" v-if="task.task_description">
                <div class="col-3">Description</div>
                <div class="col-9">
                  {{ task.task_description }}
                </div>
              </div>

              <div class="row py-3">
                <div class="col-3">Board</div>
                <div class="col-9">
                 {{task.task_ladder.ladder_name}}
                </div>
              </div>

              <div class="row py-3">
                <div class="col-3">Assaigned To</div>
                <div class="col-9">
                  <div class="col-md-2 margin-top" style="padding:0; display:flex;">
                    <div
                      v-for="(tu, tu_index) in info.task.task_users"
                      :key="tu.id"
                    >
                      <!-- {{ tu.user.avatar.url }} -->
                      <img
                        v-if="cn(tu, 'user.avatar.exists')"
                        class="task-avater"
                        :src="tu.user.avatar.url"
                        v-tooltip="cn(tu, 'user.name', 'N/A')"
                      />
                      <div
                        v-else-if="cn(tu, 'user.avatar', null)"
                        class="task-users-initials"
                        v-tooltip="cn(tu, 'user.name', 'N/A')"
                        :key="tu_index"
                      >
                        {{ cn(tu, "user.avatar.ni", "N/A") }}
                      </div>
                    </div>
                    <span
                      v-tooltip="'Assign User'"
                      @click="showUserDiv()"
                      class="profile_name hand"
                    >
                      <i class="fa fa-plus user-add"></i>
                      <i
                        class="fa fa-user"
                        style="font-size: 13px; color: #aeacb0"
                      ></i>
                    </span>
                    <!-- //[0].task_users.user -->
                    <!-- <i class="fa fa-user user_icon" v-tooltip="'User'" @click="showUserDiv()"></i> -->
                  </div>
                  <user-component
                    class="user_div"
                    v-if="user_div"
                    :task="info.task"
                    :users="users"
                    v-click-outside="hideSection"
                    v-on:task-user-updated="init_data"
                  />
                </div>
                
              </div>

              <div class="row py-3">
                <div class="col-3">Priority</div>
                <div class="col-9">
                  <div class="col-md-1 margin-top" style="padding:0">
                    <i
                      :class="
                        task.priority === 1
                          ? 'text-warning'
                          : task.priority === 2
                          ? 'text-primary'
                          : task.priority === 3
                          ? 'text-info'
                          : task.priority === 4
                          ? 'text-light'
                          : ''
                      "
                      class="fa fa-flag flag_icon"
                      v-tooltip="'Set priority'"
                      @click="priority_div = !priority_div"
                    ></i>
                  </div>
                </div>
                <priority-component
                  class="priority-div"
                  v-if="priority_div"
                  @getName="getName"
                  :componentName="'TaskDetails'"
                  :item="task"
                  v-click-outside="hideSection"
                />
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="row py-3" style="margin-right: -25px;">
                <label style="padding: 0;" for="sm-lavel">Work Stage</label>
                <b-form-select
                  size="sm"
                  v-model="task.task_ladder_stage_id"
                  :options="
                    map_bv_select(computed_ladder_stages, 'id', 'stage')
                  "
                  v-on:change="updateTaskStage()"
                ></b-form-select>
              </div>

                <div class="row py-3" style="margin-right: -25px;">
                    <span class="text-size">
                        TIME TRACK
                    </span>
                    <br>
                    <span class="text-size-value">

                        <i v-if="info.task_timeline.track_type=='Pending'" class="fa fa-play-circle fa-lg hand text-danger" v-on:click="task_timeline('Started')"></i>

                        <i v-if="info.task_timeline.track_type=='Started'" class="fa fa-pause-circle fa-lg hand text-warning"  v-on:click="task_timeline('Paused')"></i>

                        <i  v-if="info.task_timeline.track_type=='Paused'" class="fa fa-play-circle fa-lg hand text-success"  v-on:click="task_timeline('Started')"></i>

                        <span class="ml-1" v-html="info.task_timewatch"></span>
                        
                        <!-- <br>
                        <span v-if="task.task_timeline" class="ml-1">Working H/M : {{ getHourMin(task.task_timeline.total_min) }}</span> -->

                    </span>                                       
                </div>

                
            </div>
            <div class="col-md-12" style="margin-left: -10px;">
              <!-- Task Description start -->
              <!-- Show task description in card when not editing -->
              <div v-if="!isEditing && task.description" style="margin-right: -25px;">
                <label for="description">Description</label>
                <b-card>
                  <b-card-body>
                    <p>{{ task.description }}</p> <!-- Display the task description -->
                    <b-button size="sm" variant="secondary" @click="startEditing">Edit</b-button> <!-- Edit button -->
                  </b-card-body>
                </b-card>
              </div>

              <!-- Show form when description is blank or in editing mode -->
              <div v-if="isEditing || !task.description" style="margin-right: -25px;">
                <form @submit.prevent="uploadDescription">
                  <div class="form-group">
                    <label for="description">Description</label>

                    <textarea
                      v-model="descriptions"
                      id="description"
                      cols="30"
                      rows="6"
                      class="form-control"
                      placeholder="Enter task description"
                    ></textarea>
                  </div>

                  <div class="form-group d-flex justify-content-end mt-3">
                    <b-button type="submit" size="sm" class="mr-1" variant="primary">Save</b-button>
                    <b-button type="button" size="sm" variant="danger" @click="cancelEditing">Cancel</b-button>
                  </div>
                </form>
              </div>
              <!-- Task Description end -->


              <div class="row py-3" style="margin-right: -35px;">
                <sub-task
                  :task="task"
                  :users="users"
                  :times="times"
                  :componentName="'task-details'"
                />
              </div>

              <div class="row py-3" style="margin-right: -35px;">
                <div class="col-3">Attachments</div>
                <div class="col-9">
                  <div
                    class="row mb-3"
                    v-for="(attachment, attachIndex) in this.task.attachments"
                    :key="attachIndex"
                  >
                    <div class="col-3">
                      <img
                        v-if="checkFiletype(attachment) == false"
                        style="height: 60px; width: 60px"
                        src="https://atlas-content-cdn.pixelsquid.com/stock-images/file-folder-64mEGwE-600.jpg"
                        alt="file"
                      />

                      <img
                        v-else
                        :src="cn(attachment, 'media_url', '')"
                        style="height: 60px; width: 60px"
                        alt="Task Attachment"
                      />
                    </div>

                    <div class="col-5">
                      <div class="row">
                        <h5>
                          <a
                            class="text-decoration-none"
                            :href="cn(attachment, 'aws_media.document_url', '')"
                            download="download"
                            >{{ attachment.name }}</a
                          >
                        </h5>
                        <p class="text-sm">
                          {{ humanReadableDate(attachment.created_at) }}
                        </p>
                      </div>
                    </div>
                    <div class="col-4">
                      <div class="row">
                        <div style="display: flex; gap: 20px">
                          <a :href="attachment.media_url" download="download"
                            ><i class="fa fa-download" aria-hidden="true"></i
                          ></a>

                          <a href="#" @click="deleteAttachment(attachment)"
                            ><i class="fa fa-trash" aria-hidden="true"></i
                          ></a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="row mb-3" v-if="add_attach" style="margin-right: -15px;">
                    <form @submit.prevent="uploadAttachment">
                      <div class="row">
                        <div class="col">
                          <input
                            type="text"
                            v-model="attachmentName"
                            class="form-control"
                            placeholder="Attachment name"
                          />
                        </div>
                        <div class="col">
                          <input
                            type="file"
                            multiple
                            @change="getAttachments($event)"
                            class="form-control"
                          />
                        </div>
                      </div>
                      <div class="row">
                        <div
                          class="col mt-2"
                          style="display: flex; justify-content: end"
                        >
                          <button type="submit" class="btn btn-sm btn-label-secondary">
                            Upload
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>

                  <div class="row mb-3" v-if="!add_attach">
                    <a href="#" @click="addAttachMethod"
                      ><i class="fa fa-plus" aria-hidden="true"></i> Add an
                      Attachment</a
                    >
                  </div>
                </div>
              </div>

              <div class="row py-3">
                  <div @click="calendar_div = !calendar_div" class="col-md-6" style="border-right: 1px solid #ddd;">
                          <span class="text-size">START DATE</span><br>
                          <span v-if="tempData" class="text-size-value cursor">{{ dDateTime(tempData.created_at) }}</span>
                      </div>

                      <!-- <StartDateCalendar class="calendar-div" v-if="calendar_div" :componentName="'TaskDetails'" :task="task" :times="times" @getName="getName" v-click-outside="hideSection" /> -->
 
                      <calendar-component class="calendar-div" v-if="calendar_div" :componentName="'TaskDetails'" :task="task" :times="times" @getName="getName" v-click-outside="hideSection"/>

                      <EndDateCalendar class="calendar-div" v-if="calendar_div1" :componentName="'TaskDetails'" :task="task" :times="times" @getName="getName" v-click-outside="hideSection" />

                      <!-- <calendar-component class="calendar-div" v-if="calendar_div" :componentName="'TaskDetails'" :task="task" :times="times" @getName="getName" v-click-outside="hideSection"/> -->


                      <div class="col-md-3" @click="calendar_div1 = !calendar_div1">
                          <span class="text-size">END DATE</span><br>
                          <span v-if="tempData" class="text-size-value cursor">{{ dDateTime(tempData.end_date) }}</span>
                      </div>
                </div>
            </div>
            <div class="row">
              <div class="col-12" v-if="task.task_comments && task.task_comments.length" style="margin-left: -10px; margin-right: -40px;">
                Comments
              </div>
              <div style="height: 100%; max-height: 300px; overflow: auto; margin-left: -10px;margin-right: -25px;">
                <div
                  class="row mb-2"
                  v-for="tk_comment in task.task_comments"
                  :key="tk_comment.id"
                >
                  <div
                    class="col-3"
                    v-if="tk_comment.user && tk_comment.user.avatar"
                    style="display: flex; justify-content: end"
                  >
                    <img
                      :src="tk_comment.user.avatar.url"
                      alt=""
                      style="width: 60px; height: 60px; border-radius: 50%"/>
                  </div>

                  <div class="col-9">
                    <p style="margin-bottom: 0">
                      <span style="font-weight: bold" v-if="tk_comment.user">{{
                        tk_comment.user.name
                      }}</span>
                      |
                      <small>{{
                        humanReadableDate(tk_comment.created_at)
                      }}</small>
                    </p>
                    <hr style="margin: 5px 0px" />
                    <p>{{ tk_comment.comments }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-3">
              <form @submit.prevent="uploadComment">
                <div class="form-group" style="margin-left: -10px; margin-right: -40px;">
                  <label for="form-label">Comment</label>
                  <textarea
                    name="comment"
                    id="comment"
                    cols="30"
                    rows="6"
                    class="form-control"
                    placeholder="Message"
                    v-model="comments"
                  ></textarea>
                </div>
                <div
                  class="form-group"
                  style="display: flex; justify-content: end"
                >
                  <button type="submit" class="btn btn-sm btn-label-secondary" style="margin-left: -10px; margin-right: -40px;">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- {{ task.task_ladder.ladder_users }} -->
  </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from "moment";
import SubTask from "./SubTask.vue";
import UserComponent from "../Task/User.vue";
import PriorityComponent from "../Task/Priority.vue";
import CalendarComponent from "./CurrentCalendar.vue";

import { BDropdown, BDropdownItem } from "bootstrap-vue";
import StartDateCalendar from './StartDateCalendar.vue';
import EndDateCalendar from './EndDateCalendar.vue';
// import { VueEditor } from 'vue2-editor'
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
      imageUrl: "../../../src/static/frest/assets/new/bg-image.jpg",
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
      descriptions: this.task.description
    };
  },
  methods: {
    startEditing() {
      this.isEditing = true;  // Switch to editing mode
      this.descriptions = this.task.description || ''; // Ensure descriptions is not undefined when starting edit
    },

    cancelEditing() {
      this.isEditing = false;  // Cancel editing and revert
      this.descriptions = this.task.description || ''; // Restore original description
    },
    addAttachMethod() {
      this.add_attach = !this.add_attach;
    },
    checkFiletype(item) {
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
      const date = new Date(data);
      // Format the date in a human-readable format
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },

    async uploadComment() {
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
        // this.get_task_list();
        ref.$emit("get_task_list");
        ref.task.task_comments = [];
        // ref.alert(res.msg)
      } catch (error) {
        // ref.alert(ref.err_msg(error), "error");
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
        // this.get_task_list();
        ref.$emit("get_task_list");
        ref.task.task_descriptions = [];
        // ref.alert(res.msg)
      } catch (error) {
        // ref.alert(ref.err_msg(error), "error");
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

        if (res.data.task_timeline) {
          ref.info.task_timeline = res.data.task_timeline;

          if (ref.info.task_timeline.track_type == "Started") {
            this.interval = setInterval(this.update_task_timewatch, 1000);
          } else if (ref.info.task_timeline.track_type == "Paused") {
            this.update_task_timewatch();
          }
        }

        //console.log(ref.map_treeselect(ref.list.ladder_stages, 'id', 'stage'));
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
    getTime(item) {
      let m = moment(new Date());
      let minutes = m.hour() * 60 + m.minute();
      if (this.startTime === false) {
        this.startTime = true;
        this.start_time = minutes;
        item.track_type = "Started";
        this.editTaskTimeTracking(this.task);
      } else {
        this.startTime = false;
        if (item.task_timeline != null) {
          item.task_timeline.track_type = "Paused";
          item.task_timeline.total_min =
            parseInt(item.task_timeline.total_min) +
              (parseInt(minutes) - parseInt(this.start_time)) || 0;
        } else {
          item.task_timeline = {
            id: this.timeline_id,
            track_type: "Paused",
            total_min: parseInt(minutes) - parseInt(this.start_time) || 0,
          };
        }
        this.editTaskTimeTracking(this.task);
      }
    },
    updateClock() {
      const date = new Date();

      this.hours = date.getHours();
      this.minutes = date.getMinutes();
      this.seconds = date.getSeconds();

      this.hours = this.hours % 12 || 12;
      this.minutes = this.minutes < 10 ? 0 + this.minutes : this.minutes;
      this.hours = this.hours < 10 ? 0 + this.hours : this.hours;
    },
    formatlogDate(date) {
      return moment(date.created_at).fromNow();
    },
    removeAttachedFile: function (name) {
      console.log(name);
      const attachmentObj = this.attachments.find((item) => item.name === name);
      console.log(attachmentObj);
      console.log("log");

      const attachmentFileObj = this.attachmentFiles.find(
        (item) => item.name === name
      );
      this.attachments.splice(attachmentObj, 1);
      this.attachmentFiles.splice(attachmentFileObj, 1);
    },
    removeAttachedImages: function (name) {
      const attachmentObj = this.attachments.find((item) => item.name === name);
      const attachmentImageObj = this.attachmentImages.find(
        (item) => item.name === name
      );
      this.attachments.splice(attachmentObj, 1);
      this.attachmentImages.splice(attachmentImageObj, 1);
    },
    getAttachments(e) {
      // console.log('e.target.files', e.target.files)
      const attachtedData = e.target.files;
      for (let i = 0; i < attachtedData.length; i++) {
        const fileObj = {
          name: attachtedData[i].name,
          file: attachtedData[i],
        };
        this.attachments.push(fileObj);
        // console.log('attachtedData[i].type', attachtedData[i].type)
        if (
          attachtedData[i].type === "image/jpeg" ||
          attachtedData[i].type === "image/png"
        ) {
          let reader = new FileReader();
          reader.onload = () => {
            // console.log('reader.result', reader.result)
            this.attachmentImages.push({
              name: attachtedData[i].name,
              file: reader.result,
            });
            // this.$refs.attachmentImage[i].src = reader.result;
            // this.attachmentImages = reader.result;
          };
          reader.readAsDataURL(attachtedData[i]);
          // this.attachmentImages.push(attachtedData[i])
        } else {
          this.attachmentFiles.push(fileObj);
        }
      }
    },
    uploadAttachment: async function () {
      let ref = this;
      let payload = new FormData();
      for (let i = 0; i < this.attachments.length; i++) {
        payload.append("attachment_name", this.attachmentName);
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
        success: function (res) {
          ref.alert(res.msg);
          ref.$emit("get_task_list");
          ref.attachments = [];
          ref.attachmentImages = [];
          ref.attachmentFiles = [];
          ref.wait_me(".attachment-upload-section", "hide");
        },
      });
    },
    deleteAttachment: async function (attachment) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/delete_task_attachment");
      let jq = ref.jq();

      try {
        ref.wait_me(".attachment-upload-section");
        let taskAttachIndex = "";
        this.task.attachments.map((item, index) => {
          if (item.id === attachment.id) {
            taskAttachIndex = index;
          }
        });
        this.task.attachments.splice(taskAttachIndex, 1);

        let res = await jq.post(url, attachment);
        ref.alert(res.msg);
        this.$emit("get_task_list");
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".attachment-upload-section", "hide");
      }
    },
    visibleSubTask() {
      this.subtask = true;
    },
    formatDate(itemVal, val) {
      if (val == "created-at" && itemVal) {
        return moment(itemVal.created_at).format("MMMM Do, h:mm A");
      }

      if (val == "start-date") {
        if (itemVal && itemVal.start_time !== undefined) {
          return moment(itemVal.start_time).format("MMMM Do, h:mm A");
        }
      }
    },
    formatCalDate(item) {
      if (item && item.end_date === undefined) {
        return moment(item.end_time).format("MMMM Do, h:mm A");
      } else if (item && item.end_date !== undefined) {
        const dateTime = item.end_date + " " + item.end_time;
        return moment(dateTime).format("MMMM Do, h:mm A");
      }
    },
    modalClose() {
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
      // this.add_task()
    },
    hidePrioritySection() {
      this.priority_div = false;
    },
    hideTagSection() {
      this.tags_div = false;
    },
    getFlag(val, item) {
      this.task.priority = val;
      this.add_task();
    },
    tagCard() {
      this.tags_div = !this.tags_div;
    },
    addTag(e, item) {
      if (e.code === "Comma" || e.code === "Enter") {
        if (item && item.id) {
          this.task.task_tags.push({ tag: this.tag });
          this.tag = "";
          this.edittaskTags({
            id: this.task.id,
            task_tags: this.task.task_tags,
          });
        }
      }
    },
    removeTag(index, item) {
      item.task_tags.splice(index, 1);
      this.edittaskTags({
        id: this.task.id,
        task_tags: this.task.task_tags,
      });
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
        ref.alert(res.msg);
        //ref.init_data();
        // ref.$emit('TaskList', true)
        ref.$emit('taskUpdated', {
          id: this.task.id,
          stage_id: this.task.task_ladder_stage_id,
          fullTask: this.task
        });
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me("#task-details-modal", "hide");
      }
    },
    updateTaskLadder: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update_task_ladder");
      let jq = ref.jq();

      let obj = {
        id: this.task.id,
        task_ladder_id: this.task.task_ladder_id,
      };

      ref.wait_me("#task-details-modal");

      try {
        let res = await jq.post(url, obj);
        ref.alert(res.msg);
        ref.init_data();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me("#task-details-modal", "hide");
      }
    },
    add_task: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/add-task");
      let jq = ref.jq();

      try {
        let res = await jq.post(url, this.task);
        // this.timeline_id = res.data.timeline.id
        // ref.alert(res.msg);
      } catch (error) {}
    },
    editTaskDetails: async function (item, val) {
      let ref = this;
      let url = ref.apiUrl(
        "api/v1/client/ajax/update-task-name-description-comments"
      );
      let jq = ref.jq();
      let data = null;
      if (val === "task-name") {
        data = item.task_name;
      } else if (val === "description") {
        data = item.task_description;
      } else if (val === "comments") {
        data = item.comments;
      }
      let obj = {
        id: item.id,
        data_value: data,
        field_name: val,
      };
      try {
        let res = await jq.post(url, obj);
        this.tempData = res.data.task;
        ref.alert(res.msg);
      } catch (error) {}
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
    select_task_user(e, user, item) {
      if (e.target.checked === true) {
        this.task.task_users.push({ user_id: user.id });
      } else {
        this.task.task_users = this.task.task_users.filter((itm) => {
          return itm.user_id !== user.id;
        });
      }
      this.add_task();
    },
    addTaskDateTime: async function (obj) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-date-time");
      let jq = ref.jq();
      // console.log('temdata',this.task);
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        ref.alert(res.msg);
      } catch (error) {}
    },
    editTaskEmployee: async function (obj) {
      // console.log(obj);
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-employee");
      let jq = ref.jq();
      // console.log('temdata',this.item);
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        ref.alert(res.msg);
      } catch (error) {}
    },
    editTaskPriority: async function (obj) {
      // console.log(obj);
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-priority");
      let jq = ref.jq();
      // console.log('temdata',this.item);

      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        ref.alert(res.msg);
      } catch (err) {}
    },
    edittaskTags: async function (obj) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-tags");
      let jq = ref.jq();
      // console.log('temdata',this.item);
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.tempData = res.data.task;
        ref.alert(res.msg);
      } catch (error) {}
    },
    editTaskTimeTracking: async function (obj) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/update-task-time-tracking");
      let jq = ref.jq();
      // console.log('temdata',this.item);
      try {
        let res = await jq.post(url, obj);
        this.actionName = null;
        this.timeline_id = res.data.timeline.id;
        ref.alert(res.msg);
      } catch (error) {}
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

        //ref.alert(res.msg);
      } catch (error) {
        //ref.alert(ref.err_msg(error), 'error');
        console.log(error);
      }
    },
    update_task_timewatch: function () {
      let ref = this;

      let start_time = moment
        .utc(ref.info.task_timeline.track_date_time)
        .subtract(ref.info.task_timeline.total_seconds, "seconds")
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

      /*console.log(
                'H:', diff_in_hours%24, ' M:', diff_in_minutes%60, ' S:', ref.info.task_timewatch_counter
            );*/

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
    change_task_progress_status: async function (tStatus) {
      // console.log(tStatus);

      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/change_task_progress_status");

      let form_data = {
        task_id: ref.task_status.task_id,
        status: tStatus.id,
      };

      ref.wait_me(".card-job-applicant");

      try {
        // alert('ok');
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);

        ref.task_status.status = tStatus.id;
        ref.task_status.color = tStatus.color;
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".card-job-applicant", "hide");
      }
    },
    reset_task_status: function () {
      let ref = this;
      let cur_status = ref.task.progress_status;

      // console.log(ref.task);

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
  computed: {
    task_act_logs: function () {
      return this.task.activity_log.sort(function (a, b) {
        return b.id - a.id;
      });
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
      // console.log('task leader',this.list.ladder_stages);

      if (this.task.task_ladder_id && this.list.ladder_stages) {
        return this.list.ladder_stages.filter((row) => {
          return row.task_ladder_id == this.task.task_ladder_id;
        });
      } else if (this.list.ladder_stages) {
        return this.list.ladder_stages;
      } else return [];
    },
  },
  created: function () {
    this.setup_urls();
  },
  mounted() {
    if (this.task.task_comments.length) {
      let obj = this.task.task_comments.pop();
      this.task.comment_id = obj.id;
      this.task.comments = obj.comments;
    }

    // if (this.task.task_descriptions && this.task.task_descriptions.length) {
    //   let obj = this.task.task_descriptions.pop();
    //   this.task.description_id = obj.id;
    //   this.task.descriptions = obj.descriptions;
    // }


    this.tempData = this.clone_object(this.task);

    this.init_data();
    this.reset_task_status();
  },
  beforeDestroy() {
    //clearInterval(this.interval);
    clearInterval(this.interval);
  },
};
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
  
.modal-body {
  min-height: 400px !important;
  padding: 0.8rem !important;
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
.form-control {
  border: none !important;
}
.form-control:hover {
  border: 1px solid #d4d8dd !important;
}
.bg-white {
  height: 500px;
}
.user_icon {
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #aeacb0;
  margin-top: 2px !important;
  margin-right: 11.6rem;
}
.flag_icon {
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  /* box-shadow:  0 1px 10px #00000040; */
  border: 0.6px dashed #aeacb0;
  padding: 0.5em 0.5em;
  background: white;
  color: #aeacb0;
  margin-top: 2px !important;
  margin-right: 6.7rem;
}
.tags_icon {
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
.btn {
  padding: 5px 8px 5px 8px !important;
}
.text-size {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.2px;
  margin: 0 0 3px;
  color: #77777780;
  text-transform: uppercase;
}
.text-size-value {
  font-size: 10px;
  font-weight: 400;
  color: #777;
  padding: 2px 0;
}
.div-height {
  height: 392px;
  border-right: 1px solid #ddd;
  overflow-y: hidden;
  overflow: hidden;
  background: #fff;
  overflow-y: scroll !important;
}
.todo-font-size {
  font-size: 16px;
}
.vue-treeselect__control {
  width: 72% !important;
}
.user_div {
  width: 100%;
  min-height: 150px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 91%;
  right: 24%;
  z-index: 1111;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.user_row {
  position: relative;
  border-left: none;
  border-right: none;
  border-top: none;
  border-bottom: 1px solid #ddd !important;
}
.user_search {
  border: unset;
}
.profine_name {
  width: 25px;
  height: 25px;
  border-radius: 50px;
  padding: 7px 3px;
  margin-right: 5px;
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
  top: 28px;
  position: absolute;
  display: none;
}
.user_row:hover .user_remove_icon {
  display: block;
}

.priority-div {
  width: 21%;
  min-height: 30%;
  max-height: 100%;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 28%;
  right: 40%;
  z-index: 1111;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.tags-item {
  border-left: none;
  border-right: none;
  cursor: pointer;
  border-top: none;
  padding: 2px 0px 2px 0px !important;
  display: inline-flex;
}
.button_mt_4 {
  margin-top: 4px;
  margin-right: 10px;
}
.flag_icon {
  cursor: pointer;
  display: inline-block;
  border-radius: 60px;
  border: 0.6px dashed #aeacb0;
  padding: 0.5rem 0.5rem;
  background: white;
  color: #aeacb0;
  margin-top: 2px !important;
  margin-right: 10px;
}
.priority-text {
  margin-top: 7px;
}
.list-group-item:last-child {
  border-bottom: none !important;
}
.tags_div {
  width: 300px;
  min-height: 58px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 37px;
  left: 12px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.top-span {
  background: #fff;
  padding: 1px 8px 2px 8px;
  border-radius: 5px;
}
.fa-angle-right {
  font-size: 10px !important;
}
.task_input {
  width: 100%;
  padding: 0.7em !important;
  margin-top: 10px;
  box-sizing: border-box;
}
.upload-btn {
  position: absolute;
  right: 14px;
  top: 25px;
  padding: 2px 5px 2px 5px !important;
}
.start-btn {
  font-size: 12px !important;
  color: #67cb45 !important;
}
.stop-btn {
  font-size: 12px !important;
  color: #fd7179 !important;
}
.file-input {
  height: 30px !important;
  padding: 3px 0px 0px 5px !important;
}
.col-md-4-width {
  width: 29% !important;
}
.margin-top {
  margin-top: -6px;
}
.font-size {
  font-size: 12px;
}
.file-div {
  position: relative;
}
.file-remove {
  position: absolute;
}
.calendar-div {
  width: 100%;
  height: 277px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  top: 60%;
  right: 0%;
  z-index: 1111;
  float: right;
  box-shadow: 0 1px 10px #00000040;
}
.log-div {
  height: 392px;
  overflow: hidden;
  overflow-y: scroll;
  background: #fff;
}
.cursor {
  cursor: pointer;
}

.profile_name {
  position: relative;
  width: 25px;
  height: 25px;
  border-radius: 50px;
  padding: 7px 3px;
  margin-right: 5px;
  border: 0.6px dashed #aeacb0;
  padding: 0 5px 0 5px;
  background: white;
  /* display: block; */
  color: #ddd;
}
.user-add {
  position: absolute;
  right: 3px;
  top: 13px;
  font-size: 6px;
  background: #979797;
  border-radius: 20px;
  padding: 2px;
}
</style>
