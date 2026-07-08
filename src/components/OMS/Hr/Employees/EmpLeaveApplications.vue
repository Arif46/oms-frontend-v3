<template>
    <section>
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
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  Applications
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
                    <i class="bx bx-calendar-check fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Applications</span>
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
                  <div class="avatar avatar-md bg-gradient-warning text-white rounded-3 me-3">
                    <i class="bx bx-time fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Pending</span>
                    <h4 class="mb-0 fw-bold text-warning">{{ pendingCount }}</h4>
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
                    <i class="bx bx-check-circle fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Approved</span>
                    <h4 class="mb-0 fw-bold text-success">{{ approvedCount }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-danger text-white rounded-3 me-3">
                    <i class="bx bx-x-circle fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Rejected</span>
                    <h4 class="mb-0 fw-bold text-danger">{{ rejectedCount }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

          <!-- NEW: Leave Balance Statistics Cards Row 2 -->
          <!-- <div class="row g-3 mb-4">
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden bg-gradient-info text-white">
              <div class="card-body p-3">
                <div class="d-flex align-items-center justify-content-between">
                  <div>
                    <span class="text-white-50 small">Total Leave Allowance</span>
                    <h3 class="mb-0 fw-bold text-white">{{ totalAllowance }}</h3>
                    <small class="text-white-50">Days per year</small>
                  </div>
                  <div class="avatar avatar-md bg-white bg-opacity-25 rounded-3">
                    <i class="bx bx-gift fs-4 text-white"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden bg-gradient-approved">
              <div class="card-body p-3">
                <div class="d-flex align-items-center justify-content-between">
                  <div>
                    <span class="text-muted small">Total Approved Leave</span>
                    <h3 class="mb-0 fw-bold text-success">{{ totalApprovedDays }}</h3>
                    <small class="text-muted">Days taken</small>
                  </div>
                  <div class="avatar avatar-md bg-success bg-opacity-10 rounded-3">
                    <i class="bx bx-check-double fs-4 text-success"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center justify-content-between">
                  <div>
                    <span class="text-muted small">Available Balance</span>
                    <h3 class="mb-0 fw-bold" :class="balanceClass">{{ availableBalance }}</h3>
                    <small class="text-muted">Days remaining</small>
                  </div>
                  <div class="avatar avatar-md bg-primary bg-opacity-10 rounded-3">
                    <i class="bx bx-wallet fs-4 text-primary"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center justify-content-between">
                  <div>
                    <span class="text-muted small">Pending Approval</span>
                    <h3 class="mb-0 fw-bold text-warning">{{ pendingDays }}</h3>
                    <small class="text-muted">Days requested</small>
                  </div>
                  <div class="avatar avatar-md bg-warning bg-opacity-10 rounded-3">
                    <i class="bx bx-hourglass fs-4 text-warning"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> -->

        <!-- NEW: Leave Type Wise Breakdown Card -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <div>
                    <i class="bx bx-stats text-primary me-2"></i>
                    <span class="fw-semibold">Leave Summary</span>
                  </div>
                  <small class="text-muted">Current Year: {{ currentYear }}</small>
                </div>
              </div>
              <div class="card-body p-4">
                <div class="row g-4">
                  <!-- Main Summary Card -->
                  <div class="col-md-6">
                    <div class="summary-card p-3 rounded-4 bg-light">
                      <h6 class="text-muted mb-3">Annual Leave Overview</h6>
                      <div class="row g-3">
                        <div class="col-6">
                          <div class="text-center">
                            <div class="circular-progress mb-2">
                              <div class="progress-ring">
                                <svg width="120" height="120" viewBox="0 0 120 120">
                                  <circle cx="60" cy="60" r="54" fill="none" stroke="#e9ecef" stroke-width="8"/>
                                  <circle cx="60" cy="60" r="54" fill="none" stroke="#667eea" 
                                          stroke-width="8" 
                                          :stroke-dasharray="circumference" 
                                          :stroke-dashoffset="progressOffset"
                                          stroke-linecap="round"
                                          transform="rotate(-90 60 60)"/>
                                </svg>
                                <div class="progress-text">
                                  <span class="h3 mb-0 fw-bold">{{ usedPercentage }}%</span>
                                  <small class="text-muted">Used</small>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-6">
                          <div class="summary-stats">
                            <div class="stat-item d-flex justify-content-between mb-2 pb-2 border-bottom">
                              <span class="text-muted">Total Allowance</span>
                              <span class="fw-bold text-primary">{{ totalAllowance }} Days</span>
                            </div>
                            <div class="stat-item d-flex justify-content-between mb-2 pb-2 border-bottom">
                              <span class="text-muted">Taken Leave</span>
                              <span class="fw-bold text-danger">{{ totalApprovedDays }} Days</span>
                            </div>
                            <div class="stat-item d-flex justify-content-between mb-2 pb-2 border-bottom">
                              <span class="text-muted">Pending Leave</span>
                              <span class="fw-bold text-warning">{{ pendingDays }} Days</span>
                            </div>
                            <div class="stat-item d-flex justify-content-between">
                              <span class="text-muted">Available Balance</span>
                              <span class="fw-bold text-success">{{ availableBalance }} Days</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Monthly Usage Chart -->
                  <div class="col-md-6">
                    <div class="monthly-usage p-3 rounded-4 bg-light">
                      <h6 class="text-muted mb-3">Monthly Leave Usage</h6>
                      <div class="monthly-bars">
                        <div v-for="month in monthlyUsage" :key="month.month" class="bar-item mb-2">
                          <div class="d-flex justify-content-between small mb-1">
                            <span>{{ month.month_name }}</span>
                            <span class="text-muted">{{ month.total_days }} days</span>
                          </div>
                          <div class="progress" style="height: 8px;">
                            <div class="progress-bar bg-info" 
                                :style="{ width: (month.total_days / totalAllowance * 100) + '%' }"
                                role="progressbar">
                            </div>
                          </div>
                        </div>
                        <div v-if="monthlyUsage.length === 0" class="text-center py-4">
                          <i class="bx bx-calendar-x fs-4 text-muted"></i>
                          <p class="text-muted small mb-0">No leave taken this year</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Quick Stats Row -->
                <!-- <div class="row g-3 mt-3">
                  <div class="col-md-4">
                    <div class="quick-stat p-3 rounded-4 text-center bg-gradient-light">
                      <i class="bx bx-trending-up fs-2 text-primary"></i>
                      <h5 class="mb-1 mt-2">{{ usedPercentage }}%</h5>
                      <small class="text-muted">Utilization Rate</small>
                    </div>
                  </div>
                  <div class="col-md-4">
                    <div class="quick-stat p-3 rounded-4 text-center bg-gradient-light">
                      <i class="bx bx-calendar-week fs-2 text-success"></i>
                      <h5 class="mb-1 mt-2">{{ remainingMonths }} Months</h5>
                      <small class="text-muted">Remaining in Year</small>
                    </div>
                  </div>
                  <div class="col-md-4">
                    <div class="quick-stat p-3 rounded-4 text-center bg-gradient-light">
                      <i class="bx bx-calculator fs-2 text-warning"></i>
                      <h5 class="mb-1 mt-2">{{ monthlyAverage }} Days</h5>
                      <small class="text-muted">Average per Month</small>
                    </div>
                  </div>
                </div> -->
              </div>
            </div>
          </div>
        </div>


        <!-- Filter Card -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center">
                  <i class="bx bx-filter-alt text-primary me-2"></i>
                  <span class="fw-semibold">Filter Leave Applications</span>
                </div>
              </div>
              <div class="card-body p-4">
                <div class="row g-3">
                  <!-- <div class="col-md-2">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-barcode me-1"></i>Employee Code
                    </label>
                    <input 
                      type="text" 
                      class="form-control rounded-3 border-0 shadow-sm" 
                      placeholder="Enter code"
                      v-model="search.employee_code"
                    >
                  </div> -->
                  <!-- <div class="col-md-2">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-user me-1"></i>Employee
                    </label>
                    <div class="treeselect-wrapper">
                      <treeselect 
                        v-model="search.employee_id" 
                        :options="sort_alphabetical_employeeList" 
                        placeholder="Select employee"
                        class="treeselect-custom"
                        :clearable="true"
                        :append-to-body="true"
                      />
                    </div>
                  </div> -->
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-category me-1"></i>Leave Type
                    </label>
                    <div class="treeselect-wrapper">
                      <treeselect 
                        v-model="search.leave_types" 
                        :options="leaveTypeDropdownList"
                        placeholder="Select type"
                        class="treeselect-custom"
                        :clearable="true"
                        :append-to-body="true"
                      />
                    </div>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-check-circle me-1"></i>Status
                    </label>
                      <treeselect 
                        v-model="search.leave_status" 
                        :options="leaveStatusDropdownList"
                        placeholder="Select status"
                        class="treeselect-custom"
                        :clearable="true"
                        :append-to-body="true"
                      />
                  </div>
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar me-1"></i>Application Date
                    </label>
                    <flat-pickr 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      v-model="search.date_of_application"
                      :config="{ 
                        dateFormat: 'Y-m-d',
                        altFormat: 'F j, Y',
                        altInput: true
                      }" 
                      placeholder="Select date"
                    />
                  </div>
                  <div class="col-md-2 d-flex align-items-end gap-2">
                    <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm flex-grow-1" @click="searchData()">
                      <i class="bx bx-search me-2"></i>Search
                    </button>
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="clearSearchData()">
                      <i class="bx bx-reset"></i>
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
                  <i class="bx bx-calendar-check me-2"></i>Leave Applications
                </h4>
                <p class="text-white-50 mb-0 mt-1 small">
                  Manage and track employee leave requests
                </p>
              </div>
              <div class="col-md-4 text-end">
                <button
                  class="btn btn-light btn-sm px-4 py-2 rounded-3 fw-semibold shadow-sm"
                  @click="go_to('/emp/leave-applications/add-edit')"
                >
                  <i class="bx bx-plus-circle me-2"></i> New Application
                </button>
              </div>
            </div>
          </div>

          <!-- Table Section -->
          <div class="card-body p-0">
            <div class="table-responsive wait-me">
              <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                  <tr>
                    <th class="ps-4" width="50">SL#</th>
                    <th width="250">Employee Information</th>
                    <th class="text-center">Application Date</th>
                    <th>Leave Type</th>
                    <th>Leave Dates</th>
                    <th class="text-center">Duration</th>
                    <th class="text-center">Status</th>
                    <th class="text-center" width="100">Actions</th>
                  </tr>
                </thead>
                <tbody class="border-top-0">
                  <tr v-if="listData === null">
                    <td colspan="8" class="text-center py-5">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-2">Loading applications...</p>
                    </td>
                  </tr>
                  <tr v-else-if="listData && !listData.length">
                    <td colspan="8" class="text-center py-5">
                      <div class="empty-state">
                        <i class="bx bx-calendar-x fs-1 text-muted mb-3"></i>
                        <h5 class="text-muted mb-2">No Applications Found</h5>
                        <p class="text-muted small mb-3">Create your first leave application using the button above.</p>
                      </div>
                    </td>
                  </tr>
                  <tr v-else v-for="(item, index) in listData" :key="index" class="leave-row">
                    <td class="ps-4 fw-medium text-muted">{{ index + pagination.slOffset }}</td>
                    <td>
                      <div class="d-flex align-items-center">
                        <div class="avatar avatar-md me-3" @click="employeeDetails(item)" style="cursor: pointer;">
                          <img 
                            v-if="item.employee && item.employee.avatar && item.employee.avatar.exists" 
                            :src="item.employee.avatar.url" 
                            class="rounded-circle" 
                            :alt="item.employee.first_name"
                            style="width: 45px; height: 45px; object-fit: cover;"
                          >
                          <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                                style="width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                            {{ item.employee ? (item.employee.first_name ? item.employee.first_name.charAt(0) : '') + (item.employee.last_name ? item.employee.last_name.charAt(0) : '') : 'U' }}
                          </span>
                        </div>
                        <div class="employee-info" @click="employeeDetails(item)" style="cursor: pointer;">
                          <h6 class="mb-1 fw-semibold">
                            {{ item.employee ? item.employee.first_name : '' }} {{ item.employee ? item.employee.last_name : '' }}
                          </h6>
                          <div class="d-flex flex-wrap gap-2">
                            <span class="badge bg-light text-dark rounded-pill px-2 py-1">
                              <i class="bx bx-id-card me-1"></i>{{ item.employee ? item.employee.employee_code : 'N/A' }}
                            </span>
                            <!-- <router-link 
                              :to="`/hr/employees/details/${hash_id(item.employee ? item.employee.id : '')}`"
                              class="badge bg-primary bg-opacity-10 text-white text-decoration-none"
                            >
                              View Profile
                            </router-link> -->
                          </div>
                          <small class="text-muted" v-if="item.employee && item.employee.designation">
                            {{ item.employee.designation.name }}
                            <span v-if="item.employee.designation.department"> • {{ item.employee.designation.department.name }}</span>
                          </small>
                        </div>
                      </div>
                    </td>
                    <td class="text-center">
                      <div class="d-flex align-items-center justify-content-center">
                        <i class="bx bx-calendar text-muted me-1"></i>
                        <span>{{ item.date_of_application ? dDate(item.date_of_application) : '—' }}</span>
                      </div>
                    </td>
                    <td>
                      <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                        {{ item.leave_type ? item.leave_type.name : '—' }}
                      </span>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <i class="bx bx-calendar me-1 text-muted"></i>
                        <span class="small">
                          {{ item.start_date ? dDate(item.start_date) : '—' }} 
                          <span v-if="item.start_date && item.end_date">→</span> 
                          {{ item.end_date ? dDate(item.end_date) : '' }}
                        </span>
                      </div>
                    </td>
                    <td class="text-center">
                      <span class="duration-badge">
                        <i class="bx bx-time me-1"></i>
                        <span v-if="item.start_date && item.end_date">
                          <span v-if="dDate(item.start_date) === dDate(item.end_date)">
                            {{ getBetweenHour(item.start_date, item.end_date) }}
                          </span>
                          <span v-else>{{ dayMonthYearCount(item.start_date, item.end_date) }}</span>
                        </span>
                      </span>
                    </td>
                    <td class="text-center">
                      <span :class="['status-badge', getStatusClass(item.hr_approval_status)]">
                        <span :class="['status-dot', getStatusDotClass(item.hr_approval_status)]"></span>
                        {{ item.hr_approval_status }}
                      </span>
                    </td>
                    <td class="text-center">
                      <div class="btn-group" role="group">
                        <!-- <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          @click="go_to_details(item)"
                          title="View Details"
                        >
                          <i class="bx bx-show text-info"></i>
                        </button> -->
                        
                        <span v-tooltip="isEditDisabled(item) ? getEditDisabledMessage(item): 'Edit Application'">
                          <button 
                            v-if="item.hr_approval_status !== 'Approved' || (auth_user.user_type === 'super_admin' || auth_user.user_type === 'system_admin')"
                            class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                            @click="go_to_edit(item)"
                            :disabled="isEditDisabled(item)"
                          >
                            <i class="bx bx-pencil text-primary"></i>
                          </button>
                      </span>
                        <!-- <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle"
                          @click="delete_leave_app(item)"
                          title="Delete Application"
                        >
                          <i class="bx bx-trash text-danger"></i>
                        </button> -->
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Pagination -->
          <div class="card-footer bg-white border-0 py-3" v-if="listData && listData.length > 0">
            <div class="row align-items-center">
              <div class="col-md-6">
                <p class="small text-muted mb-0">
                  Showing <span class="fw-semibold">{{ pagination.from || 1 }}</span> to 
                  <span class="fw-semibold">{{ pagination.to || listData.length }}</span> of 
                  <span class="fw-semibold">{{ pagination.total || listData.length }}</span> applications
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
                  >
                  </b-pagination>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from 'sweetalert2'
import AppointmentLetterContent from './AppointmentLetterContent.vue';
import Treeselect from "@riophae/vue-treeselect";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
    name: 'EmpLeaveApplications',
    metaInfo: {
        titleTemplate: '%s | Employees Leave Applications'
    },
    components: {
        MainLayout,
        BPagination,
        BDropdown,
        BDropdownItem,
        AppointmentLetterContent,
        Treeselect,
        flatPickr,
    },
    data() {
        return {
            listData: null,
            employeeItemInfo: '',
            employeeList: [],
            leaveTypeDropdownList: [],
            leave_status: [
                { id: 'Pending', label: "Pending" },
                { id: 'Approved', label: "Approved" },
                { id: 'Rejected', label: "Rejected" },
                { id: 'Withdrawn', label: "Withdrawn" }
            ],
            search: {
                employee_code: '',
                employee_id: null,
                date_of_application: null,
                leave_types: null,
                department_id: null,
                leave_status: null,
            },
            pagination: {
                currentPage: 1,
                perPage: 10,
                totalRows: 0,
                from: 1,
                to: 10,
                total: 0,
                slOffset: 1
            },
            leaveTypeSummary: [],
            totalAllowance: 0,
            totalApprovedDays: 0,
            availableBalance: 0,
            pendingDays: 0,
            monthlyUsage: []
        }
    },
    computed: {
        sort_alphabetical_employeeList() {
            return this.employeeList.sort((a,b) => a.label.localeCompare(b.label));
        },
        leaveStatusDropdownList() {
            return this.leave_status;
        },
        pendingCount() {
            if (!this.listData) return 0;
            return this.listData.filter(item => item.hr_approval_status === 'Pending').length;
        },
        approvedCount() {
            if (!this.listData) return 0;
            return this.listData.filter(item => item.hr_approval_status === 'Approved').length;
        },
        rejectedCount() {
            if (!this.listData) return 0;
            return this.listData.filter(item => item.hr_approval_status === 'Rejected').length;
        },
        balanceClass() {
            if (this.availableBalance <= 0) return 'text-danger';
            if (this.availableBalance <= 5) return 'text-warning';
            return 'text-success';
        },
           
        currentYear() {
            return new Date().getFullYear();
        },
        
        remainingMonths() {
            return 12 - new Date().getMonth();
        },
        
        monthlyAverage() {
            if (this.monthlyUsage.length === 0) return 0;
            const total = this.monthlyUsage.reduce((sum, item) => sum + item.total_days, 0);
            return (total / this.monthlyUsage.length).toFixed(1);
        },
        
        usedPercentage() {
            if (this.totalAllowance === 0) return 0;
            return Math.min(Math.round((this.totalApprovedDays / this.totalAllowance) * 100), 100);
        },
        
        circumference() {
            return 2 * Math.PI * 54; // 2 * pi * radius = 339.292
        },
        
        progressOffset() {
            const percentage = this.usedPercentage;
            return this.circumference - (percentage / 100) * this.circumference;
        }
    },
    created() {
        this.setup_urls();
    },
    mounted() {
        this.getLeaveApps()
        this.getEmployees();
        this.getLeaveTypes();
        this.getLeaveBalanceSummary();
    },
    methods: {
        isEditDisabled(item) {
          // Existing approval conditions
          if (['Approved', 'Withdrawn'].includes(item.hr_approval_status)) {
              return true;
          }

          // End date condition
          if (item.end_date) {

              let today = new Date();
              today.setHours(0,0,0,0);

              let endDate = new Date(item.end_date);
              endDate.setHours(0,0,0,0);

              // disable if end date already passed
              if (endDate < today) {
                  return true;
              }
          }
          return false;
        },

        getEditDisabledMessage(item) {

          if (['Approved', 'Withdrawn'].includes(item.hr_approval_status)) {
              return 'Editing is disabled because this application has already been ' + item.hr_approval_status + '.';
          }

          if (item.end_date) {

              let today = new Date();
              today.setHours(0,0,0,0);

              let endDate = new Date(item.end_date);
              endDate.setHours(0,0,0,0);

              if (endDate < today) {
                  return 'Editing is disabled because the application end date has expired.';
              }
          }

          return 'Edit Application';
        },
        searchData() {
            this.getLeaveApps();
        },
        getEmployees: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list'));
                if (res.data.employees.length) {
                this.employeeList = res.data.employees.map(item => {
                    return {
                      id: item.id,
                      label: `${item.first_name} ${item.last_name}${item.employee_code ? ' (' + item.employee_code + ')' : ''}`,
                    }
                })
                }
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        getLeaveTypes: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_all_leave_type'));
                ref.leaveTypeDropdownList = res.data.leave_types.map(item => ({
                    id: item.id,
                    label: item.name
                }));
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        getLeaveApps: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                ref.wait_me('.wait-me');
                const params = Object.assign({}, { 
                  page: this.pagination.currentPage, 
                  per_page: this.pagination.perPage,
                  leave_type_id: this.search.leave_types,
                  leave_status: this.search.leave_status,
                  date_of_application: this.search.date_of_application, 
                })
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/emp_leave_apps_with_pagination'), params);

                this.listData = res.data.employees.data
                this.paginationData(res.data.employees);

            }catch(error){
                this.alert(ref.err_msg(error), 'error')
            }finally{
                ref.wait_me('.wait-me', 'hide')
            }
        },
        // NEW: Get leave balance summary from backend
        getLeaveBalanceSummary: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/emp_leave_balance_summary'));

                console.log('res', res.data);
                
                if (res.data) {
                    this.leaveTypeSummary = res.data.leave_type_summary || [];
                    this.totalAllowance = res.data.total_allowance || 0;
                    this.totalApprovedDays = res.data.total_approved_days || 0;
                    this.availableBalance = res.data.available_balance || 0;
                    this.pendingDays = res.data.total_pending_days || 0;
                    this.monthlyUsage = res.data.monthly_usage || [];
                }
            } catch (error) {
                console.error('Error fetching leave balance:', error);
                // Set default values if API fails
                this.calculateLeaveBalanceFromList();
            }
        },
         
        // Fallback: Calculate from list data if backend API not available
        calculateLeaveBalanceFromList() {
            if (!this.listData) return;
            
            const approvedLeaves = this.listData.filter(item => item.hr_approval_status === 'Approved');
            const pendingLeaves = this.listData.filter(item => item.hr_approval_status === 'Pending');
            
            // Calculate total approved days
            let approvedTotal = 0;
            approvedLeaves.forEach(leave => {
                const days = this.calculateLeaveDays(leave.start_date, leave.end_date);
                approvedTotal += days;
            });
            
            // Calculate pending days
            let pendingTotal = 0;
            pendingLeaves.forEach(leave => {
                const days = this.calculateLeaveDays(leave.start_date, leave.end_date);
                pendingTotal += days;
            });
            
            this.totalApprovedDays = approvedTotal;
            this.pendingDays = pendingTotal;
            
            // Default allowance (you can get this from backend)
            this.totalAllowance = 20;
            this.availableBalance = this.totalAllowance - approvedTotal;
            
            // Calculate leave type wise summary
            const typeMap = new Map();
            this.listData.forEach(leave => {
                if (leave.hr_approval_status === 'Approved') {
                    const typeId = leave.leave_type_id;
                    const typeName = leave.leave_type ? leave.leave_type.name : 'Unknown';
                    const days = this.calculateLeaveDays(leave.start_date, leave.end_date);
                    
                    if (!typeMap.has(typeId)) {
                        typeMap.set(typeId, {
                            type_id: typeId,
                            type_name: typeName,
                            allocated_days: 0,
                            taken_days: 0
                        });
                    }
                    typeMap.get(typeId).taken_days += days;
                }
            });
            
            this.leaveTypeSummary = Array.from(typeMap.values());
        },
        
        calculateLeaveDays(startDate, endDate) {
            if (!startDate || !endDate) return 0;
            const start = new Date(startDate);
            const end = new Date(endDate);
            const diffTime = Math.abs(end - start);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
            return diffDays;
        },
        
        getPercentage(item) {
            if (!item.allocated_days || item.allocated_days === 0) return 0;
            const percentage = (item.taken_days / item.allocated_days) * 100;
            return Math.min(percentage, 100);
        },
        
        getProgressBarClass(item) {
            const percentage = this.getPercentage(item);
            if (percentage >= 90) return 'bg-danger';
            if (percentage >= 70) return 'bg-warning';
            return 'bg-success';
        },
        go_to_edit: function(row){

            let ref=this;            
            let hashed_id=ref.hash_id(row.id);
            ref.$router.push(`/emp/leave-applications/add-edit/${hashed_id}`);

        },
        go_to_details: function(row){

            let ref=this;            
            let hashed_id=ref.hash_id(row.id);
            ref.$router.push(`/emp/leave-applications/${hashed_id}`);

        },
        delete_leave_app: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.submit_delete_leave_app(item)
                }
            })

        },
        submit_delete_leave_app: async function(item){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/delete_leave_app');

            let form_data={
                leave_app_id: item.id
            }

            try{

                ref.wait_me('.wait-me');
                let res=await jq.post(url, form_data);
                ref.alert(res.msg);
                ref.getLeaveApps();
                
            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
                ref.wait_me('.wait-me', 'hide');
            }

        },
        approval_dd_variant: function(status){

            if(status=='Pending'){
                return 'outline-warning';
            }else if(status=='Approved'){
                return 'outline-success';
            }else if(status=='Rejected'){
                return 'outline-danger';
            }else if(status=='Withdrawn'){
                return 'outline-secondary';
            }

        },
        change_hr_approval_status: function(){

            /* const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {

                if (result.isConfirmed) {
                    this.update_hr_approval_status(item);
                }

            }); */

            Swal.fire({
                title: 'Confirmation!',
                text: "Are you sure you want to change HR approval status?",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Confirm',
                cancelButtonText: 'Cancel',
                reverseButtons: true,
                buttonsStyling: false,
                customClass: {
                    confirmButton: 'btn btn-sm btn-success ml-3',
                    cancelButton: 'btn btn-sm btn-danger'
                },
            }).then((result) => {

                if (result.isConfirmed) {
                    this.update_hr_approval_status(item);
                }

            });

        },
        getStatusClass(status) {
                const classes = {
                    'Pending': 'status-pending',
                    'Approved': 'status-approved',
                    'Rejected': 'status-rejected',
                    'Withdrawn': 'status-withdrawn'
                };
                return classes[status] || 'status-default';
        },

        getStatusDotClass(status) {
            const classes = {
                'Pending': 'dot-pending',
                'Approved': 'dot-approved',
                'Rejected': 'dot-rejected',
                'Withdrawn': 'dot-withdrawn'
            };
            return classes[status] || 'dot-default';
        },
        
    }
}
</script>

