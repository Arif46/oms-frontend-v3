<template>
  <section class="wait-me">
    <!-- Create Task Row -->
    <div class="row mb-3">
      <div class="form-group task-input">
        <input type="text" class="form-control input-padding" v-model="task.task_name" placeholder="Create New Task">

        <div class="btn-icon">
          <input type="text" class="form-control form-control-sm mr-2" placeholder="Weight Value" v-model="task.weight" style="width: 124px;" />
          <i class="fa fa-tags icon-style" v-tooltip="'Edit Tags'" @click="tag_div = !tag_div"></i>
          <i class="fa fa-user icon-style" v-tooltip="'User'" @click="user_div = !user_div"></i>
          <i class="fa fa-calendar-check icon-style" v-tooltip="'Set Start & End Date'" @click="calendar_div = !calendar_div"></i>
          <i :class="task.priority === 1 ? 'text-warning' : task.priority === 2 ? 'text-primary' : task.priority === 3 ? 'text-info' : task.priority === 4 ? 'text-light' : ''" class="fa fa-flag icon-style" v-tooltip="'Set priority'" @click="priority_div = !priority_div"></i>
          <span @click="addTask()" class="badge bg-secondary button-save">Save</span>
          <i class="fa fa-times cancle-icon" @click="reset_forms()" v-tooltip="'Reset'" aria-hidden="true"></i>
        </div>

        <tag-component class="tag-div" v-if="tag_div" :task="task" v-click-outside="hideSection" />
        <assign-users class="user-div" v-if="user_div" :task="task" :users="users" v-click-outside="hideSection" @users-updated="update_task_users" />
        <calendar-component class="calendar-div" v-if="calendar_div" @endTime="getEndTime" :task="task" :times="times" v-click-outside="hideSection" />
        <priority-component class="priority-div" v-if="priority_div" :task="task" v-click-outside="hideSection" />
      </div>
    </div>

    <!-- Stage Controls -->
    <div class="row mb-2" v-if="can_modify">
      <div class="col text-right">
        <button class="btn btn-label-secondary btn-sm" @click="addStage">
          <i class="fa fa-plus"></i> Add Stage
        </button>
      </div>
    </div>

    <!-- Board -->
    <div class="scrolling-wrapper d-flex flex-row flex-nowrap" v-if="ladder && ladder.ladder_stages.length > 0">
      <div class="col-3 mb-3" v-for="(item, index) in ladder.ladder_stages" :key="index">
      <!-- <div class="col-3 mb-3" v-for="item in ladder.ladder_stages" :key="item.id"> -->
        <div class="card">
          <div class="card-header stage-header">
            <span>{{ item.stage }}</span>

            <span class="pull-right header-actions">
              <!-- Optional: download only for Role -->
              <a v-if="item.stage == 'Role'" :href="download_url" download v-tooltip="'Download to excel'" class="me-1">
                <i class="fa fa-cloud-download text-info font-size-18 icon-hover" aria-hidden="true"></i>
              </a>

              <i v-if="can_modify" class="fa fa-pencil stage-icon" v-tooltip="'Edit Stage'" @click.stop="editStage(item)"></i>

              <i v-if="can_modify" class="fa fa-trash stage-icon"
                 :class="{ disabled: hasTasks(item) }"
                 v-tooltip="hasTasks(item) ? 'Cannot delete: stage has tasks' : 'Delete Stage'"
                 @click.stop="maybeDeleteStage(item)"></i>
            </span>
          </div>

          <div class="card-body">
            <draggable :list="item.tasks" group="tasks" @change="changeTaskStage($event, item)">
              <TransitionGroup tag="div" name="slide">
                <!-- <div class="card task-item mb-2" v-for="(element, i) in item.tasks" :key="i" @click="taskDetails(element.id)">
                  <i class="fa fa-thumbtack mr-1"></i>
                  <span class="task-font-size">{{ element.task_name }}</span> 
                </div> -->
                <div class="card task-item mb-2 p-2"
                  v-for="(element, i) in item.tasks"
                  :key="i"
                  @click="taskDetails(element.id)">

                <!-- Task Name -->
                <div class="task-title">
                  <i class="fa fa-thumbtack mr-1 text-secondary"></i>
                  <span class="task-font-size">
                    {{ capitalizeFirst(element.task_name) }}
                  </span>
                </div>

                <!-- Deadline Line -->
                <div class="task-deadline-line">
                  Deadline: {{ dDate(element.end_time) }}
                </div>

              </div>
              </TransitionGroup>
            </draggable>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import MainLayout from "../Partials/MainLayout.vue";
import CalendarComponent from "../Task/Calendar.vue";
import TagComponent from "../Task/Tag.vue";
import AssignUsers from "../Task/AssignUsers.vue";
import PriorityComponent from "../Task/Priority.vue";
import draggable from "vuedraggable";
import Hashids from "hashids";
import Swal from "sweetalert2";

