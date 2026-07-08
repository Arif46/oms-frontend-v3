<template>
  <section class="asset-form-page">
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
                  {{ form.asset.id ? 'Edit Asset' : 'Add New Asset' }}
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Form Card -->
        <div class="row">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <!-- Card Header with Gradient -->
              <div class="card-header bg-gradient-primary text-white p-4 border-0">
                <div class="d-flex align-items-center justify-content-between">
                  <div class="d-flex align-items-center">
                    <div class="avatar avatar-md bg-white bg-opacity-25 rounded-3 me-3">
                      <i class="bx bx-package fs-4 text-dark"></i>
                    </div>
                    <div>
                      <h4 class="mb-0 fw-bold">{{ form.asset.id ? 'Edit Asset' : 'Add New Asset' }}</h4>
                      <p class="text-white-50 small mb-0 mt-1">
                        {{ form.asset.id ? 'Update asset information' : 'Fill in the details to add a new asset' }}
                      </p>
                    </div>
                  </div>
                  <router-link to="/asset/asset-list" class="btn btn-light btn-sm px-4 py-2 rounded-3">
                    <i class="bx bx-arrow-back me-2"></i>Back to List
                  </router-link>
                </div>
              </div>

              <!-- Form Body - Redesigned with proper labels -->
              <div class="card-body p-4">
                <div class="row g-4">
                  <!-- Asset Type -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-tag me-1"></i>Asset Type <span class="text-danger">*</span>
                    </label>
                    <div class="treeselect-wrapper">
                      <treeselect 
                        v-model="form.asset.asset_type_id" 
                        :options="assetType" 
                        placeholder="Select asset type..."
                        class="treeselect-custom"
                        :clearable="true"
                      />
                    </div>
                  </div>

                  <!-- Asset Name -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-package me-1"></i>Asset Name <span class="text-danger">*</span>
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="e.g., Dell XPS 13 9310"
                      v-model="form.asset.asset_name"
                    >
                  </div>

                  <!-- Model -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-cog me-1"></i>Model
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="e.g., 9310"
                      v-model="form.asset.model_name"
                    >
                  </div>

                  <!-- Brand -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-tag me-1"></i>Brand
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="e.g., Dell"
                      v-model="form.asset.brand"
                    >
                  </div>

                  <!-- Serial / IMEI -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-barcode me-1"></i>Serial / IMEI
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="Unique device serial"
                      v-model="form.asset.serial_no"
                    >
                  </div>

                  <!-- Purchase Date -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar me-1"></i>Purchase Date
                    </label>
                    <flat-pickr 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      v-model="form.asset.purchase_date" 
                      :value="setAccountDate"
                      :config="{ 
                        maxDate: 'today', 
                        dateFormat: 'Y-m-d',
                        altFormat: 'F j, Y',
                        altInput: true
                      }" 
                      placeholder="Select date"
                    />
                  </div>

                  <!-- PO No -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-receipt me-1"></i>PO No
                      <i class="bx bx-info-circle text-muted ms-1" v-b-tooltip.hover title="Purchase Order Number"></i>
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="PO-XXXX"
                      v-model="form.asset.po_no"
                    >
                  </div>

                  <!-- Invoice No -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-receipt me-1"></i>Invoice No
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="INV-XXXX"
                      v-model="form.asset.invoice_no"
                    >
                  </div>

                  <!-- Invoice Date -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar me-1"></i>Invoice Date
                    </label>
                    <flat-pickr 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      v-model="form.asset.invoice_date" 
                      :config="{ 
                        maxDate: 'today', 
                        dateFormat: 'Y-m-d',
                        altFormat: 'F j, Y',
                        altInput: true
                      }" 
                      placeholder="Select date"
                    />
                  </div>

                  <!-- Cost -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-dollar me-1"></i>Cost
                    </label>
                    <div class="input-group">
                      <input 
                        type="number" 
                        min="0" 
                        step="0.01" 
                        class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                        placeholder="0.00"
                        v-model.number="form.asset.cost_amount"
                      >
                      <select class="form-select form-select-sm rounded-3 border-0 shadow-sm ms-2" style="max-width: 80px;" v-model="form.asset.currency">
                        <option value="USD">USD</option>
                        <option value="BDT">BDT</option>
                        <option value="AUD">AUD</option>
                        <option value="EUR">EUR</option>
                      </select>
                    </div>
                  </div>

                  <!-- Warranty Months -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-shield me-1"></i>Warranty (months)
                    </label>
                    <input 
                      type="number" 
                      min="0" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="e.g., 24"
                      v-model.number="form.asset.warranty_months"
                    >
                  </div>

                  <!-- Warranty Expiry (Display) -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar-check me-1"></i>Warranty Expiry
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm bg-light" 
                      :value="warrantyExpiryDisplay" 
                      disabled
                      readonly
                    >
                  </div>

                  <!-- Service Warranty Months -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-shield-quarter me-1"></i>Service Warranty (months)
                    </label>
                    <input 
                      type="number" 
                      min="0" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="e.g., 24"
                      v-model.number="form.asset.service_warranty_months"
                    >
                  </div>

                  <!-- Service Warranty Expiry (Display) -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar-check me-1"></i>Service Warranty Expiry
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm bg-light" 
                      :value="serviceWarrantyExpiryDisplay" 
                      disabled
                      readonly
                    >
                  </div>

                  <!-- Assigned For -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-user me-1"></i>Assigned For
                    </label>
                    <div class="treeselect-wrapper">
                      <treeselect 
                        v-model="form.asset.assigned_for" 
                        :options="employeeList" 
                        placeholder="Select asset user..."
                        class="treeselect-custom"
                        :clearable="true"
                      />
                    </div>
                  </div>

                  <!-- Vendor Name -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-building me-1"></i>Vendor Name
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="Vendor name"
                      v-model="form.asset.vendor_name"
                    >
                  </div>

                  <!-- Vendor Contact -->
                  <div class="col-md-4">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-phone me-1"></i>Vendor Contact
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="+1-234-567-8901"
                      v-model="form.asset.vendor_contact"
                    >
                  </div>

                  <!-- Invoice Attachment -->
                  <div class="col-md-6">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-file me-1"></i>Attach Invoice (PDF/JPG)
                    </label>
                    <input 
                      type="file" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      @change="asset_app_attachment" 
                      accept=".pdf,.jpg,.jpeg,.png"
                    >
                  </div>

                  <!-- Warranty Attachment -->
                  <div class="col-md-6">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-id-card me-1"></i>Attach Warranty Card (PDF/JPG)
                    </label>
                    <input 
                      type="file" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      @change="warranty_app_attachment" 
                      accept=".pdf,.jpg,.jpeg,.png"
                    >
                  </div>

                  <!-- Additional Notes -->
                  <div class="col-12">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-note me-1"></i>Additional Notes
                    </label>
                    <textarea 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      rows="3" 
                      placeholder="Enter any additional information about the asset..."
                      v-model="form.asset.notes"
                    ></textarea>
                  </div>

                  <!-- Save to Account Checkbox -->
                  <div class="col-12 mt-3">
                    <div class="form-check">
                      <input 
                        type="checkbox" 
                        class="form-check-input" 
                        id="saveToAccountCheckbox"
                        v-model="form.save_to_account"
                      >
                      <label class="form-check-label fw-semibold" for="saveToAccountCheckbox">
                        <i class="bx bx-book-open me-1 text-primary"></i>
                        Want to save account?
                      </label>
                    </div>
                  </div>

                  <!-- Account Fields - Shown only when checkbox is checked -->
                  <template v-if="form.save_to_account">
                    <div class="col-12">
                      <hr class="my-2">
                      <h6 class="text-primary mb-3">
                        <i class="bx bx-book me-2"></i>Account Information
                      </h6>
                    </div>

                    <!-- Date and Debit Head Row -->
                    <div class="col-md-6">
                      <label class="form-label text-muted small fw-semibold mb-1">
                        <i class="bx bx-calendar me-1"></i>Date <span class="text-danger">*</span>
                      </label>
                      <flat-pickr 
                        class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker" 
                        v-model="form.account.date_date"
                        :config="{ 
                          maxDate: 'today', 
                          dateFormat: 'Y-m-d',
                          altFormat: 'F j, Y',
                          altInput: true
                        }" 
                        placeholder="Select date"
                      />
                    </div>

                    <div class="col-md-6">
                      <label class="form-label text-muted small fw-semibold mb-1">
                        <i class="bx bx-log-out me-1"></i>Debit Head <span class="text-danger">*</span>
                      </label>
                      <div class="treeselect-wrapper">
                        <treeselect 
                          v-model="form.account.expense_head_id" 
                          :options="accountHeadType"
                          placeholder="Select debit head..."
                          class="treeselect-custom"
                          :clearable="true"
                        />
                      </div>
                    </div>

                    <!-- Description and Credit Head Row -->
                    <div class="col-md-6">
                      <label class="form-label text-muted small fw-semibold mb-1">
                        <i class="bx bx-detail me-1"></i>Description <span class="text-danger">*</span>
                      </label>
                      <textarea 
                        class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                        v-model="form.account.description" 
                        placeholder="Enter transaction description..."
                        rows="3"
                      ></textarea>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label text-muted small fw-semibold mb-1">
                        <i class="bx bx-log-in me-1"></i>Credit Head <span class="text-danger">*</span>
                      </label>
                      <div class="treeselect-wrapper">
                        <treeselect 
                          v-model="form.account.payment_from" 
                          :options="accountHeadType1"
                          placeholder="Select credit head..."
                          class="treeselect-custom"
                          :clearable="true"
                        />
                      </div>
                    </div>

                    <!-- Attachment and Amount Row -->
                    <div class="col-md-6">
                      <label class="form-label text-muted small fw-semibold mb-1">
                        <i class="bx bx-file me-1"></i>Account Attachment
                      </label>
                      <div class="file-input-wrapper">
                        <input 
                          type="file" 
                          class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                          accept="image/*, application/pdf, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel, application/msword"  
                          @change="account_attachment"
                        />
                      </div>
                      <small class="text-muted mt-1 d-block">
                        <i class="bx bx-info-circle me-1"></i>
                        Allowed: Images, PDF, Excel, Word
                      </small>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label text-muted small fw-semibold mb-1">
                        <i class="bx bx-dollar me-1"></i>Amount <span class="text-danger">*</span>
                      </label>
                      <div class="input-group">
                        <span class="input-group-text bg-light border-0 rounded-3 me-2">৳</span>
                        <input 
                          type="number" 
                          class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                          v-model="form.account.amount" 
                          placeholder="0.00"
                          step="0.01"
                          min="0"
                        />
                      </div>
                    </div>

                    <!-- Attachment Preview for Account -->
                    <div class="col-12" v-if="form.account.attachment">
                      <div class="attachment-preview bg-light p-3 rounded-3">
                        <div class="d-flex align-items-center">
                          <div class="file-icon me-3">
                            <i :class="getFileIcon(form.account.attachment)"></i>
                          </div>
                          <div class="file-info flex-grow-1">
                            <span class="fw-medium">{{ form.account.attachment.name }}</span>
                            <span class="text-muted small d-block">{{ formatFileSize(form.account.attachment.size) }}</span>
                          </div>
                          <button class="btn btn-sm btn-icon btn-light rounded-circle" @click="removeAccountAttachment" type="button">
                            <i class="bx bx-x"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </template>
                </div>

                <!-- Form Actions -->
                <div class="row mt-4">
                  <div class="col-12 d-flex justify-content-end gap-2">
                    <button 
                      class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3"
                      @click="go_to('/asset/asset-list')"
                    >
                      <i class="bx bx-x me-2"></i>Cancel
                    </button>
                    <button 
                      class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm"
                      @click="save_asset_app()"
                    >
                      <i class="bx bx-save me-2"></i>
                      {{ form.asset.id ? 'Update' : 'Save' }}
                    </button>
                  </div>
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
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
    name: 'AssetForm',
    components: {
        MainLayout,
        Treeselect,
        flatPickr
    },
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
            listData: null,
            employeeItemInfo: '',
            info:{
                asset: null,
                form_data: new FormData()
            },
            form:{
                save_to_account: false,
                asset:{
                    asset_type_id: null,
                    assigned_for: null,
                    asset_name: '',
                    category_id: null,
                    model_name: '',
                    brand: '',
                    serial_no: '',
                    location_id: null,

                    purchase_date: null,
                    vendor_name: null,
                    po_no: '',
                    invoice_no: '',
                    invoice_date: null,
                    cost_amount: null,
                    currency: 'BDT',

                    warranty_months: 0,
                    service_warranty_months: 0,
                    requisition_id: null,

                    invoice_file: null,
                    warranty_file: null,
                    id: null,
                    notes: '',
                    vendor_contact: '',
                },
                account: {
                    id: null,
                    expense_head_id: null,
                    description: null,
                    date_date: null,
                    amount: null,
                    attachment: null,
                    payment_from: null
                }
            },
            flatpickr_init:{
                dateFormat: 'd M Y',
            },
            assetTypeList: [],
            employeeList: [],
            accountHeadList: []

        }
    },
    computed: {
        setAccountDate() {
            if (!this.form.asset.purchase_date) return '—';
            this.form.account.date_date = this.form.asset.purchase_date
        },

        warrantyExpiryDisplay() {
            if (!this.form.asset.purchase_date || !this.form.asset.warranty_months) return '—';

            this.form.account.date_date = this.form.asset.purchase_date

            const d = new Date(this.form.asset.purchase_date);
            d.setMonth(d.getMonth() + Number(this.form.asset.warranty_months || 0));
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        },

        serviceWarrantyExpiryDisplay() {
            if (!this.form.asset.purchase_date || !this.form.asset.service_warranty_months) return '—';
            const d = new Date(this.form.asset.purchase_date);
            d.setMonth(d.getMonth() + Number(this.form.asset.service_warranty_months || 0));
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        },

        assetType: function () {
            if (this.assetTypeList && this.assetTypeList.length) {
                return this.assetTypeList.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        },

        accountHeadType: function () {
            if (this.accountHeadList && this.accountHeadList.length) {
                return this.accountHeadList.map(item => {
                    return {
                        id: item.id,
                        label: item.ac_head_title,
                    }
                })
            } else {
                return []
            }
        },

        accountHeadType1: function () {
            if (this.accountHeadList && this.accountHeadList.length) {
                return this.accountHeadList.map(item => {
                    return {
                        id: item.id,
                        label: item.ac_head_title,
                    }
                })
            } else {
                return []
            }
        },
    },
    methods: {
        go_to(path) {
            this.$router.push(path);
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

        getAccountHeads: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/logged_in_transasction_list'));
                if (res.data.payment_head) {
                    this.accountHeadList = res.data.payment_head;
                }
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },

        set_leave_app_id: function(){
            let ref=this;
            let hashed_id=ref.$route.params.id;

            if(hashed_id){
                this.form.asset.id=ref.hash_id(hashed_id, false)[0];
            }else{
                this.form.asset.id=null;
            }
        },

        asset_app_attachment: function(ev){
            this.info.form_data.append('attachment', ev.target.files[0]);
        },

        warranty_app_attachment: function(ev){
            this.info.form_data.append('warranty_file', ev.target.files[0]);
        },

        account_attachment: function(ev){
            this.form.account.attachment = ev.target.files[0];
        },

        removeAccountAttachment() {
            this.form.account.attachment = null;
            // Reset file input
            const fileInput = document.querySelector('.file-input');
            if (fileInput) fileInput.value = '';
        },

        getFileIcon(file) {
            if (!file) return 'bx bx-file';
            const type = file.type;
            if (type.includes('image')) return 'bx bx-image text-info';
            if (type.includes('pdf')) return 'bx bxs-file-pdf text-danger';
            if (type.includes('spreadsheet') || type.includes('excel')) return 'bx bxs-spreadsheet text-success';
            if (type.includes('msword')) return 'bx bxs-file-doc text-primary';
            return 'bx bx-file text-secondary';
        },

        formatFileSize(bytes) {
            if (!bytes) return '';
            const units = ['B', 'KB', 'MB', 'GB'];
            let size = bytes;
            let unitIndex = 0;
            while (size >= 1024 && unitIndex < units.length - 1) {
                size /= 1024;
                unitIndex++;
            }
            return `${size.toFixed(1)} ${units[unitIndex]}`;
        },

        save_asset_app: function(){
            let ref=this;
            let jq=ref.jq();
            let form_data=ref.info.form_data;
            let url=ref.apiUrl('api/v1/client/ajax/save_update_asset_application');

            const assetData = {...ref.form.asset};
            
            for(var property in assetData) {
                if(assetData[property] !== null && assetData[property] !== undefined && assetData[property] !== ''){
                    form_data.append(property, assetData[property]);
                }
            }

            // Add account data if checkbox is checked
            if (ref.form.save_to_account) {
                form_data.append('save_to_account', true);
                form_data.append('account_date', ref.form.account.date_date);
                form_data.append('expense_head_id', ref.form.account.expense_head_id);
                form_data.append('account_description', ref.form.account.description);
                form_data.append('payment_from', ref.form.account.payment_from);
                form_data.append('account_amount', ref.form.account.amount);
                
                if (ref.form.account.attachment) {
                    form_data.append('account_attachment', ref.form.account.attachment);
                }
            }

            ref.wait_me('.asset-app-form');

            jq.ajax({
                type: "POST",
                enctype: 'multipart/form-data',
                url: url,
                data: form_data,
                processData: false,
                contentType: false,
                cache: false,
                timeout: 800000,
                success: function(res){
                    ref.alert(res.msg);
                    ref.wait_me('.asset-app-form', 'hide');
                    ref.$router.push('/asset/asset-list');

                },
                error: function(errors){
                    ref.alert(ref.err_msg(errors), 'error');
                    ref.wait_me('.asset-app-form', 'hide');
                }
            });

        },

        reset_forms: function () {
            var ref   = this;
            var asset = ref.form.asset;

            ref.info.form_data = new FormData();

            if (ref.info && ref.info.asset) {
                var src = ref.info.asset;

                asset.id             = src.id || null;
                asset.asset_type_id  = src.asset_type_id || 0;
                asset.assigned_for   = src.assigned_for || 0;
                asset.asset_name     = src.asset_name || '';
                asset.category_id    = src.category_id || null;
                asset.model_name     = src.model_name || '';
                asset.brand          = src.brand || '';
                asset.serial_no      = src.serial_no || '';
                asset.location_id    = src.location_id || null;

                asset.purchase_date  = src.purchase_date ? ref.fDate(src.purchase_date) : null;
                asset.invoice_date   = src.invoice_date  ? ref.fDate(src.invoice_date)  : null;

                asset.vendor_name    = src.vendor_name || null;
                asset.po_no          = src.po_no || '';
                asset.invoice_no     = src.invoice_no || '';
                asset.cost_amount    = src.cost_amount != null ? src.cost_amount : null;
                asset.currency       = src.currency || 'BDT';
                asset.warranty_months= src.warranty_months || 0;
                asset.service_warranty_months= src.service_warranty_months || 0;
                asset.notes          = src.notes || '';
                asset.vendor_contact = src.vendor_contact || '';
                asset.requisition_id = src.requisition_id || null;

                asset.invoice_file   = null;
                asset.warranty_file  = null;

            } else {
                asset.id             = null;
                asset.asset_type_id  = 0;
                asset.assigned_for   = 0;
                asset.asset_name     = '';
                asset.category_id    = null;
                asset.model_name     = '';
                asset.brand          = '';
                asset.serial_no      = '';
                asset.location_id    = null;

                asset.purchase_date  = null;
                asset.vendor_name    = null;
                asset.po_no          = '';
                asset.invoice_no     = '';
                asset.invoice_date   = null;
                asset.cost_amount    = null;
                asset.currency       = 'BDT';

                asset.warranty_months= 0;
                asset.service_warranty_months= 0;
                asset.notes          = '';
                asset.vendor_contact = '';
                asset.requisition_id = null;

                asset.invoice_file   = null;
                asset.warranty_file  = null;
            }

            // Reset account data
            ref.form.account = {
                id: null,
                expense_head_id: null,
                description: null,
                date_date: ref.form.asset.purchase_date || null,
                amount: ref.form.asset.cost_amount || null,
                attachment: null,
                payment_from: null
            };

            if (ref.configs && ref.configs.fp_start_date) ref.configs.fp_start_date.maxDate = 'today';
            if (ref.configs && ref.configs.fp_end_date)   ref.configs.fp_end_date.maxDate   = 'today';
        },

        init_data: async function() {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me('.asset-app-form');
            let url=ref.apiUrl('api/v1/client/ajax/asset_app_add_edit_init_data');

            try {
                let res = await jq.get(url, {
                    leave_app_id: ref.form.asset.id
                });

                if (res.data.asset_app && res.data.asset_app.account_details) {
                  this.form.save_to_account = true
                  this.form.account.amount = res.data.asset_app.account_details.amount
                  this.form.account.description = res.data.asset_app.account_details.description
                  this.form.account.expense_head_id = res.data.asset_app.account_details.debit_head_id
                  this.form.account.payment_from = res.data.asset_app.account_details.credit_head_id
                  this.form.account.date_date = res.data.asset_app.account_details.date

                  if (res.data.asset_app.account_details.aws_media) {
                    this.form.account.attachment = res.data.asset_app.account_details.aws_media
                    this.form.account.attachment.name = res.data.asset_app.account_details.aws_media.original_name
                    this.form.account.attachment.size = res.data.asset_app.account_details.aws_media.size
                  }

                }

                this.form.asset=res.data.asset_app
                this.form.asset.id=res.data.asset_id
                this.assetTypeList = res.data.assetTypeList

                // Set account date and amount from asset data
                if (this.form.asset.purchase_date) {
                    this.form.account.date_date = this.form.asset.purchase_date;
                }
                if (this.form.asset.cost_amount) {
                    this.form.account.amount = this.form.asset.cost_amount;
                }


            }catch(error) {
                this.alert(ref.err_msg(error), 'error')
            }finally{
                ref.wait_me('.asset-app-form', 'hide')
            }
        },

        getAssetType: async function() {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me('.asset-app-form');
            let url=ref.apiUrl('api/v1/client/ajax/asset_type_data');

            try { 
                let res = await jq.get(url);
                this.assetTypeList = res.data.assetTypeList
            }catch(error) {
                this.alert(ref.err_msg(error), 'error')
            }finally{
                ref.wait_me('.asset-app-form', 'hide')
            }
        }
    },
    created() {
        this.setup_urls();
        this.set_leave_app_id();
    },
    mounted() {
        if (this.form.asset.id) {
            this.init_data();
        } else {
            this.getAssetType();
        }
        this.getEmployees();
        this.getAccountHeads();
        this.reset_forms();
    }
}
</script>

