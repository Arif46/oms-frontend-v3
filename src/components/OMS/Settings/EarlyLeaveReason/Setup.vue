<template>
  <section class="leave-setup-section">
    <main-layout>
      <div class="row">
        <!-- Breadcrumb -->
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-2">
            Settings <i class="bx bx-chevron-right"></i>
          </span>
          <span class="text-dark font-weight-bold">Leave Setup</span>
        </div>

        <!-- Yearly Leave Allowance Card -->
        <div class="col-md-12">
          <div class="card modern-card mb-4">
            <div class="card-header bg-gradient-primary text-white">
              <h5 class="mb-0">
                <i class="bx bx-calendar me-2"></i>
                Yearly Leave Allowance & Vacancy
              </h5>
            </div>
            <div class="card-body">
              <div class="row align-items-end">
                <div class="col-md-4 mb-3">
                  <label class="form-label fw-bold">
                    Company HR Year Starts <span class="text-danger">*</span>
                  </label>
                  <treeselect
                    @input="changeCurrency()"
                    v-model="form_data.start_date"
                    :options="month_list"
                    placeholder="Select Month"
                    autocomplete="off"
                    class="custom-treeselect"
                    :append-to-body="true"
                  />
                </div>
                <div class="col-md-4 mb-3">
                  <label class="form-label fw-bold">
                    Maximum Leave Allowance per Employee (Days)
                  </label>
                  <input
                    type="number"
                    class="form-control form-modern"
                    placeholder="Enter days"
                    v-model="form_data.days"
                  />
                </div>
                <!-- //@blur="updateBlur" -->
                <div class="col-md-4 mb-3 text-end">
                  <button class="btn btn-primary" @click="storeDataComp()">
                    <i class="bx bx-save me-1"></i>
                    Save Allowance Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Leave Types & Early Leave Reasons Row -->
        <div class="col-md-12">
          <div class="row">
            <!-- Leave Types Section -->
            <div class="col-md-6">
              <div class="card modern-card h-100">
                <div class="card-header bg-gradient-info text-white d-flex justify-content-between align-items-center">
                  <h5 class="mb-0">
                    <i class="bx bx-list-ul me-2"></i>
                    Leave Types
                  </h5>
                  <button class="btn btn-sm btn-light" @click="openLeaveTypeModal()">
                    <i class="bx bx-plus-circle"></i> Add New
                  </button>
                </div>
                <div class="card-body p-0">
                  <div class="table-responsive">
                    <table class="table modern-table mb-0">
                      <thead>
                        <tr>
                          <th>SL.</th>
                          <th>Leave Type</th>
                          <th>Status</th>
                          <th width="100" class="text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody v-if="leaveTypeList && leaveTypeList.length > 0">
                        <tr v-for="(val, index) in leaveTypeList" :key="index">
                          <td>{{ index + 1 }}</td>
                          <td>
                            {{ val.name }}
                            <!-- <small v-if="item.description" class="d-block text-muted">
                              {{ item.description }}
                            </small> -->
                          </td>
                          <!-- <td>{{ item.days_allowed }} days</td> -->
                          <td>
                            <b-form-checkbox
                              v-model="val.active_status"
                              @change="activeStatusChangeLeaveType(val)"
                              switch
                              class="custom-switch-sm"
                            />
                           </td>
                          <td class="text-center">
                            <button class="btn btn-sm btn-icon btn-edit" @click="editLeaveType(val)" title="Edit">
                              <i class="bx bx-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-icon btn-delete" @click="deleteLeaveType(val)" title="Delete">
                              <i class="bx bx-trash"></i>
                            </button>
                           </td>
                         </tr>
                      </tbody>
                      <tbody v-else>
                        <tr>
                          <td colspan="5" class="text-center py-4">
                            <i class="bx bx-folder-open fs-1 text-muted"></i>
                            <p class="text-muted mt-2 mb-0">No leave types found</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <!-- Early Leave Reasons Section -->
            <div class="col-md-6">
              <div class="card modern-card h-100">
                <div class="card-header bg-gradient-warning text-white d-flex justify-content-between align-items-center">
                  <h5 class="mb-0">
                    <i class="bx bx-time-five me-2"></i>
                    Early Leave Reasons
                  </h5>
                  <button class="btn btn-sm btn-light" @click="openEarlyLeaveModal()">
                    <i class="bx bx-plus-circle"></i> Add New
                  </button>
                </div>
                <div class="card-body p-0">
                  <div class="table-responsive">
                    <table class="table modern-table mb-0">
                      <thead>
                        <tr>
                          <th>SL.</th>
                          <th>Reason</th>
                          <th>Status</th>
                          <th width="100" class="text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody v-if="listData && listData.length > 0">
                        <tr v-for="(item, index) in listData" :key="index">
                          <td>{{ index + 1 }}</td>
                          <td>{{ item.reason }}</td>
                          <td>
                            <b-form-checkbox
                              v-model="item.active_status"
                              @change="activeStatusChange(item)"
                              switch
                              class="custom-switch-sm"
                            />
                           </td>
                          <td class="text-center">
                            <button class="btn btn-sm btn-icon btn-edit" @click="editEarlyLeave(item)" title="Edit">
                              <i class="bx bx-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-icon btn-delete" @click="deleteData(item)" title="Delete">
                              <i class="bx bx-trash"></i>
                            </button>
                           </td>
                         </tr>
                      </tbody>
                      <tbody v-else>
                        <tr>
                          <td colspan="4" class="text-center py-4">
                            <i class="bx bx-folder-open fs-1 text-muted"></i>
                            <p class="text-muted mt-2 mb-0">No early leave reasons found</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal for Leave Type (Add/Edit) -->
      <b-modal id="leaveTypeModal" ref="leaveTypeModal" size="md" centered hide-footer>
        <template #modal-header>
          <div class="modal-header-custom">
            <h5 class="modal-title">
              <i class="bx bx-list-ul me-2"></i>
              {{ leaveTypeModalTitle }}
            </h5>
            <button type="button" class="close" @click="closeLeaveTypeModal">
              <i class="bx bx-x"></i>
            </button>
          </div>
        </template>
        <div class="modal-body p-4">
          <form @submit.prevent="saveLeaveType">
            <div class="mb-3">
              <label class="form-label fw-bold">
                Leave Type Name <span class="text-danger">*</span>
              </label>
              <input
                type="text"
                class="form-control form-modern"
                v-model="leaveTypeForm.name"
                placeholder="e.g., Annual Leave, Sick Leave"
                required
              />
            </div>
            <!-- <div class="mb-3">
              <label class="form-label fw-bold">
                Days Allowed <span class="text-danger">*</span>
              </label>
              <input
                type="number"
                class="form-control form-modern"
                v-model="leaveTypeForm.days_allowed"
                placeholder="Number of days"
                min="0"
                required
              />
            </div> -->
            <!-- <div class="mb-3">
              <label class="form-label fw-bold">Description</label>
              <textarea
                class="form-control form-modern"
                v-model="leaveTypeForm.description"
                rows="3"
                placeholder="Enter description (optional)"
              ></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Status</label>
              <div>
                <b-form-checkbox v-model="leaveTypeForm.active_status" switch>
                  {{ leaveTypeForm.active_status ? 'Active' : 'Inactive' }}
                </b-form-checkbox>
              </div>
            </div> -->
            <div class="d-flex justify-content-end gap-2 mt-4">
              <button type="button" class="btn btn-secondary" @click="closeLeaveTypeModal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                <i class="bx bx-save me-1"></i>
                {{ leaveTypeForm.id ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </b-modal>

      <!-- Modal for Early Leave Reason (Add/Edit) -->
      <b-modal id="earlyLeaveModal" ref="earlyLeaveModal" size="md" centered hide-footer>
        <template #modal-header>
          <div class="modal-header-custom">
            <h5 class="modal-title">
              <i class="bx bx-time-five me-2"></i>
              {{ earlyLeaveModalTitle }}
            </h5>
            <button type="button" class="close" @click="closeEarlyLeaveModal">
              <i class="bx bx-x"></i>
            </button>
          </div>
        </template>
        <div class="modal-body p-4">
          <form @submit.prevent="saveEarlyLeave">
            <div class="mb-3">
              <label class="form-label fw-bold">
                Reason <span class="text-danger">*</span>
              </label>
              <textarea
                class="form-control form-modern"
                v-model="earlyLeaveReason.reason"
                rows="1"
                placeholder="Enter early leave reason"
                required
              ></textarea>
            </div>
            <!-- <div class="mb-3">
              <label class="form-label fw-bold">Status</label>
              <div>
                <b-form-checkbox v-model="earlyLeaveReason.active_status" switch>
                  {{ earlyLeaveReason.active_status ? 'Active' : 'Inactive' }}
                </b-form-checkbox>
              </div>
            </div> -->
            <div class="d-flex justify-content-end gap-2 mt-4">
              <button type="button" class="btn btn-secondary" @click="closeEarlyLeaveModal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                <i class="bx bx-save me-1"></i>
                {{ earlyLeaveReason.id ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import { BFormCheckbox } from "bootstrap-vue";

export default {
  name: "LeaveSetup",
  metaInfo: {
    titleTemplate: "%s | Leave Setup",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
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
      comData: null,
      listData: null,
      leaveTypeList: [],
      form_data: {
        start_date: null,
        days: null,
      },
      earlyLeaveReason: {
        id: "",
        reason: "",
        active_status: true,
      },
      leaveTypeForm: {
        id: "",
        name: "",
      },
    };
  },
  computed: {
    leaveTypeModalTitle() {
      return this.leaveTypeForm.id ? "Edit Leave Type" : "Add New Leave Type";
    },
    earlyLeaveModalTitle() {
      return this.earlyLeaveReason.id ? "Edit Early Leave Reason" : "Add New Early Leave Reason";
    },
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    this.getListData();
    this.getCompsData();
    this.getLeaveTypeList();
  },
  methods: {
    // ============== Leave Type Methods ==============
    async getLeaveTypeList() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_leave_type_list");
      let jq = ref.jq();

      try {
        let res = await jq.get(url);
        if (res.data.list && res.data.list.length) {
          this.leaveTypeList = res.data.list.map((item) => {
            item.active_status = item.active_status ? true : false;
            return Object.assign({}, item);
          });
        }
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      }
    },

    openLeaveTypeModal() {
      this.resetLeaveTypeForm();
      this.$bvModal.show("leaveTypeModal");
    },

    closeLeaveTypeModal() {
      this.$bvModal.hide("leaveTypeModal");
      this.resetLeaveTypeForm();
    },

    resetLeaveTypeForm() {
      this.leaveTypeForm = {
        id: "",
        name: "",
        days_allowed: "",
        description: "",
        active_status: true,
      };
    },

    editLeaveType(item) {
      this.leaveTypeForm = {
        id: item.id,
        name: item.name,
        active_status: item.active == 1,
      };
      this.$bvModal.show("leaveTypeModal");
    },

    async saveLeaveType() {
      let ref = this;
      let jq = ref.jq();

      if (!this.leaveTypeForm.name) {
        this.alert("Please enter leave type name", "error");
        return;
      }

      ref.wait_me(".modal-body");

      try {
        let url = this.leaveTypeForm.id
          ? ref.apiUrl("api/v1/client/ajax/update_leave_type_data")
          : ref.apiUrl("api/v1/client/ajax/store_leave_type_data");

        let res = await jq.post(url, this.leaveTypeForm);

        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        
        this.closeLeaveTypeModal();
        this.getLeaveTypeList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".modal-body", "hide");
      }
    },

    async deleteLeaveType(item) {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        let ref = this;
        let jq = ref.jq();

        try {
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_leave_type_data"), { id: item.id });
          
          Swal.fire({
            icon: "success",
            title: res.msg,
            showConfirmButton: false,
            timer: 1500,
          });
          
          this.getLeaveTypeList();
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        }
      }
    },

    async activeStatusChangeLeaveType(item) {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/leave_type_active_status_change"),
          { id: item.id, active: item.active_status ? 1 : 0 }
        );
        
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
        item.active_status = !item.active_status;
      }
    },

    // ============== Early Leave Reason Methods ==============
    openEarlyLeaveModal() {
      this.resetEarlyLeaveForm();
      this.$bvModal.show("earlyLeaveModal");
    },

    closeEarlyLeaveModal() {
      this.$bvModal.hide("earlyLeaveModal");
      this.resetEarlyLeaveForm();
    },

    resetEarlyLeaveForm() {
      this.earlyLeaveReason = {
        id: "",
        reason: "",
        active_status: true,
      };
    },

    editEarlyLeave(item) {
      this.earlyLeaveReason = {
        id: item.id,
        reason: item.reason,
        active_status: item.active == 1,
      };
      this.$bvModal.show("earlyLeaveModal");
    },

    async saveEarlyLeave() {
      let ref = this;
      let jq = ref.jq();

      if (!this.earlyLeaveReason.reason) {
        this.alert("Please enter early leave reason", "error");
        return;
      }

      ref.wait_me(".modal-body");

      try {
        let url = this.earlyLeaveReason.id
          ? ref.apiUrl("api/v1/client/ajax/update_early_leave_reason_data")
          : ref.apiUrl("api/v1/client/ajax/store_early_leave_reason_data");

        let res = await jq.post(url, this.earlyLeaveReason);

        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        
        this.closeEarlyLeaveModal();
        this.getListData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".modal-body", "hide");
      }
    },

    // ============== Existing Methods (Preserved) ==============
    changeCurrency() {
      if (this.comData && this.comData.start_date) {
        if (this.form_data.start_date != this.comData.start_date) {
          this.storeDataComp();
        }
      } else {
        this.storeDataComp();
      }
    },

    updateBlur() {
      this.storeDataComp();
    },

    getListData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_early_leave_reason_list");
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);
        if (res.data.list && res.data.list.length) {
          this.listData = res.data.list.map((item) => {
            item.active_status = item.active ? true : false;
            return Object.assign({}, item);
          });
        } else {
          this.listData = [];
        }
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    activeStatusChange: async function (item) {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/early_leave_reason_active_status_change"),
          { id: item.id, active: item.active_status ? 1 : 0 }
        );
        
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
        item.active_status = !item.active_status;
      }
    },

    deleteData: async function (item) {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        let ref = this;
        let jq = ref.jq();

        try {
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_early_leave_reason_data"), { id: item.id });
          
          Swal.fire({
            icon: "success",
            title: res.msg,
            showConfirmButton: false,
            timer: 1500,
          });
          
          this.getListData();
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        }
      }
    },

    getCompsData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_company_data");
      let jq = ref.jq();

      try {
        let res = await jq.get(url);
        this.comData = res.data.data;
        this.form_data.start_date = this.comData.start_date;
        this.form_data.days = this.comData.days;
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      }
    },

    storeDataComp: async function () {
      let ref = this;
      let jq = ref.jq();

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
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
  },
};
</script>