export default {
  name: "TaskBoard",
  components: {
    MainLayout,
    Treeselect,
    CalendarComponent,
    TagComponent,
    AssignUsers,
    PriorityComponent,
    draggable,
  },
  data() {
    return {
      endTime: false,
      calendar_div: false,
      tag_div: false,
      user_div: false,
      priority_div: false,
      ladder: null,
      times: [],
      users: [],
      ladderViewList: [
        { id: 1, label: "Card View" },
        { id: 2, label: "List View" },
      ],
      ladder_view: 1,
      task: {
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
        weight: "",
      },
      config: {
        inline: true,
        minDate: null,
      },
      download_url: "#",
      ladder_user_permission: {},
      can_modify: false,
    };
  },
  methods: {
    capitalizeFirst(text) {
      if (!text) return '';
      return text.charAt(0).toUpperCase() + text.slice(1);
    },
    hasPermission() {
      // check login user type
      if (this.auth_user.user_type === "system_admin" || this.auth_user.user_type === "super_admin") {
        this.can_modify = true;
      }

      // check ladder user permission
      if (this.ladder_user_permission && (this.ladder_user_permission.can_update_stage === 1 || this.ladder_user_permission.can_update_stage === null)) {
        this.can_modify = true;
      }

    },


    // ---------- Stage helpers ----------
    hasTasks(stage) {
      return stage && stage.tasks && stage.tasks.length > 0;
    },

    async addStage() {
      const { value: name } = await Swal.fire({
        title: "Add Stage",
        input: "text",
        inputLabel: "Stage name",
        inputPlaceholder: "Enter stage name",
        showCancelButton: true,
        confirmButtonText: "Add",
        inputValidator: (v) => (!v ? "Stage name is required" : null),
      });
      if (!name) return;

      let ref = this;
      let jq = ref.jq();
      try {
        ref.wait_me(".wait-me");
        const payload = {
          task_ladder_id: ref.ladder.id,
          stage: name,
        };
        const res = await jq.post(ref.apiUrl("api/v1/client/ajax/store_update_ladder_stage"), payload);
        ref.alert(res.msg);
        await this.getInitData();
      } catch (e) {
        this.alert(this.err_msg(e), "error");
      } finally {
        this.wait_me(".wait-me", "hide");
      }
    },

    async editStage(stage) {
      const { value: name } = await Swal.fire({
        title: "Edit Stage",
        input: "text",
        inputLabel: "Stage name",
        inputValue: stage.stage,
        showCancelButton: true,
        confirmButtonText: "Update",
        inputValidator: (v) => (!v ? "Stage name is required" : null),
      });
      if (!name || name === stage.stage) return;

      let ref = this;
      let jq = ref.jq();
      try {
        ref.wait_me(".wait-me");
        const payload = {
          id: stage.id,
          stage: name,
        };
        const res = await jq.post(ref.apiUrl("api/v1/client/ajax/store_update_ladder_stage"), payload);
        ref.alert(res.msg);
        await this.getInitData();
      } catch (e) {
        this.alert(this.err_msg(e), "error");
      } finally {
        this.wait_me(".wait-me", "hide");
      }
    },

    async maybeDeleteStage(stage) {
      if (this.hasTasks(stage)) {
        return this.alert("This stage has tasks. Move or remove tasks before deleting.", "error");
      }
      const res = await Swal.fire({
        title: "Delete Stage?",
        text: "This cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete",
        cancelButtonText: "No",
        customClass: { confirmButton: "btn btn-danger ml-3", cancelButton: "btn btn-secondary" },
        buttonsStyling: false,
      });
      if (!res.isConfirmed) return;

      let ref = this;
      let jq = ref.jq();
      try {
        ref.wait_me(".wait-me");
        const payload = { id: stage.id };
        const r = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_ladder_stage"), payload);
        ref.alert(r.msg);
        await this.getInitData();
      } catch (e) {
        this.alert(this.err_msg(e), "error");
      } finally {
        this.wait_me(".wait-me", "hide");
      }
    },

    // ---------- Existing board logic ----------
    taskDetails(id) {
      this.$emit("showModal", { id: id, name: "details" });
    },
    updateLocalTask(data) {
      // 1️⃣ Remove task from all stages
      this.ladder.ladder_stages.forEach(stage => {
        stage.tasks = stage.tasks.filter(
          task => task.id !== data.id
        )
      })

      // 2️⃣ Find target stage
      let targetStage = this.ladder.ladder_stages.find(
        stage => stage.id == data.stage_id
      )

      if (targetStage && data.fullTask) {
        targetStage.tasks.push(data.fullTask)
      }

    },
    changeLadderView(item) {
      if (item === 1) {
        this.$router.push({ name: "TaskBoard", params: { id: this.$route.params.id } });
      } else {
        this.$router.push({ name: "TaskList", params: { id: this.$route.params.id } });
      }
    },
    async changeTaskStage(e, item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/change_task_stage");
      let jq = ref.jq();
      let obj = null;

      if (e.added != undefined && e.added.element != undefined) {
        obj = { id: e.added.element.id, task_ladder_stage_id: item.id };
      }
      try {
        if (obj) {
          let res = await jq.post(url, obj);
          this.$emit("TaskList", true);
          ref.alert(res.msg);
        }
      } catch (error) {
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    modalClose() {
      this.$emit("modalClose", true);
    },
    getEndTime(time) {
      this.endTime = time;
    },
    hideSection() {
      this.user_div = false;
      this.tag_div = false;
      this.calendar_div = false;
      this.priority_div = false;
    },
    async addTask() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/add_task");
      let jq = ref.jq();
      ref.task.task_ladder_id = ref.ladder.id;
      ref.task.task_ladder_stage_id = ref.ladder.ladder_stages[0].id;
      if (ref.endTime) ref.task.end_time = ref.endTime;

      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, ref.task);
        ref.reset_forms();
        ref.ladder = res.data.ladder;
        ref.$emit("TaskList", true);
        ref.alert(res.msg);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    async getInitData() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/ladder-task-board-init-data");
      let jq = ref.jq();
      let qstr = { id: this.$route.params.id };

      ref.wait_me(".wait-me");
      try {
        let res = await jq.get(url, qstr);
        this.ladder = res.data.ladder;
        // this.users = res.data.users;
        this.users = res.data.ladder_user_list;
        this.ladder_user_permission = res.data.ladder_user_permission;

        // times 9-21, trim last 3
        this.times = [];
        res.data.times.map((item) => {
          if (parseInt(item.id) >= 9 && parseInt(item.id) < 22) {
            this.times.push({ id: item.id, label: item.label });
          }
        });
        this.times.splice(this.times.length - 3, 3);
      } catch (error) {
      }
      finally {
        this.gen_download_url();
        this.hasPermission();
        ref.wait_me(".wait-me", "hide");
      }
    },
    gen_download_url: function () {
      var ref = this;
      var jq = this.jq();
      var hash_ids = new Hashids("sams_pay_export_hash_salt", 30);
      var company_id = ref.auth_user.company_id;
      this.download_url = ref.apiUrl("download/download_task_list_report/" + hash_ids.encode(company_id));
      const params = {
        auth_id: ref.auth_user.id,
        id: this.hash_id(this.$route.params.id, false)[0],
      };
      var params_query = jq.param(params);
      this.download_url += "?" + params_query;
    },
    get_hash_id() {
      this.$router.push({ name: "TaskList", params: { id: this.$route.params.id } });
    },
    update_task_users: function (ev) {
      this.task.task_users = ev.map((row) => ({ task_id: "", user_id: row }));
    },
    reset_forms: function () {
      let ref = this;
      ref.task.task_name = "";
      ref.task.priority = "";
      ref.task.start_date = null;
      ref.task.start_time = null;
      ref.task.end_date = null;
      ref.task.end_time = null;
      ref.task.task_users = [];
      ref.task.task_tags = [];
      ref.task.weight = "";
    },
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    if (this.$route.params.id != undefined) {
      this.getInitData();
    }
  },
};
</script>

