<template>
  <section>
    <main-layout class="wait-me">
      <div class="breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600 pl-2"
          >Task<i class="bx bxs-right-arrow-alt"></i
        ></span>
        <span class="text-dark">Projects</span>
      </div>
      <div class="card mb-2" style="background-color: #efefef">
        <div class="card-body">
          <div class="row">
            <div class="form-group ladder-input-group m-0">
              <input
                type="text"
                class="form-control ladder-input"
                v-model="ladder.ladder_name"
                placeholder="Enter Project Name"
              />
              <i
                class="fa fa-clipboard board-icon"
                @click="visibleStage()"
                v-tooltip="'Add Project Stage'"
              ></i>
              <i class="fa fa-times cancle-icon" v-tooltip="'Reset'"></i>
              <button
                type="button"
                @click="addLadder(null)"
                class="btn btn-label-secondary submit-btn"
                v-tooltip="'Submit'"
              >
                Save
              </button>
            </div>
            <div
              v-if="visibleStageCard"
              class="stage-card"
              v-click-outside="hideSection"
            >
              <project-stage :ladder="ladder" />
            </div>
          </div>
        </div>
      </div>
      <div class="card" style="background-color: #efefef; padding: 20px">
        <div class="table-responsive text-nowrap">
          <table class="table table-sm table-hover" style="margin-bottom: 20px">
            <thead class="table-light">
              <tr>
                <th>SL</th>
                <th>Project Name</th>
                <th class="text-center">Users</th>
                <th class="text-center">Created</th>
                <th class="text-center">Pending</th>
                <th class="text-center">Ongoing</th>
                <th class="text-center">Completed</th>
                <th class="text-center">Actions</th>
              </tr>
            </thead>
            <tbody class="table-border-bottom-0">
              <tr v-if="list === null">
                <td class="text-center text-warning" colspan="7">
                  Loading data...
                </td>
              </tr>
              <tr v-else-if="list && !list.length">
                <td class="text-center text-danger" colspan="7">
                  Found no data
                </td>
              </tr>

              <tr v-else v-for="(item, index) in list" :key="index">
                <td>
                  <span class="d-font-size">
                    {{ index + 1 }}
                  </span>
                </td>
                <td>
                  <router-link
                    class="ladder-link d-font-size"
                    :to="`/tasks/list/${hash_id(item.id)}`"
                  >
                    {{ item.ladder_name }}
                  </router-link>
                </td>
                <td class="text-left">
                  <template v-for="(item, item_index) in item.ladder_users">
                    <img
                      v-if="cn(item, 'user.avatar.exists')"
                      class="task-avater"
                      :src="item.user.avatar.url"
                      v-tooltip="cn(item, 'user.name', 'User photo')"
                      :key="'image' + item_index"
                    />

                    <div
                      v-else-if="cn(item, 'user.avatar', null)"
                      class="task-users-initials"
                      v-tooltip="cn(item, 'user.name', 'N/A')"
                      :key="item_index"
                    >
                      {{ cn(item, "user.avatar.ni", "N/A") }}
                    </div>
                  </template>
                  <span
                    v-tooltip="'Assign Project User'"
                    @click="addLadderUser(item, index)"
                    class="profile_name hand"
                  >
                    <i class="fa fa-plus user-add"></i>
                    <i
                      class="fa fa-user"
                      style="font-size: 13px; color: #aeacb0"
                    ></i>
                  </span>
                </td>
                <td class="text-center">
                  <small
                    class="rounded-pill bg-primary px-2 py-0 text-white"
                    v-if="cn(item, 'ladder_tasks.length', null)"
                  >
                    {{ item.ladder_tasks.length }}
                  </small>
                </td>
                <td class="text-center">
                  <small
                    class="rounded-pill bg-warning px-2 py-0 text-white"
                    v-if="item.ladder_stages_pending"
                  >
                    {{ item.ladder_stages_pending.tasks_count }}
                  </small>
                </td>
                <td class="text-center">
                  <small class="rounded-pill bg-info px-2 py-0 text-white">
                    {{ countOngoingTask2(item) }}
                  </small>
                </td>

                <td class="text-center">
                  <small
                    class="rounded-pill bg-label-primary px-2 py-0 text-white"
                    v-if="item.ladder_stages_complete"
                  >
                    {{ item.ladder_stages_complete.tasks_count }}
                  </small>
                </td>

                <td class="text-center">
                  <div class="icon-hover" @click="mLadder(item)">
                      <i class="fa fa-plus text-dark"></i>
                  </div>
                  <div class="icon-hover" @click="downloadTaskListExcelReport(item)">
                      <i class="fa fa-cloud-download text-success"></i>
                  </div>
                  <div class="icon-hover" v-if="hasPermission(item, 'can_edit')" @click="editLadder(item)">
                      <i class="fa fa-edit text-info"></i>
                  </div>
                  <div class="icon-hover" v-if="hasPermission(item, 'can_view_sensitive')" @click="archiveLadder(item)">
                      <i class="fa fa-archive text-warning"></i>
                  </div>
                  <div class="icon-hover"  v-if="hasPermission(item, 'can_view_sensitive') && item.status === 'Inactive'"  @click="deleteLadder(item)">
                      <i class="fa fa-trash-o text-danger"></i>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

         <div class="col-sm-12 mb-3">
              <div class="row">
                <div class="col-md-6 col-12 oms-mc">
                  <div class="dataTables_info table-number-of-row">{{ pagination_str(listPagi) }}</div>
                </div>
                <div class="col-md-6 col-12 oms-mc oms-mt-2 oms-md-2">
                  <b-pagination v-if="listPagi" size="sm oms-pagination" v-model="listPagi.current_page" pills
                  :per-page="listPagi.per_page" :total-rows="listPagi.total" @input="getLadderInitData">
                  </b-pagination>
                </div>
              </div>
            </div>
      </div>
      <edit-ladder
        v-if="editModal"
        :item="editItem"
        @modalClose="modalClose"
        @addLadder="addLadder"
      />

      <add-ladder-milestion
        v-if="mModal"
        :items="mItem"
        @modalClose="modalClose"
        @addMilestone="addMilestone"
      />

      <b-modal
        ref="sample_modal"
        :title="ladder.ladder_name"
        size="md"
        centered
        scrollable
        hide-footer
      >
        <project-wise-user
          v-if="ladderUserListModal"
          :ladder_info="item_index"
          @getLadderInfos="getLadderInfos"
        />
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import MainLayout from "../Partials/MainLayout.vue";
import ProjectStage from "./ProjectStage.vue";
import EditLadder from "./EditLadder.vue";
import AddLadderMilestion from "./AddLadderMilestion.vue";
import ListLadderMilestion from "./ListLadderMilestion.vue";
import UpdateStatusMilestion from "./UpdateStatusMilestion.vue";
import ProjectWiseUser from "./ProjectWiseUser.vue";
import Swal from "sweetalert2";
import Hashids from "hashids";

