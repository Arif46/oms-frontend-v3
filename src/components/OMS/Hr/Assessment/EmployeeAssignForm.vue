<template>
  <section class="employee-assign-form">
    <main-layout>
      <!-- Breadcrumb -->
      <nav class="breadcrumb-wrapper mb-3">
        <div class="d-flex align-items-center">
          <router-link
            to="/hr/assessment/employee-assign-list"
            class="btn btn-sm btn-outline-dark me-2"
          >
            <i class="bx bx-arrow-back"></i>
          </router-link>

          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item">
              <router-link to="/hr/assessment" class="text-dark">Assessment</router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link to="/hr/assessment/employee-assign-list" class="text-dark">Assignments</router-link>
            </li>
            <li class="breadcrumb-item active text-dark fw-semibold">
              Employee Assignment Form
            </li>
            <li class="breadcrumb-item active text-dark fw-semibold">
             {{  employeeName }}
            </li>
          </ol>
        </div>
      </nav>

      <!-- Form Card -->
      <div class="card shadow-sm border-0">
        <div class="card-body">
          <form @submit.prevent="submitForm">
            <!-- Form Title & Period -->
            <div class="row mb-3">
              <div class="col-md-6">
                <label class="form-label">
                  Form Title <span class="text-danger">*</span>
                </label>

                <select
                  class="form-control"
                  v-model="formData.assessment_form_id"
                  required
                  @change="onFormTitleChange"
                >
                  <option value="">Select Form Title</option>
                  <option v-for="form in formTitles" :key="form.id" :value="form.id">
                    {{ form.title }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label class="form-label">
                  Assessment Period <span class="text-danger">*</span>
                </label>

                <!-- ✅ FIX: force flatpickr re-mount on every title change -->
                <flat-pickr
                  :key="periodRenderKey"
                  v-model="formData.assessment_period"
                  :config="flatpickr_init"
                  class="form-control"
                  placeholder="Assessment Period"
                  :disabled="true"
                />
              </div>
            </div>

            <!-- Assign Internal Employees -->
            <div class="assign-section mt-4">
              <div class="section-title">
                <div class="title-left">
                  <i class="bx bx-group"></i>
                  <div>
                    <h6 class="mb-0">Assign Internal Employees</h6>
                    <small class="text-muted">Select one or more employees</small>
                  </div>
                </div>
              </div>

              <div class="mt-3">
                <treeselect
                  v-model="formData.internal_employee_ids"
                  :options="employeeList"
                  multiple
                  placeholder="Select internal employees"
                />
              </div>
            </div>

            <!-- Assign External Persons -->
            <div class="assign-section mt-3">
              <div class="section-title">
                <div class="title-left">
                  <i class="bx bx-user-plus"></i>
                  <div>
                    <h6 class="mb-0">Assign External Persons</h6>
                    <small class="text-muted">Add one or more email addresses</small>
                  </div>
                </div>
              </div>

              <div class="mt-3">
                <div
                  v-for="(item, index) in formData.external_emails"
                  :key="'ext_' + index"
                  class="row g-2 align-items-center mb-2"
                >
                  <!-- External Person Name -->
                  <div class="col-12 col-md-4">
                    <input
                      v-model.trim="item.name"
                      type="text"
                      class="form-control"
                      placeholder="Enter external person name"
                    />
                  </div>

                  <!-- External Person Email -->
                  <div class="col-12 col-md-5">
                    <input
                      v-model.trim="item.email"
                      type="email"
                      class="form-control"
                      placeholder="Enter external person email"
                    />
                  </div>

                  <div class="col-12 col-md-3 d-flex gap-2">
                    <button
                      type="button"
                      class="btn btn-outline-dark w-100"
                      @click="addExternalEmail"
                      v-if="index === formData.external_emails.length - 1"
                    >
                      <i class="fa fa-plus"></i> Add
                    </button>

                    <button
                      type="button"
                      class="btn btn-outline-danger w-100"
                      @click="removeExternalEmail(index)"
                      v-if="formData.external_emails.length > 1"
                    >
                      <i class="fa fa-trash"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="row mt-4">
              <div class="col-md-12 text-right">
                <router-link
                  to="/hr/assessment/employee-assign-list"
                  class="btn btn-secondary mr-2"
                >
                  Cancel
                </router-link>

                <button type="submit" class="btn btn-primary" :disabled="submitting || !canSubmit">
                  <span v-if="submitting">Saving...</span>
                  <span v-else>Assign</span>
                </button>
              </div>
            </div>

          </form>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";

export default {
  name: "EmployeeAssignForm",
  components: { MainLayout, Treeselect },

  data() {
    return {
      submitting: false,
      employeeName: "",

      // ✅ FIX: this key will bump to force flatpickr remount
      periodRenderKey: 0,

      formData: {
        assessment_form_id: "",
        // ✅ FIX: flatpickr works best with Date object / ISO.
        assessment_period: null,
        external_emails: [
          {
            name: "",
            email: "",
          }
        ],
        internal_employee_ids: [],
      },

      formTitles: [],
      employeeList: [],

      flatpickr_init: {
        dateFormat: "d M Y",
        allowInput: false,
      },
    };
  },

  computed: {
    canSubmit() {
      const hasForm = !!this.formData.assessment_form_id;
      const hasPeriod = !!this.formData.assessment_period;

      const validExternalEmails = (this.formData.external_emails || [])
        .map(e => ({
          name: e && e.name ? e.name.trim() : "",
          email: e && e.email ? e.email.trim() : "",
        }))
        .filter(e => e.name || e.email);

      const hasAnyExternal = validExternalEmails.length > 0;

      const hasAnyInternal =
        (this.formData.internal_employee_ids || []).length > 0;

      return hasForm && hasPeriod && (hasAnyExternal || hasAnyInternal);
    }
  },

  created() {
    this.setup_urls();
    this.loadFormTitles();
    this.getActiveEmployees();
    this.employeeName = (this.$route.query.employeeName || "").toString();
  },

  methods: {
    // ✅ helper: safely convert backend date to Date
    toDate(value) {
      if (!value) return null;

      // if already Date
      if (value instanceof Date) return value;

      // common: "2025-12-01" or ISO
      const d = new Date(value);
      return isNaN(d.getTime()) ? null : d;
    },

    onFormTitleChange() {
      const selectedForm = this.formTitles.find(
        (f) => String(f.id) === String(this.formData.assessment_form_id)
      );

      // ✅ always clear first
      this.formData.assessment_period = null;

      // ✅ force remount (most reliable)
      this.periodRenderKey += 1;

      // ✅ set new Date instance after tick
      this.$nextTick(() => {
        const period = selectedForm ? selectedForm.assessment_period : null;
        this.formData.assessment_period = this.toDate(period);

        // ✅ bump again in case some browsers still cache disabled input
        this.periodRenderKey += 1;
      });
    },

    addExternalEmail() {
      this.formData.external_emails.push({
        name: "",
        email: "",
      });
    },

    removeExternalEmail(index) {
      this.formData.external_emails.splice(index, 1);
    },

    async submitForm() {
      let ref = this;
      let jq = ref.jq();

      const employee_hash = this.$route.params.id;

      // const externalEmails = (this.formData.external_emails || [])
      //   .map((x) => (x || "").trim())
      //   .filter((x) => x.length > 0);

      const externalEmails = (this.formData.external_emails || [])
            .map(function (e) {
              return {
                name: e && e.name ? e.name.trim() : "",
                email: e && e.email ? e.email.trim() : "",
              };
            })
            .filter(function (e) {
              return e.name || e.email;
            });

      if (!this.canSubmit) {
        this.alert("Please select form and assign at least one person/employee.", "warning");
        return;
      }

      this.submitting = true;

      try {
        await jq.post(ref.apiUrl("api/v1/client/ajax/employee-assign"), {
          employee_hash: employee_hash,
          assessment_form_id: this.formData.assessment_form_id,

          // ✅ send as string to backend (YYYY-MM-DD)
          assessment_period: this.formData.assessment_period
            ? this.formData.assessment_period.toISOString().slice(0, 10)
            : null,

          external_emails: externalEmails,
          internal_employee_ids: this.formData.internal_employee_ids,
        });

        Swal.fire({
          icon: "success",
          title: "Assigned Successfully",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          this.$router.push("/hr/assessment/employee-assign-list");
        });
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        this.submitting = false;
      }
    },

    alert(message, type) {
      Swal.fire({ icon: type, title: message, showConfirmButton: true });
    },

    async loadFormTitles() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_assessment_forms_list"));
        this.formTitles = res.data.data || [];

        // If edit mode preselected already, show period
        if (this.formData.assessment_form_id) {
          this.onFormTitleChange();
        }
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      }
    },

    async getActiveEmployees() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/active_employee_list"));
        const employees = res.data.employees || [];
        this.employeeList = employees.map((item) => ({
          id: item.id,
          label: `${item.first_name} ${item.last_name}`,
        }));
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      }
    },
  },
};
</script>

<style scoped>
.employee-assign-form {
  background: #fff;
}

.card {
  border-radius: 16px;
  background: #ffffff;
}

.form-label {
  font-weight: 600;
}

.assign-section {
  border: 1px solid #eee;
  border-radius: 14px;
  padding: 16px;
  background: #fafafa;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title-left {
  display: flex;
  gap: 10px;
  align-items: center;
}

.title-left i {
  font-size: 22px;
  color: #111;
}

@media (max-width: 768px) {
  .assign-section {
    padding: 12px;
  }
}
</style>