<style scoped>

.leave-list-page {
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

.bg-gradient-info {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}

.bg-gradient-warning {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.bg-gradient-danger {
  background: linear-gradient(135deg, #f5515f 0%, #9f041b 100%);
}

.text-white-50 {
  color: rgba(255, 255, 255, 0.7) !important;
}

/* Avatar Styles */
.avatar {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-md {
  width: 50px;
  height: 50px;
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

/* Form Label Styling */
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
  padding: 0.5rem 1rem;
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

.leave-row {
  transition: background-color 0.2s;
}

.leave-row:hover {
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

/* Duration Badge */
.duration-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.3rem 0.7rem;
  background-color: #f8f9fa;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #495057;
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

.status-pending {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  color: #92400e;
}
.dot-pending {
  background-color: #f59e0b;
}

.status-approved {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
}
.dot-approved {
  background-color: #10b981;
}

.status-rejected {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #991b1b;
}
.dot-rejected {
  background-color: #ef4444;
}

.status-withdrawn {
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%);
  color: #4a5568;
}
.dot-withdrawn {
  background-color: #718096;
}

/* Badge Styles */
.badge {
  font-weight: 500;
  font-size: 0.75rem;
  padding: 0.35rem 0.65rem;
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

/* Progress Bar */
.progress {
  background-color: #e9ecef;
  border-radius: 10px;
}

.progress-bar {
  border-radius: 10px;
  transition: width 0.3s ease;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }
  
  .table {
    min-width: 1000px;
  }
  
  .btn-sm {
    padding: 0.5rem 0.75rem;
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

.circular-progress {
  position: relative;
  display: inline-block;
}

.progress-ring {
  position: relative;
  display: inline-block;
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

/* Summary Card */
.summary-card, .monthly-usage {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border: 1px solid #eef2f6;
  transition: all 0.3s ease;
}

.summary-card:hover, .monthly-usage:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

/* Quick Stats */
.bg-gradient-light {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  transition: all 0.3s ease;
}

.bg-gradient-light:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.quick-stat {
  border: 1px solid #eef2f6;
}

/* Monthly Bars */
.monthly-bars {
  max-height: 250px;
  overflow-y: auto;
  padding-right: 5px;
}

.monthly-bars::-webkit-scrollbar {
  width: 4px;
}

.monthly-bars::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.monthly-bars::-webkit-scrollbar-thumb {
  background: #667eea;
  border-radius: 10px;
}

/* Stat Items */
.stat-item {
  transition: all 0.2s ease;
}

.stat-item:hover {
  padding-left: 5px;
}

/* Responsive */
@media (max-width: 768px) {
  .circular-progress svg {
    width: 80px;
    height: 80px;
  }
  
  .progress-text .h3 {
    font-size: 1rem;
  }
  
  .summary-stats {
    margin-top: 1rem;
  }
}

</style>