export default {
  components: {
    MainLayout,
    ProjectStage,
    EditLadder,
    Treeselect,
    ProjectWiseUser,
    AddLadderMilestion,
    ListLadderMilestion,
    UpdateStatusMilestion
  },
  data() {
    return {
      visibleStageCard: false,
      boardModal: false,
      ledderBoard: null,
      editModal: false,
      permissionModal: false,
      permissionItem: null,
      mModal: false,
      editItem: null,
      mItem: null,
      ladderMilestone: [],
      times: [],
      users: null,
      list: null,
      listPagi: null,
      statusItem:null,
      statusModal:false,
      ladder: {
        ladder_name: "",
        ladder_stages: [
          {
            stage: "",
          },
        ],
      },
      download_url: "#",
      ladderUserList: [],
      ladderUserListShow: false,
      ladderUserListModal: false,
      item_index: null,
    };
  },
  computed: {
    ladderStatusList: function () {
      const ladderStatuses = this.getStatuseByGroupCode("ladder_access_types");
      if (ladderStatuses && ladderStatuses.length) {
        return ladderStatuses.map((item) => {
          return {
            id: item.id,
            label: item.name,
          };
        });
      } else {
        return [];
      }
    },
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    this.getLadderInitData();
  },
  methods: {
    hasPermission(ladderItem, permission) {
      if (this.auth_user.user_type === 'super_admin' || this.auth_user.user_type === 'system_admin') return true;
      if (!ladderItem || !ladderItem.ladder_users) return false;
      const currentUser = ladderItem.ladder_users.find(u => u.user_id === this.auth_user.id);
      if (!currentUser) return true;
      // if permission field is null, skip check (default true)
      if (currentUser[permission] === null || currentUser[permission] === undefined) {
        return true;
      }
      if (currentUser[permission] === 0) {
        return false;
      }

      if (currentUser[permission] === 1) {
        return true;
      }
    },
    countPendingTask(item) {
      let count = 0;
      if (item.ladder_tasks.length > 0) {
        item.ladder_tasks.forEach((ele) => {
          if (ele.progress_status === "Pending" || !ele.progress_status) {
            count += 1;
          }
        });
      }
      if (count === 0) {
        item.createdTask = 0;
      }
      return count;
    },
    countOngoingTask(item) {
      let count = 0;
      if (item.ladder_tasks.length > 0) {
        item.ladder_tasks.forEach((ele) => {
          if (ele.progress_status === "Ongoing") {
            count += 1;
          }
        });
      }
      return count;
    },
    countOngoingTask2(item) {
      let count = 0;
      item.ladder_stages_middle.forEach((it, index) => {
        if (index != 0 && index < item.ladder_stages_middle.length - 1) {
          count += it.tasks_count;
        }
      });

      return count;
    },

    countOngoingTask3(item) {
      let count = 0;
      item.ladder_stages_middle.forEach((it, index) => {
        if (index == item.ladder_stages_middle.length - 1) {
          count += it.tasks_count;
        }
      });

      return count;
    },

    countCompletedTask(item) {
      let count = 0;
      if (item.ladder_tasks.length > 0) {
        item.ladder_tasks.forEach((ele) => {
          if (ele.progress_status === "Completed") {
            count += 1;
          }
        });
      }
      return count;
    },
    editLadder(item) {
      this.editModal = true;
      this.editItem = item;
    },
    archiveLadder: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Move to Archive?",
          text: `Project/Ladder: ${item.ladder_name || item.name || 'This item'}`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, archive it",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.ladderArchiveConfirmed(item);
          }
        });
    },
    ladderArchiveConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/archive_ladder");
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        // ref.alert(res.msg);
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getLadderInitData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
      }
    },
    mLadder(item) {
      this.mModal = true;
      this.mItem = item;
      
    },

    modalClose() {
      this.editModal = false;
      this.mModal = false;
    },
    visibleStage() {
      this.visibleStageCard = !this.visibleStageCard;
    },
    hideSection() {
      this.visibleStageCard = false;
    },
    addLadderUser(item, index) {
      var ref = this;
      if (ref.$refs.sample_modal) {
        ref.ladderUserListModal = true;
        ref.$refs.sample_modal.show();
      }
      ref.item_index = ref.list[index];
      ref.ladder.ladder_name = ref.item_index.ladder_name;
    },
    getLadderInfos: function () {
      this.getLadderInitData();
    },
    getLadderInitData: async function (page=1) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/ladder-init-data");
      let jq = ref.jq();
      let qstr={page: page};

      ref.wait_me(".wait-me");
      try {
        let res = await jq.get(url, qstr);
        this.list = res.data.ladders.data;
        this.listPagi = res.data.ladders;
        this.users = res.data.users;
        res.data.times.map((item) => {
          if (parseInt(item.id) >= 9 && parseInt(item.id) < 22) {
            this.times.push({
              id: item.id,
              label: item.label,
            });
          }
        });
        this.times.splice(this.times.length - 3, 3);
      } catch (error) {}
      finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    downloadTaskListExcelReport: function (item) {
      var ref = this;
      var jq = this.jq();
      var hash_ids = new Hashids("sams_pay_export_hash_salt", 30);
      var company_id = ref.auth_user.company_id;
      let download_url = ref.apiUrl(
        "download/download_task_list_report/" + hash_ids.encode(company_id)
      );
      const params = {
        auth_id: ref.auth_user.id,
        id: item.id,
      };
      var params_query = jq.param(params);
      download_url += "?" + params_query;
      window.location.href = download_url;
    },

    addLadder: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/add_task_ladder");
      let jq = ref.jq();
      if (item) {
        this.ladder = item;
      }

      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, this.ladder);
        this.ladder.ladder_name = "";
        this.ladder.ladder_stages = [
          {
            stage: "",
          },
        ];
        this.ladderBoard = res.data.ladder;
        this.boardModal = true;
        this.getLadderInitData();
        this.editModal = false;
        ref.alert(res.msg);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    addMilestone: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/add_task_ladder_milestone");
      let jq = ref.jq();

      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, item);
        ref.alert(res.msg);
        ref.mModal = false;
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },

  

    deleteLadder: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Are you sure to delete?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.ladderDeleteConfirmed(item);
          }
        });
    },
    ladderDeleteConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/delete_task_ladder");
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        // ref.alert(res.msg);
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getLadderInitData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
      }
    },

    
    changeStatus: async function (id, val) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/change-task-ladder-status");
      let jq = ref.jq();
      let obj = {
        id: id,
        status: val,
      };
      ref.wait_me(".wait-me");
      try {
        let res = await jq.post(url, obj);
        this.getLadderInitData();
        ref.alert(res.msg);
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },

   

  },
};
</script>