<style scoped>
/* Add these styles for the account section */
.file-input-wrapper {
  position: relative;
}

.attachment-preview {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  transition: all 0.2s ease;
}

.attachment-preview:hover {
  background-color: #f1f3f5;
}

.file-icon i {
  font-size: 2rem;
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

hr {
  opacity: 0.5;
}

/* Form Check Styling */
.form-check {
  padding-left: 1.8rem;
}

.form-check-input {
  width: 1.2rem;
  height: 1.2rem;
  margin-left: -1.8rem;
  cursor: pointer;
  border: 2px solid #dee2e6;
  transition: all 0.2s ease;
}

.form-check-input:checked {
  background-color: #667eea;
  border-color: #667eea;
}

.form-check-label {
  cursor: pointer;
  font-size: 0.95rem;
  color: #212529;
}

/* Rest of your existing styles remain the same */
.asset-form-page {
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

/* Form Label Styling - Matching Salary Sheet */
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

/* Disabled input styling */
.form-control-sm:disabled,
.form-control-sm[readonly] {
  background-color: #e9ecef !important;
  color: #6c757d !important;
  cursor: not-allowed;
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

/* Flatpickr styling */
.flatpickr-input {
  background-color: #f8f9fa !important;
  border: none !important;
  height: 40px !important;
  font-size: 0.875rem !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
  border-radius: 8px !important;
}

.flatpickr-input:hover {
  background-color: #f1f3f5 !important;
}

.flatpickr-input:focus {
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

/* Input group for cost */
.input-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.input-group .form-control-sm {
  flex: 1;
  border-radius: 8px !important;
}

.input-group select {
  width: auto;
  min-width: 80px;
  background-color: #f8f9fa;
  border: none;
  height: 40px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #212529;
  cursor: pointer;
}

/* File input styling */
.form-control-sm[type="file"] {
  padding: 0.375rem 0.75rem;
  line-height: 1.5;
  height: 40px !important;
}

.form-control-sm[type="file"]::file-selector-button {
  padding: 0.375rem 0.75rem;
  margin: -0.375rem -0.75rem;
  margin-inline-end: 0.75rem;
  color: #495057;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 6px;
  transition: all 0.2s;
  color: white;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
}

.form-control-sm[type="file"]::file-selector-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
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
  min-width: 100px;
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

/* Card */
.card {
  border-radius: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
  background: #ffffff;
}

.card:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}

/* Gap utility */
.gap-2 {
  gap: 0.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }
  
  .btn-sm {
    padding: 0.5rem 1rem;
    min-width: 80px;
  }
  
  .input-group {
    flex-direction: column;
    align-items: stretch;
  }
  
  .input-group select {
    max-width: 100% !important;
    margin-left: 0 !important;
    margin-top: 0.5rem;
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