<template>
    <section class="">
      <main-layout>
        <div class="row">
          <div class="col-md-12 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600 pl-2"
              >Settings <i class="bx bx-chevron-right"></i
            ></span>
            <span class="text-dark">Leave Setup</span>
          </div>
          <div class="card" style="background:#EFEFEF;padding:10px">
            <div class="row">
              <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">
                Yearly leave allow are vacancy
              </h5>
              <div class="card-body" style="display: flex; justify-content: space-between">
                <div class="form-group pl-2" style="display: flex">
                  <!-- <flat-pickr class="form-control" v-model="form_data.start_date" id="flat-picker-custom" :config="configs" placeholder="Select Date" ></flat-pickr> -->
    
                   <label for="currency"
                      >Company HR Year Starts<span class="text-danger"
                        >*</span
                      ></label
                    >
                    <treeselect
                      @input="changeCurrency()"
                      v-model="form_data.start_date"
                      :options="month_list"
                      placeholder="Select Currency"
                      autocomplete="off"
                      class="col-md-7"
                    />
                </div>
                <div class="form-group col-md-4" style="display: flex">
                  <label for="days" class="col-md-8"
                    >Maximum Leave Allowance per employee Days</label
                  >
                  <input
                    type="number"
                    id="days"
                    name="days"
                    class="form-control col-md-4"
                    placeholder="Days"
                    v-model="form_data.days"
                    @blur="updateBlur"
                    
                  />
                </div>
                <div class="col-md-4"></div>
    
                <!-- <button
                  class="btn btn-label-secondary btn-sm"
                  style="height: 35px; margin-right: 13px; margin-top: -5px"
                  @click="storeDataComp()"
                >
                  <i class="fa fa-plus"></i>
                  Add New
                </button> -->
              </div>
            </div>
          </div>
    
          <div class="card" style="margin-top: 15px;background:#EFEFEF;padding:20px">
            <div class="row">
              <div class="col-md-6">
                <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2" style="margin-left: -18px;">
                  Leave Type
                </h5>
              </div>
              <div class="col-md-6">
                <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2" style="margin-left: -18px;">
                  Early Leave Reasons
                </h5>
              </div>
    
              <!-- Early Leave Type  -->
              <EarlyLeaveType />
              <div class="col-md-6 card-body">
                <div style="display: flex; justify-content: space-between; margin-left: -18px;">
                  <div class="form-group col-md-6">
                    <input
                      type="text"
                      id="leave_name"
                      name="leave_name"
                      class="form-control"
                      placeholder="Enter Early Leave Reason"
                      v-model="earlyLeaveReason.reason"
                    />
                  </div>
    
                  <div class="col-md-6">
                   
                    <button
                      class="btn btn-label-secondary btn-sm"
                      style="height: 35px; margin-right: 13px; margin-top: -5px"
                      v-on:click="storeData()"
                    >
                      <i class="fa fa-plus"></i>
                      Add New
                    </button>
                  </div>
                  <!-- <div class="col-md-2"></div> -->
                </div>
                <div class="text-nowrap wait_me_list_data">
                  <table class="table">
                    <thead class="table-light">
                      <tr>
                        <th>SL.</th>
                        <th>Reason</th>
                        <th>Active</th>
                        <th class="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody
                      class="table-border-bottom-0 d-font-size"
                      v-if="listData && listData.length > 0"
                    >
                      <tr v-for="(item, index) in listData" :key="index">
                        <td>{{ index + 1 }}</td>
                        <td>{{ item.reason }}</td>
                        <td>
                          <b-form-checkbox
                            v-model="item.active_status"
                            v-on:change="activeStatusChange(item)"
                            :id="'switch-' + item.id"
                            class="custom-control-success"
                            name="check-button"
                            switch
                          />
                        </td>
                        <td class="text-center">
                          <button
                            class="btn btn-sm btn-icon"
                            @click="leaveReasonM(item)"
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
              </div>
            </div>
          </div>
        </div>
  
  
       <b-modal size="md" ref="leaveReason">
        <template #modal-title>
          <span class="text-uclan">Update Leave Reason</span>
        </template>
  
        <div class="form-group">
          <label for="Leave Reason">Leave Reason</label>
          <input
            type="text"
            name="leav_reason"
            id="group_name1"
            class="form-control"
            v-model="earlyLeaveReason.reason"
            placeholder="Enter Leave Reason"
          />
        </div>
  
        <template #modal-footer>
          <button
            type="button"
            class="btn btn-danger waves-effect waves-float waves-light"
            v-on:click="[$refs.leaveReason.hide(), earlyLeaveReason.reason = '']"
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
      
      </main-layout>
    </section>
  </template>
  <script>
  import MainLayout from "../../Partials/MainLayout.vue";
  import Treeselect from "@riophae/vue-treeselect";
  // import the styles
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";
  import Swal from "sweetalert2";
  import { BFormCheckbox } from "bootstrap-vue";
  import SidebarModal from "../../SidebarModal.vue";
  import EarlyLeaveType from "./EarlyLeaveType.vue";
  
  export default {
    name: "EarlyLeaveReason",
    metaInfo: {
      titleTemplate: "%s | Early Leave Reasons",
    },
    components: {
      MainLayout,
      Treeselect,
      BFormCheckbox,
      SidebarModal,
      EarlyLeaveType,
    },
    data() {
      return {
        month_list: [
          { id: 1, label: "January" },
          { id: 2, label: "February" },
          { id: 3, label: "March" },
          { id: 4, label: "April" },
          { id: 5, label: "May" },
          { id: 6, label: "June" },
          { id: 7, label: "July" },
          { id: 8, label: "August" },
          { id: 9, label: "September" },
          { id: 10, label: "October" },
          { id: 11, label: "November" },
          { id: 12, label: "December" },
        ],
        disable_val: false,
        showBackdrop: true,
        landscape: false,
        listTreeViewMode: true,
        comData: null,
        listData: null,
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
          reason: "",
        },
        form_data: {
          start_date: null,
          days: null,
        },
      };
    },
    computed: {},
    created: function () {
      this.setup_urls();
    },
    mounted: function () {
      this.getListData();
      this.getCompsData();
    },
    methods: {
       leaveReasonM: function (data) {
        this.earlyLeaveReason.reason = data.reason;
        this.earlyLeaveReason.id = data.id;
        this.$refs.leaveReason.show();
      },
      changeCurrency: function () {
        if(this.comData.start_date){
            if(this.form_data.start_date != this.comData.start_date){
          this.storeDataComp();
        }
        }else{
          this.storeDataComp();
        }
      
  
      },
      updateBlur: function () {
        this.storeDataComp();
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
      editData(item) {
        this.openSidebarModal();
        this.earlyLeaveReason = JSON.parse(JSON.stringify(item));
      },
      getListData: async function () {
        let ref = this;
        let url = ref.apiUrl("api/v1/client/ajax/get_early_leave_reason_list");
        let jq = ref.jq();
  
        try {
          ref.wait_me(".wait_me_list_data");
          let res = await jq.get(url);
          if (res.data.list.length) {
            this.listData = res.data.list.map((item) => {
              item.active_status = item.active ? true : false;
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
            ref.apiUrl("api/v1/client/ajax/store_early_leave_reason_data"),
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
            ref.apiUrl("api/v1/client/ajax/update_early_leave_reason_data"),
            this.earlyLeaveReason
          );
          Swal.fire({
            icon: "success",
            title: res.msg,
            showConfirmButton: false,
            timer: 1500,
          });
          this.getListData();
          this.$refs.leaveReason.hide();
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
        let url = ref.apiUrl("api/v1/client/ajax/delete_early_leave_reason_data");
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
            ref.apiUrl(
              "api/v1/client/ajax/early_leave_reason_active_status_change"
            ),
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
  
      getCompsData: async function () {
        let ref = this;
        let url = ref.apiUrl("api/v1/client/ajax/get_company_data");
        let jq = ref.jq();
  
        try {
          ref.wait_me(".wait_me_list_data");
          let res = await jq.get(url);
          this.comData = res.data.data;
          this.form_data.start_date = this.comData.start_date;
          this.form_data.days = this.comData.days;
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
      storeDataComp: async function () {
        let ref = this;
        let jq = ref.jq();
  
        ref.wait_me(".sidebar-wait-me");
  
        try {
          let res = await jq.post(
            ref.apiUrl("api/v1/client/ajax/update_compnayies_data"),
            this.form_data
          );
  
          Swal.fire({
            icon: "success",
            title: res.msg,
            showConfirmButton: false,
            timer: 1500,
          });
          this.getCompsData();
          this.hideSidebarAddOrUpdateModal();
          this.getCommonDropdownList();
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        } finally {
          ref.wait_me(".sidebar-wait-me", "hide");
        }
      },
    },
  };
  </script>
  <style scoped>
  </style>
<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-2"
            >Settings <i class="bx bx-chevron-right"></i
          ></span>
          <span class="text-dark">Leave Setup</span>
        </div>
        <div class="card" style="background:#EFEFEF;padding:10px">
          <div class="row">
            <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">
              Yearly leave allow are vacancy
            </h5>
            <div class="card-body" style="display: flex; justify-content: space-between">
              <div class="form-group pl-2" style="display: flex">
                <!-- <flat-pickr class="form-control" v-model="form_data.start_date" id="flat-picker-custom" :config="configs" placeholder="Select Date" ></flat-pickr> -->
  
                 <label for="currency"
                    >Company HR Year Starts<span class="text-danger"
                      >*</span
                    ></label
                  >
                  <treeselect
                    @input="changeCurrency()"
                    v-model="form_data.start_date"
                    :options="month_list"
                    placeholder="Select Currency"
                    autocomplete="off"
                    class="col-md-7"
                  />
              </div>
              <div class="form-group col-md-4" style="display: flex">
                <label for="days" class="col-md-8"
                  >Maximum Leave Allowance per employee Days</label
                >
                <input
                  type="number"
                  id="days"
                  name="days"
                  class="form-control col-md-4"
                  placeholder="Days"
                  v-model="form_data.days"
                  @blur="updateBlur"
                  
                />
              </div>
              <div class="col-md-4"></div>
  
              <!-- <button
                class="btn btn-label-secondary btn-sm"
                style="height: 35px; margin-right: 13px; margin-top: -5px"
                @click="storeDataComp()"
              >
                <i class="fa fa-plus"></i>
                Add New
              </button> -->
            </div>
          </div>
        </div>
  
        <div class="card" style="margin-top: 15px;background:#EFEFEF;padding:20px">
          <div class="row">
            <div class="col-md-6">
              <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2" style="margin-left: -18px;">
                Leave Type
              </h5>
            </div>
            <div class="col-md-6">
              <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2" style="margin-left: -18px;">
                Early Leave Reasons
              </h5>
            </div>
  
            <!-- Early Leave Type  -->
            <EarlyLeaveType />
            <div class="col-md-6 card-body">
              <div style="display: flex; justify-content: space-between; margin-left: -18px;">
                <div class="form-group col-md-6">
                  <input
                    type="text"
                    id="leave_name"
                    name="leave_name"
                    class="form-control"
                    placeholder="Enter Early Leave Reason"
                    v-model="earlyLeaveReason.reason"
                  />
                </div>
  
                <div class="col-md-6">
                 
                  <button
                    class="btn btn-label-secondary btn-sm"
                    style="height: 35px; margin-right: 13px; margin-top: -5px"
                    v-on:click="storeData()"
                  >
                    <i class="fa fa-plus"></i>
                    Add New
                  </button>
                </div>
                <!-- <div class="col-md-2"></div> -->
              </div>
              <div class="text-nowrap wait_me_list_data">
                <table class="table">
                  <thead class="table-light">
                    <tr>
                      <th>SL.</th>
                      <th>Reason</th>
                      <th>Active</th>
                      <th class="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody
                    class="table-border-bottom-0 d-font-size"
                    v-if="listData && listData.length > 0"
                  >
                    <tr v-for="(item, index) in listData" :key="index">
                      <td>{{ index + 1 }}</td>
                      <td>{{ item.reason }}</td>
                      <td>
                        <b-form-checkbox
                          v-model="item.active_status"
                          v-on:change="activeStatusChange(item)"
                          :id="'switch-' + item.id"
                          class="custom-control-success"
                          name="check-button"
                          switch
                        />
                      </td>
                      <td class="text-center">
                        <button
                          class="btn btn-sm btn-icon"
                          @click="leaveReasonM(item)"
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
            </div>
          </div>
        </div>
      </div>


     <b-modal size="md" ref="leaveReason">
      <template #modal-title>
        <span class="text-uclan">Update Leave Reason</span>
      </template>

      <div class="form-group">
        <label for="Leave Reason">Leave Reason</label>
        <input
          type="text"
          name="leav_reason"
          id="group_name1"
          class="form-control"
          v-model="earlyLeaveReason.reason"
          placeholder="Enter Leave Reason"
        />
      </div>

      <template #modal-footer>
        <button
          type="button"
          class="btn btn-danger waves-effect waves-float waves-light"
          v-on:click="[$refs.leaveReason.hide(), earlyLeaveReason.reason = '']"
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
    
    </main-layout>
  </section>
</template>
<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import { BFormCheckbox } from "bootstrap-vue";
import SidebarModal from "../../SidebarModal.vue";
import EarlyLeaveType from "./EarlyLeaveType.vue";

export default {
  name: "EarlyLeaveReason",
  metaInfo: {
    titleTemplate: "%s | Early Leave Reasons",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    SidebarModal,
    EarlyLeaveType,
  },
  data() {
    return {
      month_list: [
        { id: 1, label: "January" },
        { id: 2, label: "February" },
        { id: 3, label: "March" },
        { id: 4, label: "April" },
        { id: 5, label: "May" },
        { id: 6, label: "June" },
        { id: 7, label: "July" },
        { id: 8, label: "August" },
        { id: 9, label: "September" },
        { id: 10, label: "October" },
        { id: 11, label: "November" },
        { id: 12, label: "December" },
      ],
      disable_val: false,
      showBackdrop: true,
      landscape: false,
      listTreeViewMode: true,
      comData: null,
      listData: null,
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
        reason: "",
      },
      form_data: {
        start_date: null,
        days: null,
      },
    };
  },
  computed: {},
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    this.getListData();
    this.getCompsData();
  },
  methods: {
     leaveReasonM: function (data) {
      this.earlyLeaveReason.reason = data.reason;
      this.earlyLeaveReason.id = data.id;
      this.$refs.leaveReason.show();
    },
    changeCurrency: function () {
      if(this.comData.start_date){
          if(this.form_data.start_date != this.comData.start_date){
        this.storeDataComp();
      }
      }else{
        this.storeDataComp();
      }
    

    },
    updateBlur: function () {
      this.storeDataComp();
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
    editData(item) {
      this.openSidebarModal();
      this.earlyLeaveReason = JSON.parse(JSON.stringify(item));
    },
    getListData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_early_leave_reason_list");
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);
        if (res.data.list.length) {
          this.listData = res.data.list.map((item) => {
            item.active_status = item.active ? true : false;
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
          ref.apiUrl("api/v1/client/ajax/store_early_leave_reason_data"),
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
          ref.apiUrl("api/v1/client/ajax/update_early_leave_reason_data"),
          this.earlyLeaveReason
        );
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
        this.$refs.leaveReason.hide();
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
      let url = ref.apiUrl("api/v1/client/ajax/delete_early_leave_reason_data");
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
          ref.apiUrl(
            "api/v1/client/ajax/early_leave_reason_active_status_change"
          ),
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

    getCompsData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_company_data");
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);
        this.comData = res.data.data;
        this.form_data.start_date = this.comData.start_date;
        this.form_data.days = this.comData.days;
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    storeDataComp: async function () {
      let ref = this;
      let jq = ref.jq();

      ref.wait_me(".sidebar-wait-me");

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/update_compnayies_data"),
          this.form_data
        );

        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getCompsData();
        this.hideSidebarAddOrUpdateModal();
        this.getCommonDropdownList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".sidebar-wait-me", "hide");
      }
    },
  },
};
</script>
<style scoped>
</style>
  