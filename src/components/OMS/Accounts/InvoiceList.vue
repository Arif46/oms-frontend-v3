<template>
  <section class="invoice-list-page">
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
                  <span class="text-secondary">Accounts</span>
                </li>
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  Invoice List
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Statistics Cards - Redesigned -->
        <div class="row g-3 mb-4">
          <div class="col-md-3">
            <div class="stat-card stat-card-primary">
              <div class="stat-icon">
                <i class="bx bx-calendar-check"></i>
              </div>
              <div class="stat-content">
                <span class="stat-label">This Month</span>
                <span class="stat-value">{{ formatCurrency(total_this_month) }}</span>
                <span class="stat-period">Total this month</span>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-card-info">
              <div class="stat-icon">
                <i class="bx bx-calendar"></i>
              </div>
              <div class="stat-content">
                <span class="stat-label">Last Month</span>
                <span class="stat-value">{{ formatCurrency(total_last_month) }}</span>
                <span class="stat-period">Total last month</span>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-card-success">
              <div class="stat-icon">
                <i class="bx bx-check-circle"></i>
              </div>
              <div class="stat-content">
                <span class="stat-label">Collected</span>
                <span class="stat-value">{{ formatCurrency(collected_this_month) }}</span>
                <span class="stat-period">This month</span>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-card-warning">
              <div class="stat-icon">
                <i class="bx bx-error-circle"></i>
              </div>
              <div class="stat-content">
                <span class="stat-label">Due</span>
                <span class="stat-value">{{ formatCurrency(total_overall_due) }}</span>
                <span class="stat-period">Overall due</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <!-- Card Header -->
          <div class="card-header bg-gradient-primary text-white p-4 border-0">
            <div class="row align-items-center">
              <div class="col-md-6">
                <h4 class="mb-0 fw-bold">
                  <i class="bx bx-receipt me-2"></i>Invoice Management
                </h4>
                <p class="text-white-50 mb-0 mt-1 small">
                  Manage and track all your invoices
                </p>
              </div>
              <div class="col-md-6">
                <div class="d-flex justify-content-end gap-2">
                  <button 
                    class="btn btn-light btn-sm px-3 py-2 rounded-3"
                    @click="toggleFilter"
                  >
                    <i class="bx bx-filter-alt me-1"></i>
                    {{ showFilter ? 'Hide Filters' : 'Show Filters' }}
                  </button>
                  <router-link 
                    to="/accounts/invoice/add" 
                    class="btn btn-light btn-sm px-3 py-2 rounded-3"
                  >
                    <i class="bx bx-plus-circle me-1"></i>
                    Create Invoice
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <!-- Filters Section -->
          <div v-if="showFilter" class="filter-section p-4 border-bottom">
            <div class="row g-3">
              <div class="col-lg-3 col-md-4 col-sm-6">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-barcode me-1"></i>Invoice Code
                </label>
                <input
                  type="text"
                  class="form-control form-control-sm rounded-3 border-0 shadow-sm"
                  v-model="search.invoice_code"
                  @input="debouncedFilter()"
                  placeholder="e.g. INV-2025-0012"
                />
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-building me-1"></i>Client Name
                </label>
                <div class="treeselect-wrapper">
                  <treeselect 
                    v-model="search.client_name" 
                    :options="lead_list" 
                    placeholder="Select client..."
                    class="treeselect-custom"
                    :clearable="true"
                  />
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-calendar me-1"></i>Date Range
                </label>
                <flat-pickr
                  class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker"
                  v-model="search.invoice_date"
                  :config="flatPickrConfigs.invoice_date"
                  placeholder="Select date range"
                />
              </div>
              <div class="col-lg-3 col-md-4 col-sm-6">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-check-circle me-1"></i>Status
                </label>
                <select 
                  class="form-select form-select-sm rounded-3 border-0 shadow-sm" 
                  v-model="search.status" 
                  @change="applyFilter()"
                >
                  <option value="">All Status</option>
                  <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </select>
              </div>
              <div class="col-12 d-flex justify-content-end gap-2">
                <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm" @click="applyFilter()">
                  <i class="bx bx-search me-2"></i>Search
                </button>
                <button class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" @click="resetFilter()">
                  <i class="bx bx-reset me-2"></i>Reset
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
                    <th class="ps-4" width="50">SL.</th>
                    <th>Invoice Code</th>
                    <th>Client</th>
                    <th>Invoice Date</th>
                    <th>Due Date</th>
                    <th class="text-end pe-4">Amount</th>
                    <th class="text-center">Status</th>
                    <th class="text-center" width="120">Actions</th>
                  </tr>
                </thead>
                <tbody class="border-top-0">
                  <!-- Loading State -->
                  <tr v-if="listData === null">
                    <td colspan="8" class="text-center py-5">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-2">Loading invoices...</p>
                    </td>
                  </tr>
                  
                  <!-- Empty State -->
                  <tr v-else-if="listData && listData.length === 0">
                    <td colspan="8" class="text-center py-5">
                      <div class="empty-state">
                        <i class="bx bx-receipt fs-1 text-muted mb-3"></i>
                        <h5 class="text-muted mb-2">No Invoices Found</h5>
                        <p class="text-muted small mb-3">Create your first invoice using the button above.</p>
                        <router-link to="/accounts/invoice/add" class="btn btn-primary btn-sm">
                          <i class="bx bx-plus-circle me-2"></i>Create Invoice
                        </router-link>
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Data Rows -->
                  <tr v-else v-for="(item, index) in listData" :key="item.id || index" class="invoice-row">
                    <td class="ps-4 fw-medium text-muted">{{ index + 1 + indexOffset }}</td>
                    <td>
                      <span class="invoice-code">{{ cn(item, 'invoice_code', '') }}</span>
                    </td>
                    <td>
                      <div class="client-info">
                        <span class="client-name" v-if="item.client_lead" v-html="item.client_lead.company_name"></span>
                      </div>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <i class="bx bx-calendar text-muted me-1"></i>
                        <span>{{ dDate(item.invoice_date) }}</span>
                      </div>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <i class="bx bx-calendar-check text-muted me-1"></i>
                        <span>{{ dDate(item.due_date) }}</span>
                      </div>
                    </td>
                    <td class="text-end pe-4">
                      <span class="amount-badge">
                        <span class="currency">{{ item.country ? item.country.currency_code : 'BDT' }}</span>
                        {{ formatCurrency(item.total_payable_amount) }}
                      </span>
                    </td>
                    <td class="text-center">
                      <span 
                        v-if="item.payment_status" 
                        class="status-badge" 
                        :class="'status-' + item.payment_status.name.toLowerCase().replace(' ', '-')"
                      >
                        <span class="status-dot" :class="'dot-' + item.payment_status.name.toLowerCase().replace(' ', '-')"></span>
                        {{ item.payment_status.name }}
                      </span>
                    </td>
                    <td class="text-center">
                      <div class="btn-group" role="group">
                        <router-link 
                          :to="`/accounts/invoice/details/${hash_id(item.id)}/1`" 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          title="View Details"
                        >
                          <i class="bx bx-show text-info"></i>
                        </router-link>
                        <router-link 
                          :to="`/accounts/invoice/add/${hash_id(item.id)}`" 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          title="Edit Invoice"
                        >
                          <i class="bx bx-pencil text-primary"></i>
                        </router-link>
                        <router-link 
                          :to="`/accounts/invoice/add/${hash_id(item.id)}/true`" 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          title="Duplicate Invoice"
                        >
                          <i class="bx bx-copy text-secondary"></i>
                        </router-link>
                        <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle"
                          @click="deleteData(item)"
                          title="Delete Invoice"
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
          <div class="card-footer bg-white border-0 py-3" v-if="invoiceData && invoiceData.total > 0">
            <div class="row align-items-center">
              <div class="col-md-6 col-12">
                <p class="small text-muted mb-0">
                  {{ pagination_str(invoiceData) }}
                </p>
              </div>
              <div class="col-md-6 col-12">
                <div class="d-flex justify-content-end">
                  <b-pagination
                    v-if="invoiceData"
                    size="sm"
                    v-model="invoiceData.current_page"
                    pills
                    :per-page="invoiceData.per_page"
                    :total-rows="invoiceData.total"
                    @input="page => get_invoice_list(page)"
                    class="custom-pagination mb-0"
                  />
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
import Swal from 'sweetalert2';
import CreateInvoice from './CreateInvoice.vue';
import Treeselect from "@riophae/vue-treeselect";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
  name: 'InvoiceList',
  metaInfo: { titleTemplate: '%s | Invoice List' },
  components: { MainLayout, CreateInvoice, Treeselect, flatPickr },

  data() {
    return {
      listData: [],
      lead_list: [],
      invoiceData: [],
      showFilter: true,
      total_this_month: 0,
      total_last_month: 0,
      collected_this_month: 0,
      total_overall_due: 0,
      flatPickrConfigs: {
        invoice_date: {
          mode: "range",
          dateFormat: "Y-m-d",
          altFormat: "F j, Y",
          altInput: true,
        },
      },
      search: {
        invoice_code: '',
        client_name: null,
        invoice_date: '',
        status: '',
      },
      statusOptions: [
        { label: 'Due', value: '72' },
        { label: 'Paid', value: '73' },
        { label: 'Partial Paid', value: '74' }
      ],
      _debounceTimer: null,
    };
  },

  computed: {
    indexOffset() {
      if (!this.invoiceData || !this.invoiceData.current_page || !this.invoiceData.per_page) return 0;
      return (this.invoiceData.current_page - 1) * this.invoiceData.per_page;
    },
  },

  methods: {
    // formatCurrency(value) {
    //   if (!value && value !== 0) return '0.00';
    //   return parseFloat(value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    // },

    formatCurrency(value) {
      if (!value && value !== 0) return '0.00';

      return parseFloat(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    
    toggleFilter() {
      this.showFilter = !this.showFilter;
    },
    
    debouncedFilter() {
      clearTimeout(this._debounceTimer);
      this._debounceTimer = setTimeout(() => this.applyFilter(), 400);
    },

    applyFilter() {
      this.get_invoice_list(1);
    },

    resetFilter() {
      this.search = {
        invoice_code: '',
        client_name: null,
        invoice_date: '',
        status: '',
      };
      this.get_invoice_list(1);
    },
    
    async get_invoice_list(page = 1) {
      const ref = this;
      const url = ref.apiUrl('api/v1/client/ajax/get_invoice_list');

      const q = {
        page: page || 1,
        invoice_code: this.search.invoice_code || undefined,
        client_name: this.search.client_name || undefined,
        invoice_date: this.search.invoice_date || undefined,
        status: this.search.status || undefined,
      };

      const jq = ref.jq();
      try {
        ref.wait_me('.wait_me_list_data');
        const res = await jq.get(url, q);
        this.listData = (res && res.data && res.data.list && res.data.list.data) || [];
        this.invoiceData = (res && res.data && res.data.list) || null;
        this.total_this_month = res.data.total.total_this_month || 0;
        this.total_last_month = res.data.total.total_last_month || 0;
        this.collected_this_month = res.data.total.collected_this_month || 0;
        this.total_overall_due = res.data.total.due_overall || 0;
      } catch (error) {
        console.error('Fetch error:', error);
      } finally {
        ref.wait_me('.wait_me_list_data', 'hide');
      }
    },
    
    get_lead_list: async function() {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/get_lead_list');
      let jq = ref.jq();
      try {
        let res = await jq.get(url);
        this.lead_list = res.data.data;
      } catch (error) {}
    },
    
    deleteData: async function(item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger',
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: 'Delete Invoice?',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete',
          cancelButtonText: 'Cancel',
          reverseButtons: true,
          customClass: {
            confirmButton: 'btn btn-success ml-3',
            cancelButton: 'btn btn-danger',
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.deleteInvoice(item);
          }
        });
    },

    deleteInvoice: async function(item) {
      const ref = this;
      const jq = ref.jq();

      try {
        ref.wait_me('.wait_me_list_data');
        const res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_invoice'), { id: item.id });
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.get_invoice_list(this.invoiceData && this.invoiceData.current_page ? this.invoiceData.current_page : 1);
      } catch (err) {
        ref.alert(ref.err_msg(err), 'error');
      } finally {
        ref.wait_me('.wait_me_list_data', 'hide');
      }
    },
    
    pagination_str(data) {
      if (!data) return '';
      const from = ((data.current_page - 1) * data.per_page) + 1;
      const to = Math.min(data.current_page * data.per_page, data.total);
      return `Showing ${from} to ${to} of ${data.total} invoices`;
    },
  },

  created() {
    this.setup_urls();
  },

  mounted() {
    this.get_invoice_list();
    this.get_lead_list();
  },
};
</script>