<style scoped>
.table-border-bottom-0 > tr > td {
  padding: 0px 0px 0px 10px !important;
  line-height: 2;
}
.table > thead > tr > th {
  padding: 5px 0 5px 10px !important;
}
.ladder-input {
  position: relative;
  padding: 1.1rem !important;
}
.ladder-input-group {
  position: relative;
}
.submit-btn {
  position: absolute;
  right: 4%;
  top: 25%;
  padding: 0 5px 0px 5px;
  font-size: 12px;
}
.board-icon {
  position: absolute;
  right: 8%;
  top: 20%;
  font-size: 12px;
  border: 1px dashed #aeacb0;
  padding: 4px 5px 4px 5px;
  border-radius: 20px;
  cursor: pointer;
}
.cancle-icon {
  position: absolute;
  right: 2%;
  top: 30%;
  font-size: 15px;
  cursor: pointer;
}
.stage-card {
  position: absolute;
  right: 9%;
  top: 65%;
  width: 30%;
  padding: 0;
  z-index: 1000;
}
.fa-thumbtack {
  font-size: 12px !important;
}
.fa-list {
  font-size: 12px !important;
}
.dropdown-item {
  padding: 0 0 0px 9px !important;
}
.status-dropdown {
  position: absolute;
  min-height: 70px;
  top: 22%;
  right: 20%;
  background: #fff;
  z-index: 1000;
  padding: 0;
  box-shadow: 0 1px 10px #00000040;
}
.list-group-item {
  padding: 0px 7px 2px 7px !important;
  cursor: pointer;
}
.list-group {
  /* padding: 0 !important; */
}
.ladder-link {
  text-decoration: none;
}
.ladder-link:hover {
  color: purple;
}

.task-users-initials {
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
.user-add[data-v-2579a290] {
  position: absolute;
  right: 3px;
  top: 13px;
  font-size: 6px;
  background: #979797;
  border-radius: 20px;
  padding: 2px;
}
.vue-treeselect__multi-value {
  overflow-x: auto !important;
}
</style>
