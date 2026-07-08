<template>
  <section class="leave-report-page">
    <main-layout>
      <div class="container-fluid px-4">
        <!-- Breadcrumb -->
        <div class="row mb-4">
          <div class="col-12">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb bg-transparent p-0 mb-0">
                <li class="breadcrumb-item">
                  <router-link to="/dashboard" class="text-secondary">
                    <i class="bx bx-home-alt me-1"></i>Dashboard
                  </router-link>
                </li>
                <li class="breadcrumb-item">
                  <span class="text-secondary">HR</span>
                </li>
                <li class="breadcrumb-item">
                  <span class="text-secondary">Leave</span>
                </li>
                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                  <i class="bx bx-calendar-check me-1"></i>Leave Report
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Summary Cards -->
        <!-- <div class="row g-3 mb-4">
          <div class="col-md-4">
            <div class="summary-card">
              <div class="summary-icon bg-info">
                <i class="bx bx-calendar-check"></i>
              </div>
              <div class="summary-content">
                <span class="summary-label">Total Leave</span>
                <span class="summary-value">{{ total_leave }}</span>
                <span class="summary-sub">{{ selectedYear }} leave count</span>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="summary-card">
              <div class="summary-icon bg-danger">
                <i class="bx bx-user-x"></i>
              </div>
              <div class="summary-content">
                <span class="summary-label">Total Absent</span>
                <span class="summary-value">{{ total_absent }}</span>
                <span class="summary-sub">{{ selectedYear }} absent count</span>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="summary-card">
              <div class="summary-icon bg-primary">
                <i class="bx bx-buildings"></i>
              </div>
              <div class="summary-content">
                <span class="summary-label">Company Leave Days</span>
                <span class="summary-value">{{ company.days || 0 }}</span>
                <span class="summary-sub">Default annual allowance</span>
              </div>
            </div>
          </div>
        </div> -->

        <!-- Filter Card -->
        <div class="filter-card mb-4">
          <div class="filter-card-body">
            <div class="row g-3 align-items-end">
              <div class="col-md-3">
                <label class="form-label">Select Year</label>
                <div class="year-selector">
                  <select v-model="selectedYear" class="year-select" @change="filterByYear">
                    <option v-for="year in availableYears" :key="year" :value="year">
                      {{ year }}
                    </option>
                  </select>
                  <i class="bx bx-chevron-down selector-icon"></i>
                </div>
              </div>

              <div class="col-md-3">
                <label class="form-label">Select Employee</label>
                  <treeselect 
                      v-model="form_data.employee_id" 
                      :options="sort_alphabetical_employeeList" 
                      placeholder="Select employee"
                      class="treeselect-custom"
                      :append-to-body="true"
                      :clearable="true"
                    />
              </div>
              

              <div class="col-md-3">
                <label class="form-label">Date Range (Optional)</label>
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-calendar-range"></i>
                  </span>
                  <flat-pickr
                    class="form-control border-start-0 ps-0"
                    v-model="form_data.filterDate"
                    :config="configs"
                    placeholder="Select date range"
                  ></flat-pickr>
                </div>
              </div>

              <div class="col-md-3">
                <div class="d-flex gap-2">
                  <button class="btn btn-primary flex-grow-1" @click="filterDate">
                    <i class="bx bx-search me-1"></i> Apply
                  </button>
                  <button class="btn btn-outline-secondary" @click="resetFilter">
                    <i class="bx bx-reset"></i>
                  </button>
                  <button class="btn btn-success" @click="downloadPDF">
                    <i class="bx bx-download"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Leave History Card -->
        <div class="report-card">
          <div class="report-header">
            <div class="header-left">
              <h5 class="mb-0 fw-bold">
                <i class="bx bx-history text-primary me-2"></i>
                Leave History
              </h5>
              <span class="total-badge" v-if="paginate_data">
                <i class="bx bx-calendar-event me-1"></i>
                <!-- {{ selectedYear }} - Total {{ paginate_data.total || 0 }} records -->
                {{ selectedYear }}
              </span>
            </div>
          </div>

          <div class="table-responsive wait_me_list_data">
            <table class="table report-table" id="leaveReportTable">
              <thead>
                <tr>
                  <th width="50">#</th>
                  <th>Employee Information</th>
                  <th class="text-center">Allowance</th>
                  <th class="text-center">Leave</th>
                  <th class="text-center">Absent</th>
                  <th class="text-center">Balance</th>
                  <th class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="attendance_list === null">
                  <td colspan="7" class="text-center py-5">
                    <div class="empty-state">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-2">Loading leave data...</p>
                    </div>
                  </td>
                </tr>

                <tr v-else-if="attendance_list && !attendance_list.length">
                  <td colspan="7" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bx bx-calendar-x fs-1 text-muted mb-3"></i>
                      <h6 class="text-muted mb-2">No leave records found</h6>
                      <p class="text-muted small">No leave data available for {{ selectedYear }}</p>
                    </div>
                  </td>
                </tr>

                <tr v-else v-for="(item, index) in attendance_list" :key="index" class="report-row">
                  <td class="align-middle">
                    <span class="row-number">
                      {{
                        (((paginate_data && paginate_data.current_page ? paginate_data.current_page : 1) - 1)
                        * (paginate_data && paginate_data.per_page ? paginate_data.per_page : 10))
                        + index + 1
                      }}
                    </span>
                  </td>

                  <td class="align-middle">
                    <div class="employee-info-card">
                      <!-- {{  item }} -->
                      <div class="employee-avatar-lg">
                        <div
                          class="avatar-initial"
                          :style="{ background: getAvatarColor(item.employee ? item.employee.first_name : '') }"
                        >
                          {{ getInitials(item.employee ? item.employee.first_name : '', item.employee ? item.employee.last_name : '') }}
                        </div>
                      </div>

                      <div class="employee-details-full">
                        <div class="employee-name-full">
                          {{ item.employee ? item.employee.first_name : '' }}
                          {{ item.employee ? item.employee.last_name : '' }}
                        </div>

                        <div class="employee-meta-info">
                          <span class="meta-badge">
                            <i class="bx bx-id-card"></i>
                            ID: {{ item.employee ? item.employee.employee_code || 'N/A' : 'N/A' }}
                          </span>

                          <span class="meta-badge" v-if="item.employee && item.employee.primary_phone">
                            <i class="bx bx-phone"></i>
                            {{ item.employee.primary_phone }}
                          </span>

                          <span class="meta-badge" v-if="item.employee && item.employee.email">
                            <i class="bx bx-envelope"></i>
                            {{ item.employee.email }}
                          </span>
                        </div>

                        <div class="employee-dept" v-if="item.employee && item.employee.department">
                          <i class="bx bx-building"></i>
                          {{ item.employee.department.name || 'N/A' }}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td class="text-center align-middle">
                    <span class="stat-number allowance">{{ item.allowance || 0 }}</span>
                  </td>

                  <td class="text-center align-middle">
                    <span class="stat-number leave-count">{{ item.leave_days || 0 }}</span>
                  </td>

                  <td class="text-center align-middle">
                    <span class="stat-number absent-count">{{ item.absent_days || 0 }}</span>
                  </td>

                  <td class="text-center align-middle">
                    <span
                      class="balance-badge"
                      :class="getBalanceClass(item.allowance, item.leave_days, item.absent_days)"
                    >
                      {{ item.balance || 0 }} days
                    </span>
                  </td>

                  <td class="text-center align-middle">
                    <router-link
                      :to="`/hr/employees/details/${hash_id(item.employee ? item.employee.id : '')}`"
                      class="view-details-btn"
                      title="View Details"
                    >
                      <i class="bx bx-show"></i> View
                    </router-link>
                  </td>
                </tr>
              </tbody>
            </table>

            <!-- Pagination -->
            <div v-if="attendance_list && attendance_list.length" class="pagination-wrapper">
              <div class="pagination-info">
                Showing
                {{ ((paginate_data.current_page - 1) * paginate_data.per_page) + 1 }}
                to
                {{ Math.min(paginate_data.current_page * paginate_data.per_page, paginate_data.total) }}
                of {{ paginate_data.total }} entries
              </div>

              <b-pagination
                v-model="paginate_data.currentPage"
                :total-rows="paginate_data.totalRows"
                :per-page="paginate_data.perPage"
                @input="handlePagination"
                size="sm"
                class="custom-pagination"
              ></b-pagination>
            </div>
          </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { BFormCheckbox, BPagination } from "bootstrap-vue";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import html2pdf from "html2pdf.js";

