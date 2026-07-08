<template>
  <section class="salary-sheet-page">
    <main-layout>
      <div class="container-fluid px-4">
        <!-- Breadcrumb with enhanced styling -->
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
                  <span class="text-secondary">Salary</span>
                </li>
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  Salary Sheet
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Statistics Cards -->
        <div class="row g-3 mb-4">
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                    <i class="bx bx-group fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Employees</span>
                    <h4 class="mb-0 fw-bold">{{ listData ? listData.length : 0 }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-success text-white rounded-3 me-3">
                    <i class="bx bx-dollar-circle fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Payroll</span>
                    <h4 class="mb-0 fw-bold">{{ formatCurrency(totalPayroll) }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-info text-white rounded-3 me-3">
                    <i class="bx bx-calendar-check fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Active Employees</span>
                    <h4 class="mb-0 fw-bold">{{ activeEmployees }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-warning text-white rounded-3 me-3">
                    <i class="bx bx-trending-up fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Avg. Salary</span>
                    <h4 class="mb-0 fw-bold">{{ formatCurrency(averageSalary) }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <!-- Card Header with Gradient -->
          <div class="card-header bg-gradient-primary text-white p-4 border-0">
            <div class="row align-items-center">
              <div class="col-md-4">
                <h4 class="mb-0 fw-bold">
                  <i class="bx bx-receipt me-2"></i>Salary Management
                </h4>
                <p class="text-white-50 mb-0 mt-1 small">
                  Manage and generate salary sheets for employees
                </p>
              </div>
              <div class="col-md-8">
                <div class="d-flex justify-content-end gap-2">
                  <button 
                    class="btn btn-light btn-sm px-4 py-2 rounded-pill fw-semibold"
                    @click="showFestiveModalToggle()"
                  >
                    <i class="bx bx-plus-circle me-2"></i>Generate Festive Bonus Sheet
                  </button>
                  <button 
                    class="btn btn-light btn-sm px-4 py-2 rounded-pill fw-semibold"
                    @click="createLastMonthRecord()"
                  >
                    <i class="bx bx-plus-circle me-2"></i>Generate Salary Sheet
                  </button>
                  <button 
                    class="btn btn-outline-light btn-sm px-4 py-2 rounded-pill fw-semibold"
                    @click="sendAttendenceReportToHr()"
                  >
                    <i class="bx bx-send me-2"></i>Send Attendance Report
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Filter Section -->
          <div class="card-body p-4 border-bottom bg-light">
            <div class="row g-3">
              <div class="col-md-4">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-search me-1"></i>Search Employee
                </label>
                <input 
                  type="text" 
                  class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                  placeholder="Name, Email, or Phone..."
                  v-model="search.name"
                  @input="filterEmployees"
                >
              </div>
              <!-- <div class="col-md-2">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-briefcase me-1"></i>Department
                </label>
                <select class="form-select form-select-sm rounded-3 border-0 shadow-sm" v-model="search.department">
                  <option value="">All Departments</option>
                  <option v-for="dept in departments" :key="dept.id" :value="dept.id">{{ dept.name }}</option>
                </select>
              </div> -->
              <div class="col-md-3">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-tag me-1"></i>Designation
                </label>
                <select class="form-select form-select-sm rounded-3 border-0 shadow-sm" v-model="search.designation">
                  <option value="">All Designations</option>
                  <option v-for="des in designations" :key="des.id" :value="des.id">{{ des.name }}</option>
                </select>
              </div>
              <div class="col-md-3">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-user-check me-1"></i>Status
                </label>
                <select class="form-select form-select-sm rounded-3 border-0 shadow-sm" v-model="search.status">
                  <option value="">All Status</option>
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </select>
              </div>
              <div class="col-md-2 d-flex align-items-end gap-2">
                <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm flex-grow-1" @click="applyFilters">
                  <i class="bx bx-filter-alt me-2"></i>Apply
                </button>
                <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="resetFilters">
                  <i class="bx bx-reset"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- Table Section -->
          <div class="card-body p-0">
            <div class="table-responsive wait_me_list_data">
              <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                  <tr>
                    <th class="ps-4" width="50">#</th>
                    <th width="250">Employee Details</th>
                    <th>Contact Info</th>
                    <!-- <th>Department</th> -->
                    <th>Designation</th>
                    <th>Joining Date</th>
                    <th class="text-end pe-4">Current Salary</th>
                    <th>Status</th>
                    <th class="text-center" width="100">Actions</th>
                  </tr>
                </thead>
                <tbody class="border-top-0">
                  <tr v-if="filteredListData && filteredListData.length > 0" 
                      v-for="(item, index) in filteredListData" 
                      :key="item.id"
                      class="cursor-pointer">
                    <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                    <td>
                      <div class="d-flex align-items-center">
                        <div class="avatar avatar-md me-3">
                          <img 
                            v-if="item.avatar && item.avatar.url" 
                            :src="item.avatar.url" 
                            class="rounded-circle" 
                            :alt="item.first_name"
                            style="width: 45px; height: 45px; object-fit: cover;"
                          >
                          <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                                style="width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                            {{ item.first_name.charAt(0) }}{{ item.last_name ? item.last_name.charAt(0) : '' }}
                          </span>
                        </div>
                        <div>
                          <h6 class="mb-1 fw-semibold">{{ item.first_name }} {{ item.last_name }}</h6>
                          <div class="d-flex flex-wrap gap-2">
                            <span class="badge bg-light text-dark rounded-pill px-2 py-1">
                              <i class="bx bx-id-card me-1"></i>{{ item.employee_code || 'N/A' }}
                            </span>
                            <span class="badge bg-light text-dark rounded-pill px-2 py-1" v-if="item.nickname">
                              <i class="bx bx-user me-1"></i>{{ item.nickname }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="d-flex flex-column gap-1">
                        <span class="small" v-if="item.email">
                          <i class="bx bx-envelope text-muted me-1"></i>{{ item.email }}
                        </span>
                        <span class="small" v-if="item.parsed_primary_phone">
                          <i class="bx bx-phone text-muted me-1"></i>{{ item.parsed_primary_phone }}
                        </span>
                        <span class="small" v-if="item.parsed_secondary_phone">
                          <i class="bx bx-mobile text-muted me-1"></i>{{ item.parsed_secondary_phone }}
                        </span>
                      </div>
                    </td>
                    <!-- <td>
                      <span class="badge bg-info bg-opacity-10 text-info px-3 py-2 rounded-pill">
                        {{ item  }}
                      </span>
                    </td> -->
                    <td>
                      <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                        {{ item.designation && item.designation.name }}
                      </span>
                      <div class="small text-muted mt-1" v-if="item.grade_id">
                         {{ cn (item, 'company_payroll_structure.name', '') }}
                      </div>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <i class="bx bx-calendar text-muted me-2"></i>
                        <div>
                          <div>{{ formatDate(item.joining_date) }}</div>
                          <small class="text-muted">{{ getTenure(item.joining_date) }}</small>
                        </div>
                      </div>
                    </td>
                    <td class="text-end pe-4">
                      <div>
                        <span class="fw-bold text-primary fs-5">
                          {{ formatCurrency(cn(item, 'emp_pay_histories.amount', '')) }}
                        </span>
                      </div>
                      <small class="text-muted" v-if="item.employee_salaries && item.employee_salaries.length">
                         <span title="Last Updated">{{ formatDate(item.employee_salaries[0].start_date) }}</span>
                      </small>
                    </td>
                    <td>
                      <span class="badge" :class="item.active ? 'bg-success' : 'bg-danger'">
                        {{ item.active ? 'Active' : 'Inactive' }}
                      </span>
                      <div class="small text-muted mt-1">
                        <i class="bx bx-time me-1"></i>{{ item.employment_status === 1 ? 'Permanent' : 'Contractual' }}
                      </div>
                    </td>
                    <td class="text-center">
                      <div class="btn-group" role="group">
                        <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          @click="showEmployeeHistoryModalToggle(item)"
                          title="View Salary Details"
                        >
                          <i class="bx bx-show text-primary"></i>
                        </button>
                        <!-- <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          @click="viewEmployeeDetails(item)"
                          title="View Full Details"
                        >
                          <i class="bx bx-detail text-info"></i>
                        </button>
                        <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle"
                          @click="generatePayslip(item)"
                          title="Generate Payslip"
                        >
                          <i class="bx bx-download text-success"></i>
                        </button> -->
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Empty State -->
                  <tr v-else-if="listData && listData.length === 0">
                    <td colspan="9" class="text-center py-5">
                      <div class="empty-state">
                        <i class="bx bx-data fs-1 text-muted mb-3"></i>
                        <h5 class="text-muted mb-2">No Employees Found</h5>
                        <p class="text-muted small mb-3">There are no employees to display at the moment.</p>
                        <button class="btn btn-primary btn-sm" @click="getListData">
                          <i class="bx bx-refresh me-2"></i>Refresh Data
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr v-else>
                    <td colspan="9" class="text-center py-5">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-3">Loading employee data...</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <!-- Pagination -->
            <div class="card-footer bg-white border-0 py-3" v-if="listData && listData.length > 0">
              <div class="row align-items-center">
                <div class="col-md-6">
                  <p class="small text-muted mb-0">
                    Showing <span class="fw-semibold">{{ pagination.from || 1 }}</span> to 
                    <span class="fw-semibold">{{ pagination.to || listData.length }}</span> of 
                    <span class="fw-semibold">{{ pagination.total || listData.length }}</span> employees
                  </p>
                </div>
                <div class="col-md-6">
                  <nav aria-label="Page navigation" class="float-end">
                    <ul class="pagination pagination-sm mb-0">
                      <li class="page-item" :class="{ disabled: pagination.current_page === 1 }">
                        <a class="page-link" href="#" @click.prevent="changePage(pagination.current_page - 1)">
                          <span aria-hidden="true">&laquo;</span>
                        </a>
                      </li>
                      <li class="page-item" v-for="page in pagination.last_page" :key="page" 
                          :class="{ active: pagination.current_page === page }">
                        <a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a>
                      </li>
                      <li class="page-item" :class="{ disabled: pagination.current_page === pagination.last_page }">
                        <a class="page-link" href="#" @click.prevent="changePage(pagination.current_page + 1)">
                          <span aria-hidden="true">&raquo;</span>
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main-layout>

    <!-- Salary Details Modal -->
    <b-modal size="lg" ref="payrollModel" hide-footer centered title="Salary Details" class="salary-modal">
      <template #modal-title>
        <div class="d-flex align-items-center">
          <div class="avatar avatar-md me-3">
            <img 
              v-if="selectedEmployee && selectedEmployee.avatar && selectedEmployee.avatar.url" 
              :src="selectedEmployee.avatar.url" 
              class="rounded-circle" 
              :alt="selectedEmployee.first_name"
              style="width: 45px; height: 45px; object-fit: cover;"
            >
            <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                  style="width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
              {{ selectedEmployee ? selectedEmployee.first_name.charAt(0) + (selectedEmployee.last_name ? selectedEmployee.last_name.charAt(0) : '') : '' }}
            </span>
          </div>
          <div>
            <h5 class="mb-0 fw-bold">Salary Breakdown</h5>
            <p class="text-muted small mb-0">{{ selectedEmployee ? selectedEmployee.first_name + ' ' + selectedEmployee.last_name : '' }}</p>
            <p class="text-muted small mb-0" v-if="selectedEmployee && selectedEmployee.designation">
              {{ cn(selectedEmployee, 'designation.name', '')}} | ID: {{ cn(selectedEmployee, 'employee_code', '') }}
            </p>
          </div>
        </div>
      </template>

      <div class="modal-body p-4">
        <!-- Employee Summary -->
        <div class="row mb-4">
          <div class="col-md-12">
            <div class="bg-light p-3 rounded-3">
              <div class="row g-3">
                <div class="col-md-3">
                  <label class="text-muted small mb-1">Joining Date</label>
                  <p class="fw-semibold mb-0">{{ formatDate(cn(selectedEmployee, 'joining_date', '')) }}</p>
                </div>
                <div class="col-md-3">
                  <label class="text-muted small mb-1">Department</label>
                  <p class="fw-semibold mb-0">{{ cn(selectedEmployee, 'designation.name', '') }}</p>
                </div>
                <div class="col-md-3">
                  <label class="text-muted small mb-1">Employment Status</label>
                  <p class="fw-semibold mb-0">{{ selectedEmployee && selectedEmployee.employment_status === 1 ? 'Permanent' : 'Contractual' }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Date and Total Info -->
        <!-- <div class="row mb-4">
          <div class="col-md-6">
            <div class="info-box bg-light p-3 rounded-3">
              <label class="text-muted small mb-1">Effective Date</label>
              <div class="d-flex align-items-center">
                <i class="bx bx-calendar text-primary me-2"></i>
                <span class="fw-semibold">{{ formatDate(selectedEmployee.effective_date) || 'Not Set' }}</span>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-box bg-light p-3 rounded-3">
              <label class="text-muted small mb-1">Total Amount</label>
              <div class="d-flex align-items-center">
                <i class="bx bx-dollar text-success me-2"></i>
                <span class="fw-bold text-success fs-5">{{ formatCurrency(totalAmount) }}</span>
              </div>
            </div>
          </div>
        </div> -->

        <!-- Payroll Items Table -->
        <div class="table-responsive">
          <table class="table table-bordered align-middle">
            <thead class="bg-primary text-white">
              <tr>
                <th width="60" class="text-white">#</th>
                <th class="text-white">Payroll Head</th>
                <th class="text-end text-white pe-4">Amount ({{ getCurrencySymbol() }})</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="gradeStructureListData && gradeStructureListData.length > 0" 
                  v-for="(item, index) in gradeStructureListData" 
                  :key="index">
                <td class="fw-medium">{{ index + 1 }}</td>
                <td>{{ item.payroll_head ? item.payroll_head.name : 'N/A' }}</td>
                <td class="text-end pe-4">
                  <input
                    type="number"
                    v-model="item.amount"
                    @input="calculateTotal"
                    placeholder="0.00"
                    class="form-control form-control-sm text-end"
                    min="0"
                    step="0.01"
                  />
                </td>
              </tr>
              <tr v-else>
                <td colspan="3" class="text-center py-4">
                  <i class="bx bx-info-circle text-warning fs-4 mb-2"></i>
                  <p class="text-muted mb-0">No payroll items found for this employee.</p>
                </td>
              </tr>
            </tbody>
            <tfoot class="table-light">
              <tr>
                <th colspan="2" class="text-end fw-bold">Total Amount:</th>
                <th class="text-end pe-4 fw-bold text-primary fs-5">{{ formatCurrency(totalAmount) }}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <template #modal-footer>
        <div class="modal-footer border-0 pt-0">
          <button
            type="button"
            class="btn btn-light px-4 py-2 rounded-3"
            @click="$refs.payrollModel.hide()"
          >
            <i class="bx bx-x me-2"></i>Cancel
          </button>
          <button
            type="button"
            class="btn btn-primary px-4 py-2 rounded-3"
            @click="storeData()"
          >
            <i class="bx bx-save me-2"></i>Save Changes
          </button>
        </div>
      </template>
    </b-modal>

     <!-- Salary Details Modal -->
<!-- Festive Payroll Modal -->
<b-modal 
  size="lg" 
  ref="festivePayrollModel" 
  centered 
  title="Festive Payroll" 
  class="salary-modal"
  ok-only
  ok-title="Save Changes"
  cancel-title="Cancel"
  @ok="saveFestivePayroll"
  @cancel="closeFestiveModal"
>
  <template #modal-title>
    <div class="d-flex align-items-center">
      <div>
        <h5 class="mb-0 fw-bold">Festive Payroll Details</h5>
        <p class="text-muted small mb-0">Enter festive payroll information</p>
      </div>
    </div>
  </template>

  <div class="modal-body p-4">
    <div class="row g-3">
      <!-- Festive Name Input -->
      <div class="col-md-6">
        <label class="form-label fw-semibold mb-2">Festive Name <span class="text-danger">*</span></label>
        <input 
          type="text" 
          v-model="formData.festiveName" 
          class="form-control" 
          placeholder="Enter festive name (e.g., Eid, Baisakhi)"
        />
      </div>

      <!-- Year Dropdown -->
      <div class="col-md-6">
        <label class="form-label fw-semibold mb-2">Year <span class="text-danger">*</span></label>
        <select v-model="formData.year" class="form-select">
          <option value="">Select Year</option>
          <option v-for="year in yearOptions" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>
    </div>
  </div>
</b-modal>

  </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Swal from "sweetalert2";
import moment from 'moment';

export default {
  name: "SalarySheet",
  metaInfo: {
    titleTemplate: "%s | Salary Sheet",
  },
  components: {
    MainLayout,
  },
  data() {
    return {
      gradeStructureListData: [],
      totalAmount: 0,
      listData: [],
      filteredListData: [],
      selectedEmployee: null,
      showFilter: true,
      search: {
        name: "",
        department: "",
        designation: "",
        status: ""
      },
      effective_date: '',
      flatPickrConfigsd: {
        defaultDate: 'today',
        dateFormat: "d m Y",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        from: 1,
        to: 10,
        total: 0
      },
      departments: [],
      designations: [],
       saving: false,
    formData: {
      name: '',
      festiveName: '',
      year: ''
    },
    yearOptions: ['2026', '2027', '2028', '2029', '2030']
    };
  },
  computed: {
    totalPayroll() {
      if (!this.listData) return 0;
      return this.listData.reduce((sum, emp) => sum + (parseFloat(emp.current_salary) || 0), 0);
    },
    activeEmployees() {
      if (!this.listData) return 0;
      return this.listData.filter(emp => emp.active === 1).length;
    },
    averageSalary() {
      if (!this.listData || this.listData.length === 0) return 0;
      return this.totalPayroll / this.listData.length;
    }
  },
  methods: {
    // formatCurrency(value) {
    //   if (!value && value !== 0) return '0.00';
    //   let x = parseFloat(value).toFixed(2);
    //   let afterPoint = x.split('.')[1]; // decimal part
    //   let beforePoint = x.split('.')[0]; // integer part

    //   let lastThree = beforePoint.slice(-3);
    //   let otherNumbers = beforePoint.slice(0, -3);
    //   if (otherNumbers !== '') {
    //       lastThree = ',' + lastThree;
    //   }
    //   let formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    //   return formatted + '.' + afterPoint;
    // },

    formatCurrency(value) {
      if (!value && value !== 0) return '0.00';

      return parseFloat(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    
    getCurrencySymbol() {
      return '$'; // Change this based on your currency
    },
    
    getTenure(joiningDate) {
      if (!joiningDate) return '';
      const join = moment(joiningDate);
      const now = moment();
      const years = now.diff(join, 'years');
      const months = now.diff(join, 'months') % 12;
      
      if (years > 0) {
        return `${years}y ${months}m`;
      } else if (months > 0) {
        return `${months}m`;
      } else {
        const days = now.diff(join, 'days');
        return `${days}d`;
      }
    },
    
    generatePayslip(item) {
      this.alert('Payslip generation feature coming soon!', 'info');
    },
    
    viewEmployeeDetails(item) {
      this.alert('Employee details view coming soon!', 'info');
    },
    
    filterEmployees() {
      let filtered = [...this.listData];
      
      if (this.search.name) {
        const searchTerm = this.search.name.toLowerCase();
        filtered = filtered.filter(emp => 
          emp.first_name.toLowerCase().includes(searchTerm) ||
          (emp.last_name && emp.last_name.toLowerCase().includes(searchTerm)) ||
          (emp.email && emp.email.toLowerCase().includes(searchTerm)) ||
          (emp.employee_code && emp.employee_code.toLowerCase().includes(searchTerm)) ||
          (emp.primary_phone && emp.primary_phone.includes(searchTerm))
        );
      }
      
      if (this.search.department) {
        filtered = filtered.filter(emp => 
          emp.designation && emp.designation.department_id == this.search.department
        );
      }
      
      if (this.search.designation) {
        filtered = filtered.filter(emp => 
          emp.designation_id == this.search.designation
        );
      }
      
      if (this.search.status !== "") {
        filtered = filtered.filter(emp => emp.active == this.search.status);
      }
      
      this.filteredListData = filtered;
    },
    
    applyFilters() {
      this.filterEmployees();
    },
    
    resetFilters() {
      this.search = {
        name: "",
        department: "",
        designation: "",
        status: ""
      };
      this.filteredListData = [...this.listData];
    },
    
    changePage(page) {
      if (page < 1 || page > this.pagination.last_page) return;
      this.pagination.current_page = page;
      this.getListData(page);
    },

    createLastMonthRecord: async function() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/create-last-month-record");
      let jq = ref.jq();
      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.post(url);
        await ref.getListData();
        ref.alert(res.msg, 'success');
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    sendAttendenceReportToHr: async function() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/attendance-report-summary");
      let jq = ref.jq();
      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.post(url);
        ref.alert(res.msg, 'success');
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    showEmployeeHistoryModalToggle(item) {
      this.selectedEmployee = item;
      
      if (!item.payroll_breakdowns || !item.payroll_breakdowns.length) {
        this.gradeStructureListData = [];
        this.totalAmount = '0.00';
        this.$refs.payrollModel.show();
        return;
      }

      const latestGroupId = Math.max(
        ...item.payroll_breakdowns.map(b => b.group_id)
      );

      this.gradeStructureListData = item.payroll_breakdowns.filter(
        b => b.group_id === latestGroupId
      ).map(b => ({...b}));

      let amount = 0;
      this.gradeStructureListData.forEach(b => {
        amount += parseFloat(b.amount || 0);
      });

      this.effective_date = this.gradeStructureListData.length > 0
        ? this.gradeStructureListData[0].effective_date
        : null;

      this.totalAmount = amount.toFixed(2);
      this.$refs.payrollModel.show();
    },

    showFestiveModalToggle(item) {
      
      this.$refs.festivePayrollModel.show();
    },

    storeData: async function() {
      let ref = this;
      let jq = ref.jq();
      try {
        let objs = {
          effective_date: this.effective_date,
          params: this.gradeStructureListData
        };

        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_salary_breakdown_data'), objs);

        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        });
        
        await this.getListData();
        this.$refs.payrollModel.hide();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },

saveFestivePayroll: async function() {
  let ref = this;
  
  // Validate required fields
  if (!this.formData.festiveName) {
    ref.alert("Please enter festive name", "error");
    return;
  }
  
  if (!this.formData.year) {
    ref.alert("Please select year", "error");
    return;
  }
  
  this.saving = true;
  
  try {
    let objs = {
      festive_name: this.formData.festiveName,
      year: this.formData.year
    };

    let res = await ref.jq().post(ref.apiUrl('api/v1/client/ajax/save_festive_payroll'), objs);

    Swal.fire({
      icon: 'success',
      title: res.msg || 'Festive payroll saved successfully!',
      showConfirmButton: false,
      timer: 1500
    });
    
    // Reset form
    this.formData = {
      name: '',
      festiveName: '',
      year: ''
    };
    
    // Close modal
    this.$refs.festivePayrollModel.hide();
    
    // Refresh your list data if needed
    if (this.getListData) {
      await this.getListData();
    }
    
  } catch (err) {
    ref.alert(ref.err_msg(err), "error");
  } finally {
    this.saving = false;
  }
},

closeFestiveModal() {
  this.formData = {
    name: '',
    festiveName: '',
    year: ''
  };
  this.saving = false;
  this.$refs.festivePayrollModel.hide();
},
    

    getListData: async function(page = 1) {
      let ref = this;
      let url = ref.apiUrl(`api/v1/client/ajax/current_employee_list_with_pagination_mini_version?page=${page}`);
      let jq = ref.jq();
      
      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);

        this.listData = (res.data.employees.data || []).map(emp => {
          let currentSalary = 0;

          if (emp.payroll_breakdowns && emp.payroll_breakdowns.length) {
            const latestGroupId = Math.max(
              ...emp.payroll_breakdowns.map(b => b.group_id)
            );

            currentSalary = emp.payroll_breakdowns
              .filter(b => b.group_id === latestGroupId)
              .reduce((sum, b) => sum + Number(b.amount), 0);
          }

          return {
            ...emp,
            current_salary: currentSalary
          };
        });
        
        // Extract unique departments and designations for filters
        this.extractFilters();
        this.filteredListData = [...this.listData];
        
        // Update pagination
        this.pagination = {
          current_page: res.data.employees.current_page,
          last_page: res.data.employees.last_page,
          from: res.data.employees.from,
          to: res.data.employees.to,
          total: res.data.employees.total
        };
        
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },
    
    extractFilters() {
      const deptMap = new Map();
      const desigMap = new Map();
      
      this.listData.forEach(emp => {
        if (emp.designation) {
          if (emp.designation.department && !deptMap.has(emp.designation.department.id)) {
            deptMap.set(emp.designation.department.id, {
              id: emp.designation.department.id,
              name: emp.designation.department.name
            });
          }
          
          if (!desigMap.has(emp.designation.id)) {
            desigMap.set(emp.designation.id, {
              id: emp.designation.id,
              name: emp.designation.name
            });
          }
        }
      });
      
      this.departments = Array.from(deptMap.values());
      this.designations = Array.from(desigMap.values());
    },

    formatDate(date) {
      if (!date) return '-';
      const d = new Date(date);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    },

    calculateTotal() {
      let amount = 0;
      for (let i = 0; i < this.gradeStructureListData.length; i++) {
        amount += parseFloat(this.gradeStructureListData[i].amount || 0);
      }
      this.totalAmount = parseFloat(amount).toFixed(2);
    },

    alert(msg, type = 'success') {
      Swal.fire({
        icon: type,
        title: msg,
        showConfirmButton: false,
        timer: 1500
      });
    }
  },
  
  created: function() {
    this.setup_urls();
    this.effective_date = moment().format('DD MM YYYY');
  },
  
  mounted: function() {
    this.getListData();
  },
};
</script>

<style scoped>
/* Custom styles to enhance the design */
.salary-sheet-page {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.bg-gradient-success {
  background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
}

.bg-gradient-info {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}

.bg-gradient-warning {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.text-white-50 {
  color: rgba(255, 255, 255, 0.7) !important;
}

.avatar {
  width: 45px;
  height: 45px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.avatar-md {
  width: 45px;
  height: 45px;
}

.avatar-sm {
  width: 36px;
  height: 36px;
}

.avatar-initial {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.875rem;
}

.cursor-pointer {
  cursor: pointer;
}

.cursor-pointer:hover {
  background-color: rgba(102, 126, 234, 0.05);
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.empty-state {
  padding: 2rem;
  text-align: center;
}

.empty-state i {
  font-size: 3rem;
  color: #dee2e6;
}

/* Table styles */
.table th {
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6c757d;
  border-bottom-width: 1px;
  padding: 1rem 0.75rem;
  white-space: nowrap;
}

.table td {
  padding: 1rem 0.75rem;
  vertical-align: middle;
}

/* Modal styles */
.modal-body {
  max-height: 70vh;
  overflow-y: auto;
}

.info-box {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
}

/* Badge styles */
.badge {
  font-weight: 500;
  font-size: 0.75rem;
}

/* Button group */
.btn-group {
  gap: 0.25rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .card-header .row > div:last-child {
    margin-top: 1rem;
  }
  
  .card-header .d-flex {
    justify-content: flex-start !important;
  }
  
  .table {
    min-width: 1200px;
  }
}

/* Pagination styles */
.pagination {
  margin-bottom: 0;
}

.page-link {
  border: none;
  padding: 0.5rem 0.75rem;
  color: #6c757d;
  font-weight: 500;
}

.page-item.active .page-link {
  background-color: #667eea;
  border-color: #667eea;
}

.page-item.disabled .page-link {
  color: #dee2e6;
}

/* Avatar image styles */
.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

/* Salary modal specific styles */
.salary-modal .modal-content {
  border: none;
  border-radius: 1rem;
}

.salary-modal .modal-header {
  border-bottom: 1px solid #e9ecef;
  padding: 1.5rem;
}

.salary-modal .modal-footer {
  border-top: 1px solid #e9ecef;
  padding: 1.5rem;
}
</style>