<style scoped>
.leave-setup-section {
  background: #f8f9fc;
  min-height: 100vh;
}

.modern-card {
  border: none;
  border-radius: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}

.modern-card:hover {
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.bg-gradient-info {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.bg-gradient-warning {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.card-header {
  padding: 15px 20px;
  border: none;
}

.form-modern {
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px 15px;
  transition: all 0.2s;
}

.form-modern:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  outline: none;
}

.modern-table {
  margin-bottom: 0;
}

.modern-table thead th {
  background: #f8f9fc;
  border-bottom: 2px solid #e2e8f0;
  color: #4a5568;
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 12px;
}

.modern-table tbody td {
  padding: 12px;
  vertical-align: middle;
  border-bottom: 1px solid #edf2f7;
}

.modern-table tbody tr:hover {
  background: #f8f9fc;
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 2px;
}

.btn-edit {
  background: #e0e7ff;
  color: #4f46e5;
}

.btn-edit:hover {
  background: #c7d2fe;
  color: #4338ca;
}

.btn-delete {
  background: #fee2e2;
  color: #ef4444;
}

.btn-delete:hover {
  background: #fecaca;
  color: #dc2626;
}

.custom-switch-sm {
  transform: scale(1.1);
}

.modal-header-custom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 15px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.modal-header-custom .close {
  color: white;
  opacity: 0.8;
  font-size: 24px;
  background: none;
  border: none;
  cursor: pointer;
}

.modal-header-custom .close:hover {
  opacity: 1;
}

.gap-2 {
  gap: 10px;
}

.fs-1 {
  font-size: 48px;
}

@media (max-width: 768px) {
  .modern-card {
    margin-bottom: 20px;
  }
  
  .btn-icon {
    width: 28px;
    height: 28px;
  }
  
  .card-header {
    flex-direction: column;
    gap: 10px;
  }
}
</style>