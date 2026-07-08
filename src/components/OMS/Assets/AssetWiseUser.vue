<template>
  <section class="asset-user-form" style="margin-top: -30px;">
    <div class="row mt-2 wait_me_ladder_users">
      <div class="col-12">
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div class="card-body p-4">
            <div class="row g-4">
              <!-- User Selection -->
              <div class="col-12">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-user me-1"></i>Asset User <span class="text-danger">*</span>
                </label>
                <div class="treeselect-wrapper">
                  <treeselect
                    :options="employeeList"
                    placeholder="Select user..."
                    v-model="AssetUserForm.user_id"
                    class="treeselect-custom"
                    :clearable="true"
                  />
                </div>
              </div>

              <!-- Assign Date -->
              <div class="col-12">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-calendar me-1"></i>Assign Date <span class="text-danger">*</span>
                </label>
                <flat-pickr 
                  class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker" 
                  v-model="AssetUserForm.assign_date" 
                  :config="{ 
                    maxDate: 'today', 
                    dateFormat: 'Y-m-d',
                    altFormat: 'F j, Y',
                    altInput: true
                  }" 
                  placeholder="Select date"
                />
              </div>

              <!-- Action Buttons -->
              <div class="col-12">
                <div class="d-flex justify-content-end gap-2 mt-3">
                  <button 
                    class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" 
                    @click="onCancel"
                  >
                    <i class="bx bx-x me-2"></i>Cancel
                  </button>
                  <button
                    class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm"
                    :disabled="!AssetUserForm.user_id || !AssetUserForm.assign_date || saving"
                    @click="saveAssetUser"
                  >
                    <i class="bx bx-save me-2"></i>
                    {{ saving ? 'Saving...' : 'Save' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
import Swal from "sweetalert2";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
  props: ["asset_info_id"],
  components: { Treeselect, flatPickr },
  data() {
    return {
      configs:{
        fp_start_date:{
          maxDate: 'today',
          dateFormat: 'Y-m-d',
          altFormat: 'F j, Y',
          altInput: true
        },
        fp_end_date:{
          maxDate: 'today',
          dateFormat: 'Y-m-d',
          altFormat: 'F j, Y',
          altInput: true
        }
      },
      saving: false,
      AssetUserForm: {
        asset_id: this.asset_info_id,
        user_id: null,
        assign_date: null,
      },
      employeeList: [],
    };
  },
  methods: {
    onCancel() {
      this.$emit("close");
    },
    async getEmployees() {
      const ref = this;
      const jq = ref.jq();
      try {
        const res = await jq.get(ref.apiUrl("api/v1/client/ajax/employee_list"));
        if (res.data && res.data.employees && res.data.employees.length) {
          this.employeeList = res.data.employees.map(e => ({
            id: e.id,
            label: `${e.first_name} ${e.last_name} ${e.employee_code ? '(' + e.employee_code + ')' : ''}`,
          }));
        }
      } catch (err) {
        this.alert(ref.err_msg(err), "error");
      }
    },
    async saveAssetUser() {
      const ref = this;
      const jq = ref.jq();

      if (!this.AssetUserForm.user_id || !this.AssetUserForm.assign_date) {
        this.alert("Please select a user and assign date.", "warning");
        return;
      }

      try {
        this.saving = true;
        ref.wait_me(".wait_me_ladder_users");
        const res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/store_asset_user"),
          this.AssetUserForm
        );

        Swal.fire({ 
          icon: "success", 
          title: res.msg, 
          showConfirmButton: false, 
          timer: 1500 
        });

        this.$emit("saved", {
          assetId: this.AssetUserForm.asset_id,
          userId:  this.AssetUserForm.user_id,
          assignDate: this.AssetUserForm.assign_date,
        });

        this.$emit("close");
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        this.saving = false;
        ref.wait_me(".wait_me_ladder_users", "hide");
      }
    },
  },
  created() {
    this.setup_urls();
    this.AssetUserForm.assign_date = new Date().toISOString().slice(0, 10);
  },
  mounted() {
    this.getEmployees();
  },
};
</script>

<style scoped>
.asset-user-form {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: transparent;
}

/* Card styling */
.card {
  border: none;
  border-radius: 16px !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04) !important;
  background: #ffffff;
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06) !important;
}

/* Form label styling */
.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  margin-bottom: 0.5rem;
  color: #495057;
}

.form-label i {
  font-size: 0.9rem;
  color: #667eea;
}

/* Treeselect wrapper */
.treeselect-wrapper {
  width: 100%;
}

/* Treeselect custom styling */
:deep(.treeselect-custom .vue-treeselect__control) {
  border: none !important;
  background-color: #f8f9fa !important;
  border-radius: 8px !important;
  min-height: 40px !important;
  height: 40px !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
  transition: all 0.2s ease;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
  background-color: #f1f3f5 !important;
}

:deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
  background-color: #ffffff !important;
}

:deep(.treeselect-custom .vue-treeselect__placeholder) {
  color: #adb5bd !important;
  font-size: 0.875rem !important;
  line-height: 40px !important;
}

:deep(.treeselect-custom .vue-treeselect__single-value) {
  font-size: 0.875rem !important;
  line-height: 40px !important;
  color: #212529 !important;
}

:deep(.treeselect-custom .vue-treeselect__arrow) {
  color: #adb5bd !important;
}

:deep(.treeselect-custom .vue-treeselect__x) {
  color: #adb5bd !important;
}

:deep(.treeselect-custom .vue-treeselect__x:hover) {
  color: #dc3545 !important;
  background: rgba(220, 53, 69, 0.1) !important;
}

/* Date picker styling */
.date-picker {
  background-color: #f8f9fa !important;
  border: none !important;
  height: 40px !important;
  font-size: 0.875rem !important;
  color: #212529 !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
  border-radius: 8px !important;
  transition: all 0.2s ease;
  padding: 0.375rem 0.75rem;
}

.date-picker:hover {
  background-color: #f1f3f5 !important;
}

.date-picker:focus {
  background-color: #ffffff !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
  outline: none;
}

.date-picker::placeholder {
  color: #adb5bd;
  font-size: 0.875rem;
}

/* Flatpickr customization */
:deep(.flatpickr-calendar) {
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: none;
  font-family: 'Inter', sans-serif;
}

:deep(.flatpickr-day.selected) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: #667eea;
}

:deep(.flatpickr-day.today) {
  border-color: #667eea;
}

:deep(.flatpickr-day.today:hover) {
  background: #667eea;
  color: white;
}

:deep(.flatpickr-day:hover) {
  background: #f1f3f5;
}

/* Button styling */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
  font-size: 0.875rem;
  border-radius: 8px !important;
}

.btn-sm {
  padding: 0.5rem 1.25rem;
  min-width: 100px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline-secondary {
  border: 1px solid #dee2e6;
  color: #6c757d;
  background: transparent;
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  border-color: #c1c9d0;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
}

/* Gap utility */
.gap-2 {
  gap: 0.5rem;
}

/* Responsive adjustments */
@media (max-width: 576px) {
  .card-body {
    padding: 1.25rem !important;
  }
  
  .btn-sm {
    padding: 0.5rem 1rem;
    min-width: 80px;
  }
}

/* Animation */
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

.card {
  animation: fadeIn 0.3s ease-out;
}
</style>