<style scoped>
.invoice-list-page {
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

/* Statistics Cards */
.stat-card {
  background: white;
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid #edf2f7;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.02);
  height: 100%;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.04);
  border-color: #cbd5e0;
}

.stat-card-primary {
  background: linear-gradient(135deg, #eef2ff 0%, #ffffff 100%);
}
.stat-card-info {
  background: linear-gradient(135deg, #e0f2fe 0%, #ffffff 100%);
}
.stat-card-success {
  background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
}
.stat-card-warning {
  background: linear-gradient(135deg, #fef9e7 0%, #ffffff 100%);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.stat-card-primary .stat-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(102, 126, 234, 0.15);
}
.stat-card-info .stat-icon {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(59, 130, 246, 0.15);
}
.stat-card-success .stat-icon {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(16, 185, 129, 0.15);
}
.stat-card-warning .stat-icon {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(245, 158, 11, 0.15);
}

.stat-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.8rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0.25rem 0;
}

.stat-card-primary .stat-value {
  color: #4f46e5;
}
.stat-card-info .stat-value {
  color: #2563eb;
}
.stat-card-success .stat-value {
  color: #059669;
}
.stat-card-warning .stat-value {
  color: #d97706;
}

.stat-period {
  font-size: 0.7rem;
  color: #94a3b8;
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
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3) !important;
}

.btn-light {
  background: white;
  border: 1px solid #e9ecef;
  color: #495057;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}

.btn-light:hover {
  background: #f8f9fa;
  border-color: #667eea;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
}

.btn-outline-secondary {
  border: 1px solid #dee2e6;
  color: #6c757d;
  background: transparent;
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  border-color: #c1c9d0;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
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
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
}

/* Table Styles */
.table {
  margin-bottom: 0;
}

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

.invoice-row {
  transition: background-color 0.2s;
}

.invoice-row:hover {
  background-color: rgba(102, 126, 234, 0.05) !important;
}

/* Invoice Code */
.invoice-code {
  font-family: 'Courier New', monospace;
  font-weight: 600;
  color: #4f46e5;
  background: #eef2ff;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-size: 0.85rem;
}

/* Client Info */
.client-info {
  max-width: 200px;
}

.client-name {
  font-weight: 500;
  color: #212529;
}

/* Amount Badge */
.amount-badge {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.85rem;
  color: #212529;
  border: 1px solid #dee2e6;
}

.amount-badge .currency {
  font-size: 0.7rem;
  font-weight: 500;
  color: #6c757d;
  margin-right: 0.25rem;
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

.status-due {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #991b1b;
}
.dot-due {
  background-color: #ef4444;
}

.status-paid {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
}
.dot-paid {
  background-color: #10b981;
}

.status-partial-paid {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  color: #92400e;
}
.dot-partial-paid {
  background-color: #f59e0b;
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

/* Card */
.card {
  border-radius: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
  background: #ffffff;
  border: 1px solid #edf2f7 !important;
}

.card:hover {
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.04) !important;
}

/* Button Group */
.btn-group {
  gap: 0.25rem;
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

/* Gap Utility */
.gap-2 {
  gap: 0.5rem;
}

/* Filter Section */
.filter-section {
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }
  
  .card-header .row > div:last-child {
    margin-top: 1rem;
  }
  
  .card-header .d-flex {
    flex-wrap: wrap;
  }
  
  .stat-card {
    padding: 1rem;
  }
  
  .stat-icon {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }
  
  .stat-value {
    font-size: 1.2rem;
  }
  
  .table {
    min-width: 1000px;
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

.card, .stat-card {
  animation: fadeIn 0.3s ease-out;
}
</style>