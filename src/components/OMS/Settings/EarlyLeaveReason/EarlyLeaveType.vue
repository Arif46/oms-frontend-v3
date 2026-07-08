<template>
  <div class="col-md-6 card-body">
    <div style="display: flex; justify-content: space-between;margin-left: -18px;">
      <div class="form-group col-md-6">
        <input
          type="text"
          id="leave_name"
          name="leave_name"
          class="form-control"
          placeholder="Leave Name"
          v-model="earlyLeaveReason.name"
        />
      </div>

      <div class="col-md-6">
        
        <button
          class="btn btn-label-secondary btn-sm"
          style="height: 35px; margin-right: 13px; margin-top: -5px"
          @click="storeData()"
        >
          <i class="fa fa-plus"></i>
          Add New
        </button>
      </div>
    </div>

    <div class="text-nowrap wait_me_list_data">
      <table class="table" style="background:#fff;border-radius:15px">
        <thead class="table-light">
          <tr >
            <th style="color:#fff!important">SL.</th>
            <th style="color:#fff!important">Leave Type</th>
            <th style="color:#fff!important">Status</th>
            <th class="text-center" style="color:#fff!important">Actions</th>
          </tr>
        </thead>
        <tbody
          class="table-border-bottom-0 d-font-size"
          v-if="listData && listData.length > 0"
        >
          <tr v-for="(item, index) in listData" :key="index">
            <td>{{ index + 1 }}</td>
            <td>{{ item.name }}</td>
            <td>
              <b-form-checkbox
                v-model="item.active_status"
                v-on:change="activeStatusChange(item)"
                :id="'switch1-' + item.id"
                class="custom-control-success"
                name="check-button"
                switch
              />
            </td>
            <td class="text-center">
              <button
                class="btn btn-sm btn-icon"
                @click="leaveTypeM(item)"
                v-b-toggle.sidebar-backdrop
              >
                <i class="bx bx-edit"></i>
              </button>
              <button
                class="btn btn-sm btn-icon delete-record text-danger"
                @click="deleteData(item)"
              >
                <i class="bx bx-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
        <tbody v-else class="table-border-bottom-0">
          <tr>
            <th colspan="5" class="text-center">
              <span v-if="listData === null">Processing...</span>
              <span v-else class="text-danger">
                <i class="fa fa-exclamation-triangle"></i>
                Found no data.
              </span>
            </th>
          </tr>
        </tbody>
      </table>
    </div>

    <b-modal size="md" ref="leaveType">
      <template #modal-title>
        <span class="text-uclan">Update Leave Type</span>
      </template>

      <div class="form-group">
        <label for="Leave Type Name">Leave Type Name</label>
        <input
          type="text"
          name="leave_name"
          id="group_name"
          class="form-control"
          v-model="earlyLeaveReason.name"
          placeholder="Enter Leave Name"
        />
      </div>

      <template #modal-footer>
        <button
          type="button"
          class="btn btn-danger waves-effect waves-float waves-light"
          v-on:click="modalCloseOne()"
        >
          Close
        </button>
        <button
          type="button"
          class="btn btn-success waves-effect waves-float waves-light"
          v-on:click.self="updatedData()"
        >
          Update
        </button>
      </template>
    </b-modal>
  </div>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import { BFormCheckbox } from "bootstrap-vue";
import SidebarModal from "../../SidebarModal.vue";

export default {
  name: "EarlyLeaveType",
  metaInfo: {
    titleTemplate: "%s | Early Leave Reasons",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    SidebarModal,
  },
  data() {
    return {
      showBackdrop: true,
      landscape: false,
      listTreeViewMode: true,
      listData: null,
      listPaginationData: null,
      jobVacancyId: "",
      configs: {
        // minDate: 'today'
        dateFormat: "M Y",
      },
      flag: {
        show_new_role_form: false,
      },
      earlyLeaveReason: {
        id: "",
        name: "",
      },
    };
  },
  computed: {},
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    this.getListData();
  },
  methods: {
     leaveTypeM: function (data) {
      this.earlyLeaveReason.name = data.name;
      this.earlyLeaveReason.id = data.id;
      this.$refs.leaveType.show();
    },
    modalCloseOne(){
      this.$refs.leaveType.hide();
      this.earlyLeaveReason.name = ''
    },
    searchData() {
      this.getListData();
    },
    resetForm() {
      this.earlyLeaveReason = {
        id: "",
        reason: "",
      };
    },
    toggleSidebar() {
      this.showBackdrop = !this.showBackdrop;
    },
    openSidebarModal() {
      this.resetForm();
      this.toggleSidebar();
      // this.$refs.sidebarModal.show()
    },
    hideSidebarAddOrUpdateModal() {
      this.resetForm();
      // this.$refs.sidebarModal.hide()
      this.$bvModal.hide("sidebarModal");
      // this.$refs['sidebarModal'].hide()
    },
    // editData(item) {
    //   this.openSidebarModal();
    //   this.earlyLeaveReason = JSON.parse(JSON.stringify(item));
    // },
    getListData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_leave_type_list");
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);
        if (res.data.list.length) {
          this.listData = res.data.list.map((item) => {
            item.active_status = item.active_status ? true : false;
            return Object.assign(item);
          });
        }
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    storeData: async function () {
      let ref = this;
      let jq = ref.jq();

      ref.wait_me(".sidebar-wait-me");

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/store_leave_type_data"),
          this.earlyLeaveReason
        );

        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
        this.hideSidebarAddOrUpdateModal();
        this.getCommonDropdownList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".sidebar-wait-me", "hide");
      }
    },
    updatedData: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/update_leave_type_data"),
          this.earlyLeaveReason
        );
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
        this.$refs.leaveType.hide();
         this.earlyLeaveReason.name = '';
        this.hideSidebarAddOrUpdateModal();
        this.getCommonDropdownList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    deleteData: async function (item) {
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
            this.deleteDataConfirmed(item);
          }
        });
    },
    deleteDataConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/delete_leave_type_data");
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
        this.getCommonDropdownList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    activeStatusChange: async function (item) {
      let ref = this;
      let jq = ref.jq();

      try {
        const params = { id: item.id };
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/leave_type_active_status_change"),
          params
        );
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
        this.getCommonDropdownList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
  },
};
</script>