<style scoped>
.modal-body {
  min-height: 200px !important;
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
.bg-body {
  background: #fff !important;
}
.title-style {
  margin-top: -1%;
  margin-bottom: 0.5%;
}
.card-header {
  border-bottom: 1px solid #ddd;
  padding: 5px 8px;
  text-align: center;
  text-transform: capitalize;
  background: #13426c !important;
  color: #fff;
  font-size: 16px;
  position: relative;
}
.card-body {
  padding: 10px !important;
  background: #fff5ee;
  min-height: 100px;
}
.stage-header .header-actions {
  position: absolute;
  right: 8px;
  top: 6px;
}
.stage-icon {
  cursor: pointer;
  margin-left: 8px;
  font-size: 14px;
  opacity: 0.9;
}
.stage-icon.disabled {
  opacity: 0.35;
  pointer-events: none;
}
.fa-star {
  font-size: 12px;
  margin-right: 5px;
}
.task-font-size {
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
.cancle-icon {
  font-size: 18px;
  cursor: pointer;
}
.task-input {
  position: relative;
}
.btn-icon {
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
.calendar-div {
  width: 40%;
  height: 277px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 1%;
  z-index: 1111;
  float: right;
  box-shadow: 0 1px 10px #00000040;
}
.tag-div {
  width: 29%;
  min-height: 45%;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 1%;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.user-div {
  width: 25%;
  min-height: 150px;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 13px;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.priority-div {
  width: 10%;
  min-height: 58%;
  padding: 0.5rem;
  background-color: white;
  border-radius: 5px;
  position: absolute;
  right: 8%;
  z-index: 1111;
  float: right;
  overflow-x: auto;
  box-shadow: 0 1px 10px #00000040;
}
.fa-thumbtack {
  font-size: 12px;
}
.task-item {
  display: flow-root;
  padding: 3%;
  cursor: pointer;
}
.ladder-width {
  width: 46% !important;
  margin-left: 29%;
}
.input-padding {
  padding: 1.1rem !important;
}
.row-fluid {
  white-space: nowrap;
}
.row-fluid .col-md-3 {
  display: inline-block;
}
.scrolling-wrapper {
  overflow-x: auto;
}
.task-title {
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 4px;
}

.task-deadline-line {
  font-size: 12px;
  color: #6c757d;      /* soft gray */
  font-weight: 500;
}
</style>
