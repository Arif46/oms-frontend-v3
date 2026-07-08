<template>
  <section class="requisition-page">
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
                  <span class="text-secondary">Requisition</span>
                </li>
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  List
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
                    <i class="bx bx-file fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Requisitions</span>
                    <h4 class="mb-0 fw-bold">{{ cn(list, 'total', 0) }}</h4>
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
                    <h4 class="mb-0 fw-bold">{{ pendingCount }}</h4>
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
                    <h4 class="mb-0 fw-bold">{{ approvedCount }}</h4>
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
                    <i class="bx bx-dollar-circle fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Cost</span>
                    <h4 class="mb-0 fw-bold">{{ formatCurrency(totalEstimatedCost) }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Create/Edit Form Card - Modern Compact Design -->
        <div class="row mb-4">
          <div class="col-12">
            <div id="card-notes-form" class="card border-0 shadow-sm rounded-4 overflow-hidden card-notes-form">
              <!-- Card Header with Gradient -->
              <div class="card-header bg-gradient-primary text-white p-3 border-0">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-sm bg-white bg-opacity-25 rounded-3 me-3">
                    <i class="bx bx-pencil fs-5"></i>
                  </div>
                  <div>
                    <h5 class="mb-0 fw-semibold">{{ requisition.id ? 'Edit Requisition' : 'Create New Requisition' }}</h5>
                    <p class="text-white-50 small mb-0">{{ requisition.id ? 'Update requisition details' : 'Add a new requisition to the list' }}</p>
                  </div>
                </div>
              </div>

              <!-- Form Body -->
              <div class="card-body p-3">
                <div class="row g-2 align-items-center">
                  <div class="col-6">
                    <div class="form-floating">
                      <textarea 
                        class="form-control border-0 bg-light" 
                        id="description"
                        placeholder="Enter requisition description"
                        v-model="requisition.description"
                        style="height: 60px; resize: none;"
                      ></textarea>
                      <label for="description" class="text-muted small">
                        <i class="bx bx-detail me-1"></i>Description
                      </label>
                    </div>
                  </div>
                  <div :class="requisition.id != null ? 'col-2' : 'col-4'">
                    <div class="form-floating">
                      <input 
                        type="number" 
                        class="form-control border-0 bg-light text-end" 
                        id="cost"
                        placeholder="Estimate Cost"
                        v-model="requisition.cost"
                      >
                      <label for="cost" class="text-muted small">
                        <i class="bx bx-dollar me-1"></i>Estimate Cost (TK)
                      </label>
                    </div>
                  </div>
                  
                  <!-- <div class="col-2" v-if="requisition.id != null && (auth_user.user_type === 'system_admin' || auth_user.user_type === 'super_admin')">
                    <div class="treeselect-wrapper bg-light rounded-3 p-1">
                      <treeselect 
                        v-model="requisition.status"
                        :options="status_arr"
                        :append-to-body="true"
                        :close-on-select="true"
                        :multiple="false"
                        :clearable="false"
                        placeholder="Select Status"
                        class="treeselect-custom border-0"
                      />
                    </div>
                  </div> -->
                  
                  <div class="col-1">
                    <button 
                      v-if="requisition.id == null" 
                      class="btn btn-primary btn-sm px-3 py-2 rounded-3 shadow-sm w-100"
                      @click="save_requisition()"
                    >
                      <i class="bx bx-save me-1"></i>Save
                    </button>
                    <button 
                      v-else 
                      class="btn btn-primary btn-sm px-3 py-2 rounded-3 shadow-sm w-100"
                      @click="save_requisition()"
                    >
                      <i class="bx bx-refresh me-1"></i>Update
                    </button>
                  </div>
                  <div class="col-1">
                    <button 
                      class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3 w-100"
                      @click="cancel_requisition_form()"
                    >
                      <i class="bx bx-x me-1"></i>Clear
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Search/Filter Card -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden card-notes-form">
              <!-- Filter Header -->
              <div class="card-header bg-white py-2 border-0">
                <div class="d-flex align-items-center">
                  <i class="bx bx-filter-alt text-primary me-2"></i>
                  <span class="fw-semibold">Filter Requisitions</span>
                </div>
              </div>
              
              <!-- Filter Body -->
              <div class="card-body p-4 border-bottom">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-filter-alt me-1"></i>Status
                    </label>
                    <select 
                      class="form-select form-select-sm rounded-3 border-0 shadow-sm"
                      v-model="search.status"
                    >
                      <option value="" disabled selected>Select Status</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Declined">Declined</option>
                      <option value="Referred">Referred</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-dollar me-1"></i>Estimate Cost
                    </label>
                    <input
                      type="number"
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm text-end"
                      placeholder="Filter by Cost"
                      v-model="search.cost"
                    />
                  </div>
                  <div class="col-md-2 d-flex align-items-end gap-2">
                    <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm flex-grow-1" @click="get_requisition_list()">
                      <i class="bx bx-search me-2"></i>Search
                    </button>
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="reset_filter()">
                      <i class="bx bx-reset"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Requisitions Table Card -->
        <div class="row">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <!-- Table Header -->
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center justify-content-between">
                  <div class="d-flex align-items-center">
                    <i class="bx bx-list-ul text-primary me-2 fs-5"></i>
                    <h5 class="mb-0 fw-semibold">Requisition List</h5>
                    <span class="badge bg-primary bg-opacity-10 text-primary ms-2 rounded-pill px-3 py-1">
                      {{ cn(list, 'total', 0) }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Table -->
              <div class="card-body p-0">
                <div class="table-responsive wait-me general-notes-table">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="bg-light">
                      <tr class="bg-color">
                        <th class="ps-4 text-center" style="width:5%;">SL</th>
                        <th class="text-center" style="width:5%;">Name</th>
                        <th class="text-center" style="width:15%;">Date</th>
                        <th class="text-center" style="width:40%;">Requisition</th>
                        <th class="text-center">Estimate Cost</th>
                        <th class="text-center">Status</th>
                        <th class="text-center" style="width:10%;">Actions</th>
                      </tr>
                    </thead>
                    <tbody class="border-top-0">
                      <tr v-if="requisitions === null">
                        <td class="text-center py-5" colspan="7">
                          <div class="spinner-border text-primary" role="status">
                            <span class="visually-hidden">Loading...</span>
                          </div>
                          <p class="text-muted mt-2">Loading requisitions...</p>
                        </td>
                      </tr>
                      <tr v-else-if="requisitions && !requisitions.length">
                        <td class="text-center py-5" colspan="7">
                          <div class="empty-state">
                            <i class="bx bx-file fs-1 text-muted mb-3"></i>
                            <h5 class="text-muted mb-2">No Requisitions Found</h5>
                          </div>
                        </td>
                      </tr>
                      <tr v-else v-for="(item, index) in requisitions" :key="index" class="table_row requisition-row">
                        <td class="text-center align-middle ps-4 fw-medium text-muted">
                          {{ page_sl(list, index) }}
                        </td>
                        <td class="text-center">
                          <div class="d-flex justify-content-start align-items-center" v-if="item.employee">
                            <div @click="employeeDetails(item)" class="avatar-wrapper" style="cursor: pointer;">
                              <div class="avatar avatar-sm me-2">                                            
                                <img v-if="item.employee.avatar && item.employee.avatar.exists" 
                                     :src="item.employee.avatar.url" 
                                     alt="Avatar" 
                                     class="rounded-circle"
                                     style="width: 36px; height: 36px; object-fit: cover;"/>
                                <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                                      style="width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
                                  {{ cn(item.employee, 'avatar.ni', '') || cn(item.employee, 'first_name.charAt(0)', '') || '' }}
                                </span>
                              </div>
                            </div>
                            <div class="d-flex flex-column text-start">
                              <div @click="employeeDetails(item)" class="hand text-truncate fw-semibold emp-detail-link" style="cursor: pointer;">
                                <span v-html="cn(item.employee, 'first_name', '')"></span>
                                <span class="ms-1" v-if="item.employee.last_name" v-html="item.employee.last_name"></span>
                                <span class="ms-1" v-if="item.employee.nickname">
                                  ({{ cn(item.employee, 'nickname', '') }})
                                </span>
                                <router-link :to="`/hr/employees/details/${hash_id(item.employee.id)}`"
                                           v-tooltip="'Employee Code'"
                                           class="badge bg-primary bg-opacity-10 text-white ms-1 text-decoration-none">
                                  {{ cn(item.employee, 'employee_code', '') }}
                                </router-link>
                              </div>
                              <small class="text-truncate text-muted text-left">
                                <span v-if="item.employee.designation"
                                      v-html="item.employee.designation.name"
                                      :class="item.employee.designation.level === 1 ? 'badge rounded-pill bg-label-danger me-1': ''"></span>
                                <span v-if="item.employee.designation && item.employee.designation.department" 
                                      v-html="item.employee.designation.department.name"
                                      class="badge rounded-pill bg-label-secondary ms-1"></span>
                              </small>
                              <small class="text-muted text-left" v-if="item.employee.joining_date">
                                Joining Date: {{ dDate ? dDate(item.employee.joining_date) : formatDateR(item.employee.joining_date) }}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td class="text-center">
                          <div class="d-flex align-items-center justify-content-center">
                            <i class="bx bx-calendar text-muted me-2"></i>
                            <span>{{ formatDateR(item.created_at) }}</span>
                          </div>
                        </td>
                        <td class="text-center">
                          <div class="description-cell" :title="item.description">
                            {{ item.description }}
                          </div>
                        </td>
                        <td class="text-center align-middle">
                          <span class="cost-badge">
                            {{ item.estimated_cost }} TK
                          </span>
                        </td>
                        <td class="text-center align-middle">
                          <span :class="['status-badge', getStatusClass(item.status)]">
                            <span :class="['status-dot', getStatusDotClass(item.status)]"></span>
                            {{ item.status }}
                          </span>
                        </td>
                        <td class="text-center align-middle" width="10%">
                          <div class="btn-group" role="group">
                            <span v-tooltip="'View Details'" 
                                class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                                @click="viewRequisitionDetails(item)"
                                style="cursor: pointer;">
                              <i class="bx bx-show text-info"></i>
                            </span>
                            <span v-tooltip="'Edit'" 
                                  class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                                  @click="edit_requisition(item)"
                                  style="cursor: pointer;">
                              <i class="bx bx-pencil text-primary"></i>
                            </span>
                            <span v-tooltip="'Delete'" 
                                  class="btn btn-sm btn-icon btn-light rounded-circle"
                                  @click="delete_requisition(item)"
                                  style="cursor: pointer;">
                              <i class="bx bx-trash text-danger"></i>
                            </span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Pagination -->
              <div class="card-footer bg-white border-0 py-3" v-if="list && list.total > 0">
                <div class="row align-items-center">
                  <div class="col-md-6 col-12">
                    <div class="dataTables_info text-muted small">
                      {{ pagination_str(list) }}
                    </div>
                  </div>
                  <div class="col-md-6 col-12">
                    <div class="d-flex justify-content-end">
                      <b-pagination 
                        v-if="list" 
                        size="sm" 
                        v-model="list.current_page"
                        :per-page="list.per_page" 
                        :total-rows="list.total" 
                        @input="get_requisition_list"
                        class="custom-pagination mb-0"
                        pills
                      >
                      </b-pagination>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Requisition Details Modal -->
      <b-modal 
        ref="requisitionDetailsModal" 
        size="lg" 
        hide-footer 
        centered 
        title="Requisition Details" 
        class="requisition-modal"
        id="requisition-details-modal"
      >
        <template #modal-title>
          <div class="d-flex align-items-center">
            <div class="avatar avatar-md me-3">
              <img 
                v-if="selectedRequisition && selectedRequisition.employee && selectedRequisition.employee.avatar && selectedRequisition.employee.avatar.exists" 
                :src="selectedRequisition.employee.avatar.url" 
                class="rounded-circle" 
                :alt="selectedRequisition.employee.first_name"
                style="width: 45px; height: 45px; object-fit: cover;"
              >
              <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                    style="width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                {{ selectedRequisition && selectedRequisition.employee ? 
                    (selectedRequisition.employee.first_name ? selectedRequisition.employee.first_name.charAt(0) : '') + 
                    (selectedRequisition.employee.last_name ? selectedRequisition.employee.last_name.charAt(0) : '') : '' }}
              </span>
            </div>
            <div>
              <h5 class="mb-0 fw-bold">Requisition Details</h5>
              <p class="text-muted small mb-0">
                {{ selectedRequisition && selectedRequisition.employee ? 
                    selectedRequisition.employee.first_name + ' ' + selectedRequisition.employee.last_name : '' }}
              </p>
            </div>
          </div>
        </template>

        <div class="modal-body p-4" v-if="selectedRequisition">
          <!-- Employee Summary -->
          <div class="row mb-4">
            <div class="col-md-12">
              <div class="bg-light p-3 rounded-3">
                <div class="row g-3">
                  <div class="col-md-4">
                    <label class="text-muted small mb-1">Employee Code</label>
                    <p class="fw-semibold mb-0">{{ cn(selectedRequisition.employee, 'employee_code', 'N/A') }}</p>
                  </div>
                  <div class="col-md-4">
                    <label class="text-muted small mb-1">Designation</label>
                    <p class="fw-semibold mb-0">{{ cn(selectedRequisition.employee, 'designation.name', 'N/A') }}</p>
                  </div>
                  <div class="col-md-4">
                    <label class="text-muted small mb-1">Department</label>
                    <p class="fw-semibold mb-0">
                      {{ selectedRequisition.employee && selectedRequisition.employee.designation && 
                          selectedRequisition.employee.designation ? 
                          selectedRequisition.employee.designation.name : 'N/A' }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Requisition Details -->
          <div class="row mb-4">
            <div class="col-md-12">
              <div class="card border-0 shadow-sm">
                <div class="card-header bg-white py-2">
                  <h6 class="mb-0 fw-semibold">Requisition Information</h6>
                </div>
                <div class="card-body">
                  <div class="row g-3">
                    <div class="col-md-6">
                      <div class="info-item">
                        <label class="text-muted small mb-1">Description</label>
                        <p class="fw-semibold mb-0 p-2 bg-light rounded-3">{{ selectedRequisition.description }}</p>
                      </div>
                    </div>
                    <div class="col-md-3">
                      <div class="info-item">
                        <label class="text-muted small mb-1">Estimated Cost</label>
                        <p class="fw-bold text-primary fs-5 mb-0">{{ formatCurrency(selectedRequisition.estimated_cost) }} TK</p>
                      </div>
                    </div>
                    <div class="col-md-3">
                      <!-- <div class="info-item">
                        <label class="text-muted small mb-1">Current Status</label>
                        <span :class="['status-badge', getStatusClass(selectedRequisition.status)]" class="d-inline-block mt-1">
                          <span :class="['status-dot', getStatusDotClass(selectedRequisition.status)]"></span>
                          {{ selectedRequisition.status }}
                        </span>
                      </div> -->
                      <div class="info-item">
                        <label class="text-muted small mb-1">Status</label>
                        <select 
                          class="form-select form-select-sm rounded-3 border-0 shadow-sm"
                          v-model="statusUpdateData.status"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Declined">Declined</option>
                          <option value="Referred">Referred</option>
                          <option value="Completed">Completed</option>
                        </select>
                    </div>
                    </div>
                    <div class="col-md-6">
                      <div class="info-item">
                        <label class="text-muted small mb-1">Created Date</label>
                        <p class="fw-semibold mb-0">{{ formatDateR(selectedRequisition.created_at) }}</p>
                      </div>
                    </div>
                    <div class="col-md-6" v-if="selectedRequisition.updated_at">
                      <div class="info-item">
                        <label class="text-muted small mb-1">Last Updated</label>
                        <p class="fw-semibold mb-0">{{ formatDateR(selectedRequisition.updated_at) }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Status Update Section (for admins) -->
          <div class="row" v-if="auth_user && (auth_user.user_type === 'system_admin' || auth_user.user_type === 'super_admin')">
            <div class="col-md-12">
              <div class="card border-0 shadow-sm bg-light">
                <div class="card-body">
                  <div class="row g-3 align-items-center">
                    <div class="col-md-4">
                    </div>
                    <div class="col-md-4 text-center">
                      <button 
                        class="btn btn-primary w-100"
                        @click="update_requisition"
                      >
                        <i class="bx bx-refresh me-2"></i>Update Status
                      </button>
                    </div>
                    <div class="col-md-4">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <template #modal-footer>
          <div class="modal-footer border-0 pt-0">
            <button
              type="button"
              class="btn btn-light px-4 py-2 rounded-3"
              @click="$refs.requisitionDetailsModal.hide()"
            >
              <i class="bx bx-x me-2"></i>Close
            </button>
          </div>
        </template>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from 'moment';
import { BPagination } from "bootstrap-vue";
import Swal from 'sweetalert2';

export default {
  name: 'RequisitionList',
  components: {
    MainLayout,
    Treeselect,
    BPagination,
  },
  data() {
    return {
      config: {
        dateFormat: 'd M Y',
        mode: 'range'
      },
      list: null,
      requisitions: null,
      requisition: {
        id: null,
        employee_id: null,
        description: null,
        cost: null,
        status: null
      },
      status_arr: [
        { id: "Pending", label: "Pending" },
        { id: "Approved", label: "Approved" },
        { id: "Declined", label: "Declined" },
        { id: "Referred", label: "Referred" },
        { id: "Completed", label: "Completed" }
      ],
      search: {
        status: null,
        cost: null
      },
      selectedRequisition: null,
      selectedRequisitionForStatus: null,
      statusUpdateData: {
        id: null,
        status: null,
        description: null,
        cost: null,
        reason: '',
        requisition_id: null
      },
      // auth_user: {
      //   user_type: 'system_admin' // This should come from your actual auth system
      // }
    }
  },
  computed: {
    pendingCount() {
      if (!this.requisitions) return 0;
      return this.requisitions.filter(item => item.status === 'Pending').length;
    },
    approvedCount() {
      if (!this.requisitions) return 0;
      return this.requisitions.filter(item => item.status === 'Approved').length;
    },
    totalEstimatedCost() {
      if (!this.requisitions) return 0;
      return this.requisitions.reduce((sum, item) => sum + (parseFloat(item.estimated_cost) || 0), 0);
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
      get_requisition_list: async function(page=1){

        let ref=this;
        ref.requisitions = null;
        let url=ref.apiUrl('api/v1/client/ajax/get_all_requisitions');
        let jq=ref.jq();

        ref.wait_me('.general-notes-table');

        let qstr=Object.assign({
          page: page
        }, this.search);

        try {

            let res=await jq.get(url, qstr);
            ref.list = res.data.requisitions;
            ref.requisitions = res.data.requisitions.data;
            ref.cancel_requisition_form();
        }catch(error){
            ref.alert(ref.err_msg(error), 'error');            
        }finally{
            ref.wait_me('.general-notes-table', 'hide');
        }

      },
      reset_filter: async function(){

        this.search.status = null;
        this.search.cost = null;
        await this.get_requisition_list();

      },
      change_task_status: function(task){

        let ref=this;
        this.active_task=task;
        let progress_status=task.progress_status?task.progress_status:'Pending';

        Swal.fire({
          title: 'Update task status',
          input: 'radio',
          inputValue: progress_status,
          inputOptions: {
            'Pending':'Pending', 'Ongoing':'Ongoing', 'Completed':'Completed'
          },
          showCancelButton: true,
          confirmButtonText: 'Change Status',
          customClass: {
            confirmButton: 'btn btn-sm-custom btn-label-secondary',
            cancelButton: 'btn btn-sm-custom btn-secondary'
          }
        }).then((result) => {
          console.log(result);
          if (result.isConfirmed){
            ref.confirm_change_task_status(task, result.value);
          }
        });

      },
      show_notes_form: function(){
        this.flag.show_notes_form=true;
      },
      cancel_requisition_form:async function(){
        this.requisition.id = null
        this.requisition.description = null
        this.requisition.cost = null
        this.requisition.status = null

      },
      save_requisition: async function(){

        let ref=this;
        let url=ref.apiUrl('api/v1/client/ajax/store_requisition');
        let jq=ref.jq();

        ref.wait_me("#card-notes-form");
        
        try {
            let res=await jq.post(url, this.requisition);
            this.get_requisition_list();
            ref.cancel_requisition_form();
            ref.alert(res.msg);
        } catch (error) {
          ref.alert(ref.err_msg(error), "error");
        }finally{
          ref.wait_me("#card-notes-form", "hide");
        }

      },
      update_requisition: async function() {
          if (!this.statusUpdateData.status || this.statusUpdateData.status === this.selectedRequisition.status) {
            this.alert('Please select a different status', 'warning');
            return;
          }
  
          let ref = this;
          let url = ref.apiUrl('api/v1/client/ajax/update_requisition_status');
          let jq = ref.jq();

          ref.wait_me("#requisition-details-modal");
  
          try {
            let res = await jq.post(url, {
              id: this.selectedRequisition.id,
              status: this.statusUpdateData.status,
              reason: this.statusUpdateData.reason || ''
            });
            
            ref.alert(res.msg);
            await ref.get_requisition_list();
            ref.$refs.requisitionDetailsModal.hide();
            ref.selectedRequisition = null;
            ref.statusUpdateData = {
              status: null,
              reason: '',
              requisition_id: null
            };
          } catch (error) {
            ref.alert(ref.err_msg(error), 'error');
          } finally{
            ref.wait_me("#requisition-details-modal", "hide");
          }
        },
      delete_requisition: function(item){

        let ref=this;

        Swal.fire({
          title: 'Delete Confirmation?',
          text: "Press 'Delete' to confirm.",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#d33',
          cancelButtonColor: '#aaa',
          confirmButtonText: 'Delete'
        }).then((result)=>{
          if (result.isConfirmed){
            ref.confirm_delete_requisition(item);
          }
        });

      },
      confirm_delete_requisition: async function(item){

        let ref=this;
        let jq=this.jq();
        let url=ref.apiUrl('api/v1/client/ajax/delete_requisition');

        let form_data={
          id: item.id
        }

        try {
          let res=await jq.post(url, form_data);
          ref.alert(res.msg);
          ref.get_requisition_list();
        }catch(error){
          ref.alert(ref.err_msg(error), 'error');
        }

      },
      edit_requisition(item){
        this.requisition.id = item.id
        this.requisition.description = item.description
        this.requisition.cost = item.estimated_cost
        this.requisition.status = item.status
      },
      viewRequisitionDetails(item) {
        this.selectedRequisition = item;
        this.statusUpdateData.status = item ? item.status : null;
        this.statusUpdateData.requisition_id = item ? item.id : null;
        this.statusUpdateData.description = item ? item.description : null;
        this.statusUpdateData.cost = item ? item.estimated_cost : null;
        this.$refs.requisitionDetailsModal.show();
      },
      formatDateR(dateString) {
        let date = new Date(dateString)
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
      },
      getStatusClass(status) {
        const classes = {
          'Pending': 'status-pending',
          'Approved': 'status-approved',
          'Declined': 'status-declined',
          'Referred': 'status-referred',
          'Completed': 'status-completed'
        };
        return classes[status] || 'status-default';
      },

      getStatusDotClass(status) {
        const classes = {
          'Pending': 'dot-pending',
          'Approved': 'dot-approved',
          'Declined': 'dot-declined',
          'Referred': 'dot-referred',
          'Completed': 'dot-completed'
        };
        return classes[status] || 'dot-default';
      }
  },
  created: function(){
    this.setup_urls();
  },
  mounted: function(){
    this.get_requisition_list();
  }
}
</script>

<style scoped>
/* Modern Professional Design */
.requisition-page {
  background-color: #f8f9fa;
  min-height: 100vh;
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

.text-white-50 {
  color: rgba(255, 255, 255, 0.7) !important;
}

/* Avatar Styles */
.avatar {
  width: 40px;
  height: 40px;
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

/* Form Styling */
.form-floating > .form-control {
  border-radius: 10px;
  height: 60px;
}

.form-floating > .form-control:focus {
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  background-color: #fff !important;
}

.form-floating > label {
  padding: 1rem 0.75rem;
  color: #6c757d;
}

/* Treeselect Customization */
.treeselect-wrapper {
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: 2px;
}

:deep(.treeselect-custom .vue-treeselect__control) {
  border: none;
  background-color: transparent;
  min-height: 58px;
  border-radius: 8px;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
  background-color: rgba(0, 0, 0, 0.02);
}

:deep(.treeselect-custom .vue-treeselect__placeholder) {
  color: #6c757d;
}

/* Button Styles */
.btn {
  font-weight: 500;
  transition: all 0.2s;
}

.btn-sm {
  padding: 0.4rem 1rem;
  font-size: 0.875rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Table Styles */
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

.bg-color {
  background-color: #F3F4F4;
}

.table_row:hover {
  background-color: rgba(102, 126, 234, 0.05);
}

/* Description Cell */
.description-cell {
  max-width: 300px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #495057;
}

/* Cost Badge */
.cost-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  background: linear-gradient(135deg, #667eea 10%, #764ba2 100%);
  color: white;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.85rem;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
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

.status-declined {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #991b1b;
}
.dot-declined {
  background-color: #ef4444;
}

.status-referred {
  background: linear-gradient(135deg, #fff3cd 0%, #ffe69c 100%);
  color: #856404;
}
.dot-referred {
  background-color: #fbbf24;
}

.status-completed {
  background: linear-gradient(135deg, #d1fae5 0%, #a7f7d0 100%);
  color: #065f46;
}
.dot-completed {
  background-color: #059669;
}

/* Badge Styles */
.badge {
  font-weight: 500;
  font-size: 0.75rem;
}

/* Empty State */
.empty-state {
  padding: 2rem;
  text-align: center;
}

.empty-state i {
  font-size: 3rem;
  color: #dee2e6;
}

/* Pagination Styles */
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

:deep(.custom-pagination .disabled .page-link) {
  color: #dee2e6;
}

/* Button Group */
.btn-group {
  gap: 0.25rem;
}

/* Card Styles */
.card {
  background: #FFFFFF;
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .table {
    min-width: 1000px;
  }
  
  .cost-badge {
    padding: 0.3rem 0.6rem;
    font-size: 0.75rem;
  }
}

/* Original hover effects preserved */
.table_row:hover .table_action {
  margin-top: 4px;
  display: block;
}

.table_row:hover .table_tags_icon,
.table_row:hover .table_project_icon,
.table_row:hover .table_edit_icon,
.table_row:hover .table_description_icon {
  display: inline-block;
  border-radius: 6px;
  box-shadow: 0 1px 10px #00000040;
  border: 0.6px dashed #aeacb0;
  padding: 0.2em 0.3em;
  background: white;
  color: #aeacb0;
  font-size: 10px;
  margin-left: 5px;
  cursor: pointer;
}

/* Employee Details Link */
.emp-detail-link {
  cursor: pointer;
}

.emp-detail-link:hover {
  color: #667eea !important;
}

</style>