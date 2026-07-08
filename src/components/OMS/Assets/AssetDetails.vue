<template>
  <section class="asset-details-page">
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
                  <router-link to="/asset/asset-list" class="text-secondary">
                    Asset Applications
                  </router-link>
                </li>
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  Asset Details
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Back Button -->
        <div class="row mb-3">
          <div class="col-12">
            <router-link to="/asset/asset-list" class="btn btn-outline-primary btn-sm rounded-3">
              <i class="bx bx-arrow-back me-1"></i> Back to List
            </router-link>
          </div>
        </div>

        <div class="row g-4">
          <!-- Left Column - Asset Information -->
          <div class="col-lg-4">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top modern-asset-info" style="top: 20px;">
              <!-- Card Header -->
              <div class="card-header bg-gradient-primary text-white p-3 border-0 d-flex align-items-center">
                <div class="avatar avatar-md bg-white bg-opacity-25 rounded-3 me-3 shadow-sm d-flex justify-content-center align-items-center">
                  <i class="bx bx-package fs-4 text-dark"></i>
                </div>
                <div>
                  <h5 class="mb-0 fw-bold" style="letter-spacing: .02em;">Asset Information 
                    <span class="badge rounded-pill px-3 py-2" :class="cn(info, 'leave_app.assigned_for', '') ? 'bg-success' : 'bg-secondary'">
                      {{ cn(info, 'leave_app.assigned_for', '') ? 'Assigned' : 'In Stock' }}
                    </span></h5>
                  <p class="text-white-50 small mb-0">Details and specifications</p>
                </div>
              </div>

              <div class="card-body p-0">
                  <!-- Asset Details List - 2 Column Layout -->
                  <div class="p-4">
                    <div class="row g-4">
                      <!-- Left Column -->
                      <div class="col-md-6">
                        <div class="details-list">
                          <!-- Asset Name -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.asset_name', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-tag"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Asset Name</div>
                                <div class="detail-value fw-medium">{{ cn(info.leave_app, 'asset_name', '') }}</div>
                              </div>
                            </div>
                          </div>
                          <!-- Asset Type -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.asset_type', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-tag"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Type</div>
                                <div class="detail-value fw-medium">{{ cn(info.leave_app.asset_type, 'name', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Model -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.model_name', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-cog"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Model</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.model_name', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Brand -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.brand', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-tag"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Brand</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.brand', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Serial / IMEI -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.serial_no', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-barcode"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Serial / IMEI</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.serial_no', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- PO No -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.po_no', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-receipt"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">PO No</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.po_no', '') }}</div>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>

                      <!-- Right Column -->
                      <div class="col-md-6">
                        <div class="details-list">
                          <!-- Purchase Date -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.purchase_date', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-calendar"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Purchase Date</div>
                                <div class="detail-value fw-medium">{{ fDate(info.leave_app.purchase_date) }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Invoice Date -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.invoice_date', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-calendar"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Invoice Date</div>
                                <div class="detail-value fw-medium">{{ fDate(info.leave_app.invoice_date) }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Warranty -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.warranty_months', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-shield"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Warranty</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.warranty_months', '') }} months</div>
                              </div>
                            </div>
                          </div>

                          <!-- Warranty Expiry -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.warranty_expiry', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-calendar-check"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Warranty Expiry</div>
                                <div class="detail-value fw-medium" :class="{'text-danger': isWarrantyExpired}">
                                  {{ fDate(info.leave_app.warranty_expiry) }}
                                  <span v-if="isWarrantyExpired" class="badge bg-danger ms-2">Expired</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <!-- Vendor -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.vendor_name', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-building"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Vendor</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.vendor_name', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Vendor Contact -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.vendor_contact', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-phone"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Vendor Contact</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.vendor_contact', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Notes -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.notes', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-note"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Notes</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.notes', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Attachments -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.invoice_media_id', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-file"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Invoice</div>
                                <a :href="info.leave_app.invoice_media_id_url" target="_blank" class="detail-link fw-medium">
                                  <i class="bx bx-download me-1"></i>Download
                                </a>
                              </div>
                            </div>
                          </div>

                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.warranty_media_id', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-id-card"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Warranty Card</div>
                                <a :href="cn(info, 'leave_app.warranty_media_id_url', '')" target="_blank" class="detail-link fw-medium">
                                  <i class="bx bx-download me-1"></i>Download
                                </a>
                              </div>
                            </div>
                          </div>
                          
                          <!-- Invoice No -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.invoice_no', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-receipt"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Invoice No</div>
                                <div class="detail-value fw-medium">{{ cn(info, 'leave_app.invoice_no', '') }}</div>
                              </div>
                            </div>
                          </div>

                          <!-- Cost -->
                          <div class="detail-item mb-3" v-if="cn(info, 'leave_app.cost_amount', null)">
                            <div class="d-flex align-items-start">
                              <div class="detail-icon-modern me-3">
                                <i class="bx bx-dollar"></i>
                              </div>
                              <div class="flex-grow-1">
                                <div class="detail-label text-muted small text-uppercase mb-1">Cost</div>
                                <div class="detail-value fw-bold text-primary">
                                  {{ formatCurrency(info.leave_app.cost_amount) }} {{ info.leave_app.currency || 'BDT' }}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>

          <!-- Right Column - Assignments & Maintenance -->
          <div class="col-lg-8">
            <!-- Assign / Reassign User Card - Redesigned -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center">
                  <i class="bx bx-user-check text-primary me-2 fs-5"></i>
                  <h5 class="mb-0 fw-semibold">Assign / Reassign User</h5>
                </div>
              </div>
              <div class="card-body p-4">
                <div class="row g-3">
                  <div class="col-md-5">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-user me-1"></i>Asset User
                    </label>
                    <div class="treeselect-wrapper">
                      <treeselect
                        v-model="assignForm.user_id"
                        :options="employeeList"
                        :value-format="'id'"
                        :append-to-body="true"
                        :clearable="true"
                        class="treeselect-custom"
                      />
                    </div>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar me-1"></i>Assign Date <span class="text-danger">*</span>
                    </label>
                    <flat-pickr 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker" 
                      v-model="assignForm.assigned_date" 
                      :config="{ 
                        maxDate: 'today', 
                        dateFormat: 'Y-m-d',
                        altFormat: 'F j, Y',
                        altInput: true
                      }" 
                      placeholder="Select date"
                    />
                  </div>
                  <div class="col-md-3 d-flex align-items-end">
                    <button
                      class="btn btn-primary w-100 py-2 rounded-3 shadow-sm"
                      :disabled="savingAssign || !assignForm.assigned_date"
                      @click="saveAssignment"
                    >
                      <i class="bx bx-save me-2"></i>
                      {{ savingAssign ? 'Saving...' : 'Save' }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Asset History Card -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center">
                  <i class="bx bx-history text-primary me-2 fs-5"></i>
                  <h5 class="mb-0 fw-semibold">Assignment History</h5>
                </div>
              </div>
              <div class="card-body p-0">
                <div class="table-responsive">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="bg-light">
                      <tr>
                        <th class="ps-4" width="50">#</th>
                        <th>Assigned To</th>
                        <th>Assigned Date</th>
                        <th>Release Date</th>
                        <th class="pe-4">Assigned By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="info.assetAssignmentHistory === null">
                        <td colspan="5" class="text-center py-4">
                          <div class="spinner-border spinner-border-sm text-primary" role="status">
                            <span class="visually-hidden">Loading...</span>
                          </div>
                          <span class="ms-2 text-muted">Loading history...</span>
                        </td>
                      </tr>
                      <tr v-else-if="!info.assetAssignmentHistory || !info.assetAssignmentHistory.length">
                        <td colspan="5" class="text-center py-4 text-muted">
                          <i class="bx bx-history fs-4 mb-2 d-block"></i>
                          No assignment history found
                        </td>
                      </tr>
                      <tr v-else v-for="(item, index) in info.assetAssignmentHistory" :key="index">
                        <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                        <td>
                          <div class="d-flex align-items-center">
                            <div class="avatar avatar-xs bg-gradient-primary text-white rounded-circle me-2">
                              <span>{{ item.employee.first_name.charAt(0) }}{{ item.employee.last_name.charAt(0) }}</span>
                            </div>
                            <span>{{ item.employee.first_name }} {{ item.employee.last_name }}</span>
                          </div>
                        </td>
                        <td>
                          <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                            {{ item.assigned_date ? dDate(item.assigned_date) : '—' }}
                          </span>
                        </td>
                        <td>
                          <span v-if="item.release_date" class="badge bg-light text-dark px-3 py-2 rounded-pill">
                            {{ dDate(item.release_date) }}
                          </span>
                          <span v-else class="badge bg-success bg-opacity-10 text-white px-3 py-2 rounded-pill">
                            Current
                          </span>
                        </td>
                        <td class="pe-4">{{ item.user.name || '—' }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Maintenance Card -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center justify-content-between">
                  <div class="d-flex align-items-center">
                    <i class="bx bx-wrench text-primary me-2 fs-5"></i>
                    <h5 class="mb-0 fw-semibold">Maintenance Records</h5>
                  </div>
                  <button
                    class="btn btn-primary btn-sm px-3 py-2 rounded-3"
                    @click="onAddNewMaintenance"
                    v-if="!showMaintenanceForm"
                  >
                    <i class="bx bx-plus me-1"></i>Add New
                  </button>
                </div>
              </div>

              <!-- Maintenance Form - Redesigned -->
              <div v-if="showMaintenanceForm" class="card-body bg-light border-bottom p-4">
                <h6 class="fw-semibold mb-3">{{ editingMaintenance ? 'Edit' : 'Add' }} Maintenance Record</h6>
                <div class="row g-3">
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar me-1"></i>Date <span class="text-danger">*</span>
                    </label>
                    <flat-pickr
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker"
                      v-model="maintenanceForm.maintain_date"
                      :config="{ 
                        dateFormat: 'Y-m-d',
                        altFormat: 'F j, Y',
                        altInput: true
                      }" 
                      placeholder="Select date"
                    />
                  </div>
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-dollar me-1"></i>Cost <span class="text-danger">*</span>
                    </label>
                    <input 
                      type="number" 
                      min="0" 
                      step="0.01" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      v-model="maintenanceForm.cost" 
                      placeholder="0.00"
                    >
                  </div>
                  <div class="col-md-12">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-comment me-1"></i>Comments
                    </label>
                    <textarea 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      v-model="maintenanceForm.comments" 
                      placeholder="Enter maintenance comments..."
                      rows="2"
                    ></textarea>
                  </div>
                  <div class="col-12 d-flex justify-content-end gap-2 mt-2">
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="resetMaintenanceForm">
                      Cancel
                    </button>
                    <button 
                      class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm"
                      :disabled="savingMaintenance || !maintenanceForm.maintain_date || maintenanceForm.cost === ''"
                      @click="saveMaintenance"
                    >
                      <i class="bx bx-save me-1"></i>
                      {{ savingMaintenance ? (editingMaintenance ? 'Updating...' : 'Saving...') : (editingMaintenance ? 'Update' : 'Save') }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Maintenance List -->
              <div class="card-body p-0">
                <div class="table-responsive">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="bg-light">
                      <tr>
                        <th class="ps-4" width="50">#</th>
                        <th>Date</th>
                        <th>Cost</th>
                        <th>Comments</th>
                        <th class="text-center" width="100">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="info.assetMaintenanceHistory === null">
                        <td colspan="5" class="text-center py-4">
                          <div class="spinner-border spinner-border-sm text-primary" role="status">
                            <span class="visually-hidden">Loading...</span>
                          </div>
                          <span class="ms-2 text-muted">Loading maintenance...</span>
                        </td>
                      </tr>
                      <tr v-else-if="!info.assetMaintenanceHistory || !info.assetMaintenanceHistory.length">
                        <td colspan="5" class="text-center py-4 text-muted">
                          <i class="bx bx-wrench fs-4 mb-2 d-block"></i>
                          No maintenance records found
                        </td>
                      </tr>
                      <tr v-else v-for="(m, idx) in info.assetMaintenanceHistory" :key="m.id">
                        <td class="ps-4 fw-medium text-muted">{{ idx + 1 }}</td>
                        <td>
                          <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                            {{ m.maintain_date ? dDate(m.maintain_date) : '—' }}
                          </span>
                        </td>
                        <td>
                          <span class="cost-badge-small">
                            {{ formatCurrency(m.cost) }} TK
                          </span>
                        </td>
                        <td>{{ m.comments || '—' }}</td>
                        <td class="text-center">
                          <button class="btn btn-sm btn-icon btn-light rounded-circle" @click="editMaintenance(m)">
                            <i class="bx bx-pencil text-primary"></i>
                          </button>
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
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from "@riophae/vue-treeselect";
import { BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from 'sweetalert2';
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
    name: 'AssetDetails',
    components:{
        MainLayout,
        BDropdown, BDropdownItem,
        Treeselect,
        flatPickr
    },
    data(){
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
                },
                fp_any_date: {
                    dateFormat: 'Y-m-d',
                    altFormat: 'F j, Y',
                    altInput: true
                }
            },
            employeeList: [],
            assignForm: {
                asset_id: this.$route.params.id ? this.hash_id(this.$route.params.id, false)[0] : null,
                user_id: null,
                assigned_date: null,
            },
            savingAssign: false,
            showMaintenanceForm: false,
            maintenanceForm: {
                id: null,
                asset_id: this.$route.params.id ? this.hash_id(this.$route.params.id, false)[0] : null,
                maintain_date: new Date().toISOString().slice(0,10),
                cost: '',
                comments: '',
                vendor_name: '',
                invoice_no: '',
                performed_by_employee_id: null,
                next_due_date: null,
                attachment_media_id: null,
            },
            savingMaintenance: false,
            editingMaintenance: false,

            info: {
                leave_app_id: null,
                leave_app: null,
                employee: null,
                assetAssignmentHistory: [],
                assetMaintenanceHistory: null,
            },
            flag:{
                show_act_logs: true
            },
            list:{
                act_logs: null
            },
            this_year_application: 0,
            attendance_list: [],
            total_leave: 0,
            total_absent: 0,
            total: 0
        }
    },
    computed: {
        isWarrantyExpired() {
            if (this.info && this.info.leave_app && this.info.leave_app.warranty_expiry) {
                const expiry = new Date(this.info.leave_app.warranty_expiry);
                const today = new Date();
                return expiry < today;
            }
            return false;
        }
    },
    methods: {
        // formatCurrency(value) {
        //     if (!value && value !== 0) return '0';
        //     return new Intl.NumberFormat().format(value);
        // },
        formatCurrency(value) {
          if (!value && value !== 0) return '0.00';

          return parseFloat(value).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          });
        },
        onAddNewMaintenance() {
            this.editingMaintenance = false;
            this.resetMaintenanceForm();
            this.showMaintenanceForm = true;
        },
        onCancelMaintenance() {
            this.editingMaintenance = false;
            this.resetMaintenanceForm();
            this.showMaintenanceForm = false;
        },

        async getMaintenanceList() {
            const ref = this;
            const jq = ref.jq();

            let qstr={
                asset_id: this.info.leave_app_id
            };

            ref.wait_me("#emp-details, #leave-app-details");
                
            try{
                ref.info.assetMaintenanceHistory = null;
                let res=await jq.get(ref.apiUrl('api/v1/client/ajax/asset_list_maintenance'), qstr);
                ref.info.assetMaintenanceHistory = res.data.items || [];
            } catch (err) {
                ref.info.assetMaintenanceHistory = [];
                ref.alert(ref.err_msg(err), "error");
            }
        },

        async saveMaintenance() {
            const ref = this;
            const jq = ref.jq();

            if (!ref.maintenanceForm.asset_id) return ref.alert("Asset reference missing.", "error");
            if (!ref.maintenanceForm.maintain_date) return ref.alert("Select a maintenance date.", "warning");
            if (ref.maintenanceForm.cost === '' || isNaN(Number(ref.maintenanceForm.cost)) || Number(ref.maintenanceForm.cost) < 0)
                return ref.alert("Enter a valid cost (>= 0).", "warning");

            const payload = { ...ref.maintenanceForm };

            try {
                ref.savingMaintenance = true;
                ref.wait_me("#leave-app-details");

                if (ref.editingMaintenance && ref.maintenanceForm.id) {
                    await jq.post(ref.apiUrl("api/v1/client/ajax/asset_update_maintenance"), payload);
                    ref.alert("Maintenance updated.");
                } else {
                    await jq.post(ref.apiUrl("api/v1/client/ajax/asset_store_maintenance"), payload);
                    ref.alert("Maintenance saved.");
                }

                await ref.getMaintenanceList();
                ref.resetMaintenanceForm();
                ref.showMaintenanceForm = false;
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.savingMaintenance = false;
                ref.wait_me("#leave-app-details", "hide");
            }
        },

        editMaintenance(item) {
            this.editingMaintenance = true;
            this.showMaintenanceForm = true;
            this.maintenanceForm = {
                id: item.id,
                asset_id: this.maintenanceForm.asset_id,
                maintain_date: item.maintain_date || null,
                cost: item.cost,
                comments: item.comments || '',
                vendor_name: item.vendor_name || '',
                invoice_no: item.invoice_no || '',
                performed_by_employee_id: item.performed_by_employee_id || null,
                next_due_date: item.next_due_date || null,
                attachment_media_id: item.attachment_media_id || null,
            };
        },

        resetMaintenanceForm() {
            this.editingMaintenance = false;
            this.maintenanceForm = {
                id: null,
                asset_id: this.maintenanceForm.asset_id,
                maintain_date: new Date().toISOString().slice(0,10),
                cost: '',
                comments: '',
                vendor_name: '',
                invoice_no: '',
                performed_by_employee_id: null,
                next_due_date: null,
                attachment_media_id: null,
            };
        },
        
        async getEmployees() {
            const ref = this;
            const jq = ref.jq();
            try {
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/employee_list"));
                if (res.data && res.data.employees && res.data.employees.length) {
                    this.employeeList = res.data.employees.map(e => ({
                        id: e.id,
                        label: `${e.first_name} ${e.last_name}${e.employee_code ? ' (' + e.employee_code + ')' : ''}`,
                    }));
                } else {
                    this.employeeList = [];
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        
        async saveAssignment() {
            const ref = this;
            const jq = ref.jq();

            if (!ref.assignForm.assigned_date) {
                return ref.alert("Please select a user and assign date.", "warning");
            }
            if (!ref.assignForm.asset_id) {
                return ref.alert("Asset reference missing. Refresh and try again.", "error");
            }

            try {
                ref.savingAssign = true;
                ref.wait_me("#leave-app-details");
                const payload = {
                    asset_id: ref.assignForm.asset_id,
                    user_id: ref.assignForm.user_id,
                    assign_date: ref.assignForm.assigned_date,
                };
                const res = await jq.post(ref.apiUrl("api/v1/client/ajax/store_asset_user"), payload);

                ref.alert(res.msg || "Assigned successfully.");
                await ref.init_data();
                ref.assignForm.user_id = null;
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.savingAssign = false;
                ref.wait_me("#leave-app-details", "hide");
            }
        },
        
        set_leave_app_id: function(){
            let ref=this;
            try {
                ref.info.leave_app_id=ref.hash_id(ref.$route.params.id, false)[0];
                if(!ref.info.leave_app_id) throw new Error('Invalid asset information');
            } catch(error){
                ref.alert(ref.err_msg(error), 'error');
                ref.$router.push('/asset/asset-list');
            }
        },
        
        init_data: async function(){
            if(!this.info.leave_app_id) return;

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/asset_app_data');

            let qstr={
                leave_app_id: this.info.leave_app_id
            };

            ref.wait_me("#emp-details, #leave-app-details");

            try{
                let res=await jq.get(url, qstr);
                ref.info.leave_app=res.data.asset_app;
                ref.info.assetAssignmentHistory=res.data.assetAssignmentHistory;
            } catch(error){
                ref.alert(ref.err_msg(error), 'error');
            } finally{
                ref.wait_me("#emp-details, #leave-app-details", 'hide');
            }
        },
    },
    created: function(){
        this.setup_urls();
        this.set_leave_app_id();
        this.assignForm.assigned_date = new Date().toISOString().slice(0,10);
    },
    mounted: function(){
        this.getMaintenanceList();
        this.getEmployees();
        this.init_data();
    }
}
</script>

<style scoped>
.asset-details-page {
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Gradient Background */
.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.text-white-50 {
  color: rgba(255, 255, 255, 0.7) !important;
}

/* Avatar */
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

.avatar-xl {
  width: 80px;
  height: 80px;
}

.avatar-xs {
  width: 30px;
  height: 30px;
  font-size: 0.8rem;
  font-weight: 600;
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
.form-control-sm, .form-select-sm {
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

.form-control-sm:hover, .form-select-sm:hover {
  background-color: #f1f3f5 !important;
}

.form-control-sm:focus, .form-select-sm:focus {
  background-color: #ffffff !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
  outline: none;
}

.form-control-sm::placeholder {
  color: #adb5bd;
  font-size: 0.875rem;
}

/* Textarea styling */
textarea.form-control-sm {
  height: auto !important;
  min-height: 80px;
  resize: vertical;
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

/* Date picker styling */
.date-picker {
  background-color: #f8f9fa !important;
  border: none !important;
  height: 40px !important;
  font-size: 0.875rem !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
  border-radius: 8px !important;
  width: 100%;
}

.date-picker:hover {
  background-color: #f1f3f5 !important;
}

.date-picker:focus {
  background-color: #ffffff !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
}

/* Flatpickr calendar customization */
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

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline-primary {
  border: 1px solid #667eea;
  color: #667eea;
  background: transparent;
}

.btn-outline-primary:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.2) !important;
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

/* Details List */
.details-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #f1f3f5;
}

.detail-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.detail-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.detail-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.detail-label {
  font-size: 0.75rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
}

.detail-value {
  font-size: 0.95rem;
  color: #212529;
  font-weight: 500;
  word-break: break-word;
}

.detail-link {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
}

.detail-link:hover {
  text-decoration: underline;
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

/* Cost Badge Small */
.cost-badge-small {
  display: inline-block;
  padding: 0.3rem 0.6rem;
  background: linear-gradient(135deg, #667eea 10%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.8rem;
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

/* Sticky positioning */
.sticky-top {
  z-index: 1020;
}

/* Badge styling */
.badge {
  font-weight: 500;
  font-size: 0.75rem;
  padding: 0.35rem 0.65rem;
}

.badge.bg-light {
  background-color: #f8f9fa !important;
  color: #495057 !important;
}

/* Gap utility */
.gap-2 {
  gap: 0.5rem;
}

/* Responsive */
@media (max-width: 992px) {
  .sticky-top {
    position: relative;
    top: 0;
  }
}

@media (max-width: 768px) {
  .table {
    min-width: 600px;
  }
  
  .container-fluid {
    padding: 0 1rem;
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
.detail-icon-modern {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(102, 126, 234, 0.2);
}

/* Detail Item Styling */
.detail-item {
  transition: all 0.2s ease;
  padding: 0.5rem;
  border-radius: 8px;
}

.detail-item:hover {
  background-color: rgba(102, 126, 234, 0.05);
  transform: translateX(5px);
}

/* Detail Label */
.detail-label {
  font-size: 0.7rem;
  letter-spacing: 0.3px;
  color: #6c757d;
  line-height: 1.2;
}

/* Detail Value */
.detail-value {
  font-size: 0.95rem;
  color: #212529;
  word-break: break-word;
}

/* Download Link */
.detail-link {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.5rem;
  background-color: rgba(102, 126, 234, 0.1);
  border-radius: 6px;
  transition: all 0.2s ease;
}

.detail-link:hover {
  background-color: #667eea;
  color: white;
  text-decoration: none;
}

/* Row gutters */
.row.g-4 {
  --bs-gutter-x: 1.5rem;
  --bs-gutter-y: 1.5rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .detail-icon-modern {
    width: 32px;
    height: 32px;
    font-size: 1rem;
  }
  
  .detail-value {
    font-size: 0.9rem;
  }
}
</style>