export default {
  name: "LeaveReport",
  metaInfo: {
    titleTemplate: "%s | Leave Report",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    BPagination,
    flatPickr,
  },
  data() {
    return {
      listData: null,
      attendance_list: null,
      paginate_data: null,
      company: {},
      total_absent: 0,
      total_leave: 0,
      selectedYear: new Date().getFullYear(),
      availableYears: [],
      configs: {
        mode: "range",
        dateFormat: "Y-m-d",
        altFormat: "F j, Y",
        altInput: true,
        maxDate: "today",
      },
      form_data: {
        filterDate: null,
        year: new Date().getFullYear(),
        employee_id: null,
      },
      currentPage: 1,
      perPage: 10,
      employeeList: [],
    };
  },
  created() {
    this.setup_urls();
    this.generateYears();
  },
  computed: {
    sort_alphabetical_employeeList() {
      return this.employeeList.sort((a, b) => a.label.localeCompare(b.label));
    }
  },
  mounted() {
    this.getListData();
    this.getEmployees();

  },
  methods: {
    generateYears() {
      const currentYear = new Date().getFullYear();
      for (let i = currentYear - 5; i <= currentYear + 1; i++) {
        this.availableYears.push(i);
      }
    },

    getInitials(firstName, lastName) {
      if (!firstName && !lastName) return "U";
      const first = firstName ? firstName.charAt(0).toUpperCase() : "";
      const last = lastName ? lastName.charAt(0).toUpperCase() : "";
      return first + last || "U";
    },

    getAvatarColor(name) {
      if (!name) return "#667eea";
      const colors = [
        "#667eea",
        "#f59e0b",
        "#10b981",
        "#ef4444",
        "#8b5cf6",
        "#ec4899",
        "#14b8a6",
        "#f97316",
        "#6b7280",
        "#3b82f6",
      ];
      const index = name.length % colors.length;
      return colors[index];
    },

    getBalanceClass(total, leave, absent) {
      const balance = this.getLeaveAllow(total, leave, absent);
      if (balance <= 0) return "balance-negative";
      if (balance <= 5) return "balance-warning";
      return "balance-positive";
    },

    getLeaveAllow(total, leave, absent) {
      return parseInt(total || 0) - (parseInt(leave || 0) + parseInt(absent || 0));
    },

    filterByYear() {
      this.form_data.year = this.selectedYear;
      this.currentPage = 1;
      this.getListData();
    },

    resetFilter() {
      this.selectedYear = new Date().getFullYear();
      this.form_data.filterDate = null;
      this.form_data.year = this.selectedYear;
      this.form_data.employee_id = null;
      this.currentPage = 1;
      this.getListData();
    },

    filterDate() {
      this.form_data.year = this.selectedYear;
      this.currentPage = 1;
      this.getListData();
    },

    handlePagination(page) {
      this.currentPage = page;
      this.getListData();
    },

    downloadPDF() {
      const element = document.getElementById("leaveReportTable");
      const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `leave_report_${this.selectedYear}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, letterRendering: true },
        jsPDF: { unit: "in", format: "a3", orientation: "landscape" },
      };
      html2pdf().set(opt).from(element).save();
    },

    async getListData() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_leave_report_new");
      let jq = ref.jq();

      const params = {
        year: this.form_data.year || this.selectedYear,
        date_range: this.form_data.filterDate,
        employee_id: this.form_data.employee_id,
        page: this.currentPage,
        per_page: this.perPage,
      };

      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url, params);

        if (res.data) {
          this.attendance_list = res.data.attendance_list.data || [];
          this.paginate_data = res.data.attendance_list || null;
          this.total_absent = res.data.total_absent || 0;
          this.total_leave = res.data.total_leave || 0;
          this.company = res.data.company || {};

          if (this.paginate_data) {
            this.paginate_data.currentPage = this.paginate_data.current_page;
            this.paginate_data.totalRows = this.paginate_data.total;
            this.paginate_data.perPage = this.paginate_data.per_page;
          }
        }
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    formatDateR(dateString) {
      if (dateString) {
        let date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, "0");
        const month = date.toLocaleString("default", { month: "short" });
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
      }
      return "N/A";
    },
    getEmployees: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list'));
        if (res.data.employees.length) {
          this.employeeList = res.data.employees.map(item => {
            return {
              id: item.id,
              label: `${item.first_name} ${item.last_name}${item.employee_code ? ' (' + item.employee_code + ')' : ''}`,
            };
          });
        }
      } catch (error) {
        this.alert(ref.err_msg(error), 'error');
      }
    }
  },
};
</script>

<style scoped>
.leave-report-page {
  background-color: #f8fafc;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Summary Cards */
.summary-card {
  background: white;
  border-radius: 20px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
  transition: all 0.3s ease;
}

.summary-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.05);
}

.summary-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}

.bg-info {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
}

.bg-primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.bg-warning {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.bg-danger {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.summary-content {
  flex: 1;
}

.summary-label {
  display: block;
  font-size: 0.75rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.25rem;
}

.summary-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.summary-sub {
  display: block;
  font-size: 0.7rem;
  color: #94a3b8;
  margin-top: 0.25rem;
}

/* Filter Card */
.filter-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
}

.filter-card-body {
  padding: 1.25rem;
}

.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.input-group-text {
  border: 1px solid #e2e8f0;
  color: #94a3b8;
  background: white;
}

.form-control,
.form-select {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
}

.form-control:focus,
.form-select:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Year Selector */
.year-selector {
  position: relative;
}

.year-select {
  width: 100%;
  padding: 0.6rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: #1e293b;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  appearance: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.year-select:hover {
  border-color: #667eea;
}

.year-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.selector-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
  color: #94a3b8;
  pointer-events: none;
}

/* Report Card */
.report-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
  overflow: hidden;
}

.report-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #edf2f7;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.total-badge {
  background: #f1f5f9;
  padding: 0.35rem 1rem;
  border-radius: 30px;
  font-size: 0.85rem;
  color: #475569;
  font-weight: 500;
}

/* Report Table */
.report-table {
  margin-bottom: 0;
}

.report-table thead th {
  background: #f8fafc;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #64748b;
  border-bottom: 2px solid #e2e8f0;
  padding: 1rem;
}

.report-table tbody td {
  padding: 1rem;
  vertical-align: middle;
  border-bottom: 1px solid #edf2f7;
}

.report-row {
  transition: background-color 0.2s;
}

.report-row:hover {
  background-color: #f8fafc;
}

.row-number {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #f1f5f9;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #475569;
}

/* Employee Info Card */
.employee-info-card {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.employee-avatar-lg .avatar-initial {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
  color: white;
}

.employee-details-full {
  flex: 1;
}

.employee-name-full {
  font-weight: 700;
  font-size: 1rem;
  color: #1e293b;
  margin-bottom: 0.25rem;
}

.employee-meta-info {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.25rem;
}

.meta-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.7rem;
  color: #64748b;
  background: #f1f5f9;
  padding: 0.15rem 0.5rem;
  border-radius: 30px;
}

.meta-badge i {
  font-size: 0.8rem;
}

.employee-dept {
  font-size: 0.7rem;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

/* Stat Numbers */
.stat-number {
  font-weight: 600;
  font-size: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 30px;
  display: inline-block;
}

.stat-number.allowance {
  background: #eef2ff;
  color: #667eea;
}

.leave-count {
  background: #fff3e0;
  color: #f59e0b;
}

.absent-count {
  background: #fef2f2;
  color: #ef4444;
}

/* Balance Badge */
.balance-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
}

.balance-positive {
  background: #e6f7e6;
  color: #10b981;
}

.balance-warning {
  background: #fff3e0;
  color: #f59e0b;
}

.balance-negative {
  background: #fef2f2;
  color: #ef4444;
}

/* View Details Button */
.view-details-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  background: #eef2ff;
  color: #667eea;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
}

.view-details-btn:hover {
  background: #667eea;
  color: white;
  text-decoration: none;
  transform: translateY(-1px);
}

/* Buttons */
.btn {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-outline-secondary {
  border: 1px solid #e2e8f0;
  color: #64748b;
  background: white;
}

.btn-outline-secondary:hover {
  background: #f8fafc;
  border-color: #cbd5e0;
  color: #1e293b;
}

.btn-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border: none;
  color: white;
}

.btn-success:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

/* Pagination */
.pagination-wrapper {
  padding: 1rem 1.5rem;
  border-top: 1px solid #edf2f7;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.pagination-info {
  font-size: 0.85rem;
  color: #64748b;
}

.custom-pagination :deep(.pagination) {
  margin-bottom: 0;
  gap: 0.25rem;
}

.custom-pagination :deep(.page-link) {
  border: 1px solid #e2e8f0;
  color: #64748b;
  border-radius: 6px;
  padding: 0.25rem 0.75rem;
  font-size: 0.8rem;
}

.custom-pagination :deep(.page-item.active .page-link) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

/* Empty State */
.empty-state {
  padding: 2rem;
  text-align: center;
}

.empty-state i {
  font-size: 3rem;
  color: #cbd5e1;
}

/* Gap Utility */
.gap-2 {
  gap: 0.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }

  .summary-card {
    margin-bottom: 1rem;
  }

  .report-table {
    min-width: 1000px;
  }

  .pagination-wrapper {
    flex-direction: column;
    align-items: flex-start;
  }

  .employee-info-card {
    flex-direction: column;
    align-items: flex-start;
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

.summary-card,
.filter-card,
.report-card {
  animation: fadeIn 0.3s ease-out;
}
</style>