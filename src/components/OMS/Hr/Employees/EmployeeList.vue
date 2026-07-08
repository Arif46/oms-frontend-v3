<template>
    <section class="employee-list-page">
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
                    <span class="text-secondary">Employees</span>
                  </li>
                  <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                    Employee List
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
                      <h4 class="mb-0 fw-bold">{{ totalRowCount }}</h4>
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
                      <i class="bx bx-user-check fs-4"></i>
                    </div>
                    <div>
                      <span class="text-muted small">Active</span>
                      <h4 class="mb-0 fw-bold text-success">{{ activeEmployeesCount }}</h4>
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
                      <i class="bx bx-user-x fs-4"></i>
                    </div>
                    <div>
                      <span class="text-muted small">Resigned</span>
                      <h4 class="mb-0 fw-bold text-warning">{{ resignedEmployeesCount }}</h4>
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
                      <i class="bx bx-building fs-4"></i>
                    </div>
                    <div>
                      <span class="text-muted small">Departments</span>
                      <h4 class="mb-0 fw-bold">{{ uniqueDepartmentsCount }}</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Designation Stats Cards -->
          <!-- <div class="row mb-4">
            <div class="col-12">
              <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div class="card-header bg-white py-3 border-0">
                  <div class="d-flex align-items-center">
                    <i class="bx bx-pie-chart-alt-2 text-primary me-2"></i>
                    <span class="fw-semibold">Employee Distribution by Designation</span>
                  </div>
                </div>
                <div class="card-body p-3">
                  <div class="d-flex flex-wrap gap-2">
                    <div v-for="(designation, index) in employeeDesignationList" :key="designation.id || index" class="stat-pill">
                      <span :class="['badge-stat', getBadgeClassByIndex(index)]">
                        <span class="stat-label">{{ designation.designation_name || 'No Designation' }}</span>
                        <span class="stat-count">{{ designation.total_employees || 0 }}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> -->

            <!-- Filter Card -->
            <div class="row mb-4">
              <div class="col-12">
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                  <div class="card-header bg-white py-3 border-0">
                    <div class="d-flex align-items-center">
                      <i class="bx bx-filter-alt text-primary me-2"></i>
                      <span class="fw-semibold">Filter Employees</span>
                    </div>
                  </div>
                  <div class="card-body p-4">
                    <div class="row g-3 align-items-end">
                      <div class="col-md-2">
                        <label class="form-label text-muted small fw-semibold mb-1">
                          <i class="bx bx-barcode me-1"></i>Employee Code
                        </label>
                        <input 
                          type="text" 
                          class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                          placeholder="Enter code"
                          v-model="search.employee_code"
                        >
                      </div>
                      <div class="col-md-2">
                        <label class="form-label text-muted small fw-semibold mb-1">
                          <i class="bx bx-user me-1"></i>Employee
                        </label>
                        <div class="treeselect-wrapper">
                          <treeselect 
                            v-model="search.employee_id" 
                            :options="sort_alphabetical_employeeList" 
                            placeholder="Select employee"
                            class="treeselect-custom"
                            :append-to-body="true"
                            :clearable="true"
                          />
                        </div>
                      </div>
                      <div class="col-md-2">
                        <label class="form-label text-muted small fw-semibold mb-1">
                          <i class="bx bx-calendar me-1"></i>Joining Date
                        </label>
                        <flat-pickr 
                          class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                          v-model="search.joining_date"
                          :config="{ 
                            maxDate: 'today',
                            dateFormat: 'Y-m-d',
                            altFormat: 'F j, Y',
                            altInput: true
                          }" 
                          placeholder="Select date"
                        />
                      </div>
                      <div class="col-md-2">
                        <label class="form-label text-muted small fw-semibold mb-1">
                          <i class="bx bx-check-circle me-1"></i>Status
                        </label>
                        <div class="treeselect-wrapper">
                          <treeselect 
                            v-model="search.status" 
                            :options="statusDropdownList"
                            placeholder="Select status"
                            class="treeselect-custom"
                            :append-to-body="true"
                            :clearable="true"
                          />
                        </div>
                      </div>
                      <!-- Search & Clear button: SAME LINE, right aligned -->
                      <div class="col-md-4 d-flex gap-2">
                        <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm" @click="searchData()">
                          <i class="bx bx-search me-2"></i>Search
                        </button>
                        <button class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" @click="clearSearchData()">
                          <i class="bx bx-reset me-2"></i>Clear
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
          <!-- Main Card -->
          <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
            <!-- Card Header -->
            <div class="card-header bg-gradient-primary text-white p-4 border-0">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <h4 class="mb-0 fw-bold">
                    <i class="bx bx-group me-2"></i>Employee Directory
                  </h4>
                  <p class="text-white-50 mb-0 mt-1 small">
                    Manage and view all employee information
                  </p>
                </div>
                <div class="col-md-4 text-end">
                  <router-link to="/hr/employees/add-or-update" class="btn btn-light btn-sm px-4 py-2 rounded-3 fw-semibold shadow-sm">
                    <i class="bx bx-plus-circle me-2"></i> Add New Employee
                  </router-link>
                </div>
              </div>
            </div>
  
            <!-- Table Section -->
            <div class="card-body p-0">
              <div class="table-responsive wait-me">
                <table class="table table-hover align-middle mb-0">
                  <thead class="bg-light">
                    <tr>
                      <th class="ps-4 text-center" width="60">SL</th>
                      <th width="300">Employee</th>
                      <th>Contact</th>
                      <th>Present Address</th>
                      <th class="text-center" width="100">Status</th>
                      <th class="text-center" width="150">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="border-top-0">
                    <!-- Loading State -->
                    <tr v-if="listData === null">
                      <td colspan="6" class="text-center py-5">
                        <div class="spinner-border text-primary" role="status">
                          <span class="visually-hidden">Loading...</span>
                        </div>
                        <p class="text-muted mt-2">Loading employees...</p>
                      </td>
                    </tr>
                    
                    <!-- Empty State -->
                    <tr v-else-if="listData && listData.length === 0">
                      <td colspan="6" class="text-center py-5">
                        <div class="empty-state">
                          <i class="bx bx-user-x fs-1 text-muted mb-3"></i>
                          <h5 class="text-muted mb-2">No Employees Found</h5>
                          <p class="text-muted small mb-3">Add your first employee using the button above.</p>
                        </div>
                      </td>
                    </tr>
                    
                    <!-- Data Rows -->
                    <tr v-else v-for="(item, index) in listData" :key="index" class="employee-row">
                      <td class="ps-4 text-center fw-medium text-muted">{{ index + pagination.slOffset }}</td>
                      <td>
                        <div class="d-flex align-items-center">
                          <div class="avatar avatar-md me-3" @click="employeeDetails(item)" style="cursor: pointer;">
                            <img 
                              v-if="item.avatar && item.avatar.exists" 
                              :src="item.avatar.url" 
                              class="rounded-circle" 
                              :alt="item.first_name"
                              style="width: 48px; height: 48px; object-fit: cover;"
                            >
                            <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                                  style="width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                              {{ item.avatar ? item.avatar.ni : (item.first_name ? item.first_name.charAt(0) : '') + (item.last_name ? item.last_name.charAt(0) : '') }}
                            </span>
                          </div>
                          <div class="employee-info" @click="employeeDetails(item)" style="cursor: pointer;">
                            <h6 class="mb-1 fw-semibold">
                              <span v-html="item.first_name"></span>
                              <span class="ms-1" v-if="item.last_name" v-html="item.last_name"></span>
                              <span class="ms-1" v-if="item.nickname">({{ item.nickname }})</span>
                            </h6>
                            <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                              <router-link :to="`/hr/employees/details/${hash_id(item.id)}`"
                                           v-tooltip="'Employee Code'"
                                           class="badge bg-primary bg-opacity-10 text-white text-decoration-none px-2 py-1">
                                <i class="bx bx-id-card me-1"></i>{{ item.employee_code }}
                              </router-link>
                              <span v-if="item.designation" class="badge bg-light text-dark px-2 py-1">
                                <i class="bx bx-briefcase me-1"></i>{{ item.designation.name }}
                              </span>
                            </div>
                            <small class="text-muted" v-if="item.joining_date">
                              <i class="bx bx-calendar me-1"></i>Joined: {{ dDate(item.joining_date) }}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="contact-info">
                          <div class="mb-1" v-if="cn(item, 'email', null)">
                            <i class="bx bx-envelope text-muted me-1"></i>
                            <span class="small" v-html="item.email"></span>
                          </div>
                          <div v-if="cn(item, 'parsed_primary_phone', null)">
                            <i class="bx bx-phone text-muted me-1"></i>
                            <span class="small" v-html="item.parsed_primary_phone"></span>
                          </div>
                          <div v-if="cn(item, 'parsed_secondary_phone', null)">
                            <i class="bx bx-phone text-muted me-1"></i>
                            <span class="small" v-html="item.parsed_secondary_phone"></span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="address-info" v-if="item.present_addr_str">
                          <i class="bx bx-home-circle text-muted me-1"></i>
                          <span class="small" v-html="item.present_addr_str"></span>
                        </div>
                        <span v-else class="text-muted small">—</span>
                      </td>
                      <td class="text-center">
                        <span v-if="item.employment_status === 1" class="status-badge status-active">
                          <span class="status-dot dot-active"></span>
                          Active
                        </span>
                        <span v-else-if="item.employment_status === 0" class="status-badge status-resigned">
                          <span class="status-dot dot-resigned"></span>
                          Resigned
                        </span>
                      </td>
                      <td class="text-center">
                        <div class="btn-group" role="group">
                          <button 
                            class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                            @click="employeeDetails(item)"
                            title="View Details"
                          >
                            <i class="bx bx-show text-info"></i>
                          </button>
                          <button 
                            class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                            @click="editData(item)"
                            title="Edit Employee"
                          >
                            <i class="bx bx-pencil text-primary"></i>
                          </button>
                          <button 
                            class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                            @click="downloadAppointmentLetter(item)"
                            title="Download Appointment Letter"
                            v-tooltip="'Download Appointment'"
                          >
                            <i class="bx bx-download text-success"></i>
                          </button>
                          <button 
                            class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                            @click="open_login_devices(item)"
                            title="Login Devices"
                            v-tooltip="'Login Devices'"
                          >
                            <i class="bx bx-devices text-secondary"></i>
                          </button>
                          <button 
                            class="btn btn-sm btn-icon btn-light rounded-circle"
                            @click="deleteData(item)"
                            title="Delete Employee"
                          >
                            <i class="bx bx-trash text-danger"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
  
            <!-- Pagination -->
            <!-- <div class="card-footer bg-white border-0 py-3" v-if="listData && listData.length > 0">
              <div class="row align-items-center">
                <div class="col-md-6">
                  <p class="small text-muted mb-0">
                    {{ pagination_str(listPaginateData) }}
                  </p>
                </div>
                <div class="col-md-6">
                  <div class="d-flex justify-content-end">
                    <b-pagination
                      class="custom-pagination mb-0"
                      size="sm"
                      v-model="pagination.currentPage"
                      pills
                      :per-page="pagination.perPage"
                      :total-rows="pagination.totalRows"
                      @input="searchData"
                    />
                  </div>
                </div>
              </div>
            </div> -->
            <div class="card-footer bg-white border-0 py-3" v-if="listData && listData.length > 0">
                <div class="row align-items-center">
                  <div class="col-md-6 col-12">
                    <p class="small text-muted mb-0">
                      Showing <span class="fw-semibold">{{ pagination.slOffset }}</span> to 
                      <span class="fw-semibold">{{ pagination.slOffset + listData.length - 1 }}</span> of 
                      <span class="fw-semibold">{{ pagination.totalRows }}</span> employees
                    </p>
                  </div>
                  <div class="col-md-6 col-12">
                    <div class="d-flex justify-content-end">
                      <b-pagination
                        class="custom-pagination mb-0"
                        size="sm"
                        v-model="pagination.currentPage"
                        pills
                        :per-page="pagination.perPage"
                        :total-rows="pagination.totalRows"
                        @input="searchData"
                      >
                      </b-pagination>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>
  
        <!-- Login Devices Modal -->
        <b-modal ref="modal_login_devices" size="lg" hide-footer centered class="devices-modal">
          <template #modal-title>
            <div class="d-flex align-items-center">
              <div class="avatar avatar-sm bg-gradient-primary text-white rounded-3 me-2">
                <i class="bx bx-devices"></i>
              </div>
              <h5 class="mb-0 fw-semibold">Login Devices</h5>
            </div>
          </template>
          <div class="table-responsive">
            <table id="table-login-devices" class="table table-hover align-middle mb-0">
              <thead class="bg-light">
                <tr>
                  <th class="ps-4">IP Address</th>
                  <th>Device Info</th>
                  <th class="text-center">Permitted for Attendance</th>
                </tr>
              </thead>
              <tbody>
                <!-- Loading State -->
                <tr v-if="list.login_devices === null">
                  <td colspan="3" class="text-center py-4">
                    <div class="spinner-border spinner-border-sm text-primary" role="status">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                    <span class="ms-2 text-muted">Loading devices...</span>
                  </td>
                </tr>
                
                <!-- Data Rows -->
                <template v-else-if="list.login_devices && list.login_devices.length">
                  <tr v-for="row in list.login_devices" :key="row.id">
                    <td class="ps-4">
                      <span class="fw-medium">{{ row.ip }}</span>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <i :class="row.icon + ' me-2 fs-5 text-primary'"></i>
                        <div>
                          <div class="fw-medium">{{ row.device }}</div>
                          <small class="text-muted">ID: {{ row.device_id }}</small>
                        </div>
                      </div>
                    </td>
                    <td class="text-center">
                      <b-form-checkbox
                        class="d-inline hand"
                        switch
                        v-model="row.permitted_for_attendance"
                        @change="permit_device_for_attendance(row)"
                      />
                    </td>
                  </tr>
                </template>
                
                <!-- Empty State -->
                <tr v-else>
                  <td colspan="3" class="text-center py-4 text-muted">
                    <i class="bx bx-devices fs-4 mb-2 d-block"></i>
                    No login devices found
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="modal-footer border-0 pt-3">
            <button class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" @click="$refs.modal_login_devices.hide()">
              Close
            </button>
          </div>
        </b-modal>
  
        <!-- PDF Generation (Hidden) -->
        <vue-html2pdf 
          :image="{ type: 'jpg', quality: 1 }" 
          :show-layout="false" 
          :float-layout="true"
          :enable-download="true" 
          :preview-modal="false" 
          :paginate-elements-by-height="1400"
          :filename="employeeItemInfo && employeeItemInfo.first_name ? `Appointment Letter of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'Appointment Letter'" 
          :pdf-quality="2" 
          :manual-pagination="true" 
          pdf-format="a4"
          :pdf-margin="10" 
          pdf-orientation="portrait" 
          pdf-content-width="800px" 
          @progress="onProgress($event)"
          ref="employeeAppointmentLetterPdf"
        >
          <section slot="pdf-content">
            <appointment-letter-content v-if="employeeItemInfo" :employeeItemInfo="employeeItemInfo" />
          </section>
        </vue-html2pdf>
      </main-layout>
    </section>
  </template>
  
  <script>
  import MainLayout from '../../Partials/MainLayout.vue';
  import { BPagination, BDropdown, BDropdownItem, BModal } from "bootstrap-vue";
  import Swal from 'sweetalert2';
  import AppointmentLetterContent from './AppointmentLetterContent.vue';
  import PdfContent from './PdfContent.vue';
  import Treeselect from "@riophae/vue-treeselect";
  import flatPickr from 'vue-flatpickr-component';
  import 'flatpickr/dist/flatpickr.css';
  
  export default {
    name: 'EmployeeList',
    metaInfo: {
      titleTemplate: '%s | Employees'
    },
    components: {
      MainLayout,
      BPagination,
      BDropdown,
      BDropdownItem,
      AppointmentLetterContent,
      PdfContent,
      Treeselect,
      flatPickr,
      BModal
    },
    data() {
      return {
        totalRowCount: 0,
        listData: null,
        employeeItemInfo: '',
        employeeList: [],
        employeeDesignationList: [],
        search: {
          employee_code: '',
          employee_id: null,
          joining_date: null,
          designation_id: null,
          department_id: null,
          status: null,
        },
       // listPaginateData: null,
        list: {
          login_devices: null
        },
        employeeStatusList: [
          { id: 0, label: "Resigned" },
          { id: 1, label: "Active" }
        ],
        pagination: {
          currentPage: 1,
          perPage: 10,
          totalRows: 0,
          slOffset: 1
        }
      }
    },
    computed: {
      sort_alphabetical_employeeList() {
        return this.employeeList.sort((a, b) => a.label.localeCompare(b.label));
      },
      statusDropdownList() {
        return this.employeeStatusList;
      },
      designationDropdownList() {
        if (!this.employeeDesignationList) return [];
        return this.employeeDesignationList.map(item => ({
          id: item.designation_id,
          label: item.designation_name || 'No Designation'
        }));
      },
      departmentDropdownList() {
        // You'll need to compute this from your data
        return [];
      },
      activeEmployeesCount() {
        if (!this.listData) return 0;
        return this.listData.filter(item => item.employment_status === 1).length;
      },
      resignedEmployeesCount() {
        if (!this.listData) return 0;
        return this.listData.filter(item => item.employment_status === 0).length;
      },
      uniqueDepartmentsCount() {
        if (!this.listData) return 0;
        const depts = new Set();
        this.listData.forEach(item => {
          if (item.designation && item.designation.department) {
            depts.add(item.designation.department.id);
          }
        });
        return depts.size;
      }
    },
    created() {
      this.setup_urls();
    },
    mounted() {
      this.getListData();
      this.getEmployees();
    },
    methods: {
      cn(obj, path, defaultValue = null) {
        if (!obj) return defaultValue;
        const keys = path.split('.');
        let result = obj;
        for (let key of keys) {
          if (result && typeof result === 'object' && key in result) {
            result = result[key];
          } else {
            return defaultValue;
          }
        }
        return result !== undefined && result !== null ? result : defaultValue;
      },
      
      searchData() {
        this.getListData();
      },
      
      clearSearchData() {
        this.search = {
          employee_code: '',
          employee_id: null,
          joining_date: null,
          designation_id: null,
          department_id: null,
          status: null,
        };
        this.getListData();
      },
      
      getListData: async function() {
        let ref = this;
        let jq = ref.jq();
  
        try {
          ref.wait_me('.wait-me');
          const params = Object.assign(this.search, { 
            page: this.pagination.currentPage, 
            per_page: this.pagination.perPage 
          });
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list_with_pagination'), params);
  
          //this.totalRowCount = res.data.totalRow;
          this.listData = res.data.employees.data;
          this.employeeDesignationList = res.data.designation_wise_data;
          this.pagination.totalRows = res.data.employees.total;
          this.pagination.slOffset = ((this.pagination.currentPage - 1) * this.pagination.perPage) + 1;
         // this.listPaginateData = res.data.employees;
          this.paginationData(res.data.employees);
        } catch (error) {
          this.alert(ref.err_msg(error), 'error');
        } finally {
          ref.wait_me('.wait-me', 'hide');
        }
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
      },
      
      editData: async function(item) {
        this.$router.push(`/hr/employees/add-or-update/${this.hash_id(item.id)}`);
      },
      
      deleteData: async function(item) {
        const swalWithBootstrapButtons = Swal.mixin({
          customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: 'btn btn-danger'
          },
          buttonsStyling: false
        });
  
        swalWithBootstrapButtons.fire({
          title: 'Delete Employee?',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete',
          cancelButtonText: 'Cancel',
          reverseButtons: true,
          customClass: {
            confirmButton: 'btn btn-success ml-3',
            cancelButton: 'btn btn-danger'
          },
        }).then((result) => {
          if (result.isConfirmed) {
            this.deleteDataConfirmed(item);
          }
        });
      },
      
      deleteDataConfirmed: async function(item) {
        let ref = this;
        let jq = ref.jq();
        try {
          let qstr = { id: item.id };
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_employee"), qstr);
          ref.alert(res.msg);
          this.getListData();
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        }
      },
      
      employeeDetails: async function(item) {
        this.$router.push(`/hr/employees/details/${this.hash_id(item.id)}`);
      },
      
      onProgress(event) {
        console.log(`Processed: ${event} / 100`);
      },
      
      async downloadAppointmentLetter(item) {
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/emp_appointment_letter_download');
        try {
          let res = await jq.get(url, { emp_id: item.id });
        } catch (error) {
          this.alert(ref.err_msg(error), 'error');
        }
        this.employeeItemInfo = item;
        this.$refs.employeeAppointmentLetterPdf.generatePdf();
      },
      
      open_login_devices: function(item) {
        let ref = this;
        ref.$refs.modal_login_devices.show();
        ref.get_login_devices(item);
      },
      
      get_login_devices: async function(item) {
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/emp_user_login_devices');
  
        ref.list.login_devices = null;
  
        try {
          ref.wait_me('#table-login-devices');
          let res = await jq.get(url, { emp_id: item.id });
          ref.list.login_devices = res.data.login_devices;
        } catch (error) {
          this.alert(ref.err_msg(error), 'error');
        } finally {
          ref.wait_me('#table-login-devices', 'hide');
        }
      },
      
      permit_device_for_attendance: async function(row) {
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/permit_device_for_attendance');
  
        try {
          ref.wait_me('#table-login-devices');
          let res = await jq.post(url, row);
          ref.alert(res.msg);
        } catch (error) {
          this.alert(ref.err_msg(error), 'error');
          row.permitted_for_attendance = !row.permitted_for_attendance;
        } finally {
          ref.wait_me('#table-login-devices', 'hide');
        }
      },
      
      getBadgeClassByIndex(index) {
        const classes = [
          'badge-stat-primary',
          'badge-stat-success',
          'badge-stat-warning',
          'badge-stat-danger',
          'badge-stat-info',
          'badge-stat-dark',
          'badge-stat-secondary'
        ];
        return classes[index % classes.length] || 'badge-stat-secondary';
      },
      
      pagination_str(list) {
        if (!list) return '';
        const from = ((list.current_page - 1) * list.per_page) + 1;
        const to = Math.min(list.current_page * list.per_page, list.total);
        return `Showing ${from} to ${to} of ${list.total} employees`;
      }
    }
  }
  </script>
  
  <style scoped>
  .employee-list-page {
    background-color: #f8f9fa;
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  
  /* Gradient Backgrounds */
  .bg-gradient-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .bg-gradient-success {
    background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
  }
  
  .bg-gradient-warning {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }
  
  .bg-gradient-info {
    background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  }
  
  .text-white-50 {
    color: rgba(255, 255, 255, 0.7) !important;
  }
  
  /* Avatar Styles */
  .avatar {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .avatar-md {
    width: 54px;
    height: 54px;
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
    font-size: 1rem;
  }
  
  /* Form Label Styling */
  .form-label {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-bottom: 0.5rem;
    color: #495057;
  }
  
  .form-label i {
    font-size: 0.85rem;
    color: #667eea;
  }
  
  /* Form Control Styling */
  .form-control-sm {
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
  
  .form-control-sm:hover {
    background-color: #f1f3f5 !important;
  }
  
  .form-control-sm:focus {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
    outline: none;
  }
  
  /* Treeselect wrapper */
  .treeselect-wrapper {
    width: 100%;
  }
  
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
  
  /* Date picker styling */
  .flatpickr-input {
    background-color: #f8f9fa !important;
    border: none !important;
    height: 40px !important;
    font-size: 0.875rem !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
    border-radius: 8px !important;
    width: 100%;
  }
  
  .flatpickr-input:hover {
    background-color: #f1f3f5 !important;
  }
  
  .flatpickr-input:focus {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
  }
  
  /* Button Styles */
  .btn {
    font-weight: 500;
    transition: all 0.2s ease;
    font-size: 0.875rem;
    border-radius: 8px !important;
  }
  
  .btn-sm {
    padding: 0.5rem 1.25rem;
  }
  
  .btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
  }
  
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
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
  
  .btn-icon {
    width: 32px;
    height: 32px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px !important;
    background: #f8f9fa;
    border: none;
    color: #6c757d;
  }
  
  .btn-icon:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  }
  
  /* Table Styles */
  .table th {
    font-weight: 600;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #6c757d;
    border-bottom-width: 1px;
    padding: 1rem 0.75rem;
    white-space: nowrap;
    background-color: #f8f9fa;
  }
  
  .table td {
    padding: 1rem 0.75rem;
    vertical-align: middle;
    font-size: 0.95rem;
    border-bottom: 1px solid #f1f3f5;
  }
  
  .employee-row {
    transition: background-color 0.2s;
  }
  
  .employee-row:hover {
    background-color: rgba(102, 126, 234, 0.05) !important;
  }
  
  /* Employee Info */
  .employee-info h6 {
    font-size: 0.95rem;
    transition: color 0.2s;
  }
  
  .employee-info:hover h6 {
    color: #667eea;
  }
  
  /* Contact & Address Info */
  .contact-info, .address-info {
    max-width: 300px;
    word-break: break-word;
    font-size: 0.9rem;
  }
  
  /* Status Badge */
  .status-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.3rem 0.7rem;
    border-radius: 30px;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.3px;
    white-space: nowrap;
  }
  
  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    margin-right: 0.5rem;
  }
  
  .status-active {
    background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
    color: #166534;
  }
  .dot-active {
    background-color: #10b981;
  }
  
  .status-resigned {
    background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
    color: #991b1b;
  }
  .dot-resigned {
    background-color: #ef4444;
  }
  
  /* Stat Pills */
  .stat-pill {
    display: inline-block;
  }
  
  .badge-stat {
    display: inline-flex;
    align-items: center;
    padding: 0.4rem 0.8rem;
    border-radius: 30px;
    font-size: 0.85rem;
    font-weight: 500;
    gap: 0.5rem;
  }
  
  .stat-label {
    font-weight: 500;
  }
  
  .stat-count {
    background: rgba(255, 255, 255, 0.3);
    padding: 0.2rem 0.5rem;
    border-radius: 20px;
    font-weight: 600;
    font-size: 0.75rem;
  }
  
  .badge-stat-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }
  
  .badge-stat-success {
    background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
    color: #166534;
  }
  
  .badge-stat-warning {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    color: #92400e;
  }
  
  .badge-stat-danger {
    background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
    color: #991b1b;
  }
  
  .badge-stat-info {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
    color: #1e40af;
  }
  
  .badge-stat-dark {
    background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
    color: white;
  }
  
  .badge-stat-secondary {
    background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%);
    color: #4a5568;
  }
  
  /* Empty State */
  .empty-state {
    padding: 3rem;
    text-align: center;
  }
  
  .empty-state i {
    font-size: 4rem;
    color: #dee2e6;
  }
  
  /* Card */
  .card {
    border-radius: 16px;
    transition: transform 0.2s, box-shadow 0.2s;
    background: #ffffff;
  }
  
  .card:hover {
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
  }
  
  /* Pagination */
  .custom-pagination {
    margin-bottom: 0;
  }
  
  :deep(.custom-pagination .page-link) {
    border: none;
    padding: 0.4rem 0.7rem;
    color: #6c757d;
    font-weight: 500;
    border-radius: 8px;
    margin: 0 2px;
  }
  
  :deep(.custom-pagination .active .page-link) {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  }
  
  /* Button Group */
  .btn-group {
    gap: 0.25rem;
  }
  
  /* Modal Styles */
  .devices-modal :deep(.modal-content) {
    border: none;
    border-radius: 16px;
    overflow: hidden;
  }
  
  .devices-modal :deep(.modal-header) {
    border-bottom: 1px solid #e9ecef;
    padding: 1.25rem 1.5rem;
    background: #f8f9fa;
  }
  
  .devices-modal :deep(.modal-body) {
    padding: 1.5rem;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .container-fluid {
      padding: 0 1rem;
    }
    
    .table {
      min-width: 1200px;
    }
    
    .btn-sm {
      padding: 0.5rem 0.75rem;
    }
    
    .stat-pill {
      width: 100%;
    }
    
    .badge-stat {
      width: 100%;
      justify-content: space-between;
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