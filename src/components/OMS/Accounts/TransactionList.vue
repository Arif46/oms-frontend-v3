<template>
  <section class="transaction-list-page">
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
                  Transaction List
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
                    <i class="bx bx-transfer fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Transactions</span>
                    <h4 class="mb-0 fw-bold">{{ tsn_pagination ? tsn_pagination.total : 0 }}</h4>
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
                    <span class="text-muted small">Total Amount</span>
                    <h4 class="mb-0 fw-bold text-success">{{ formatCurrency(totalAmount) }}</h4>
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
                    <i class="bx bx-category fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Expense Heads</span>
                    <h4 class="mb-0 fw-bold text-info">{{ account_head.length }}</h4>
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
                    <i class="bx bx-credit-card fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Payment Heads</span>
                    <h4 class="mb-0 fw-bold text-warning">{{ payment_head.length }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Filter and Actions Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
          <div class="card-header bg-white py-3 border-0">
            <div class="d-flex align-items-center justify-content-between">
              <div class="d-flex align-items-center">
                <i class="bx bx-filter-alt text-primary me-2"></i>
                <span class="fw-semibold">Filter Transactions</span>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-outline-primary btn-sm px-3 py-2 rounded-3" @click="downloadExcelReport()" title="Download Excel Report">
                  <i class="bx bx-download me-1"></i>Export
                </button>
                <button class="btn btn-primary btn-sm px-3 py-2 rounded-3" @click="addBankModal()">
                  <i class="bx bx-plus-circle me-1"></i>Add Expense
                </button>
                <button class="btn btn-primary btn-sm px-3 py-2 rounded-3" @click="addTransactionModal()">
                  <i class="bx bx-plus-circle me-1"></i>Add Transaction
                </button>
              </div>
            </div>
          </div>
          <div class="card-body p-4">
            <div class="row g-3 align-items-end">
              <div class="col-md-4">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-category me-1"></i>Expense Head
                </label>
                <div class="treeselect-wrapper">
                  <treeselect
                    v-model="transaction.expense_head_id"
                    :options="accountHeadType"
                    placeholder="Select expense head..."
                    class="treeselect-custom"
                    :clearable="true"
                    :append-to-body="true"
                  />
                </div>
              </div>
              <div class="col-md-4">
                <label class="form-label text-muted small fw-semibold mb-1">
                  <i class="bx bx-calendar me-1"></i>Date Range
                </label>
                <flat-pickr
                  class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker"
                  v-model="transaction.date_date"
                  :config="flatPickrConfigs.attendance_date"
                  placeholder="Select date range"
                />
              </div>
              <div class="col-md-4">
                <div class="d-flex gap-2">
                  <button class="btn btn-primary flex-grow-1 px-4 py-2 rounded-3 shadow-sm" @click="filterData()">
                    <i class="bx bx-search me-2"></i>Apply Filters
                  </button>
                  <button class="btn btn-outline-secondary px-3 py-2 rounded-3" @click="resetFilters()">
                    <i class="bx bx-reset"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Transactions Table Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div class="card-header bg-white py-3 border-0">
            <div class="d-flex align-items-center">
              <i class="bx bx-list-ul text-primary me-2 fs-5"></i>
              <h5 class="mb-0 fw-semibold">Transaction List</h5>
              <span class="badge bg-primary bg-opacity-10 text-white ms-2 rounded-pill px-3 py-1">
                {{ tsn_pagination ? tsn_pagination.total : 0 }}
              </span>
            </div>
          </div>

          <div class="card-body p-0">
            <div class="table-responsive wait_me_tsn_list">
              <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                  <tr>
                    <th class="ps-4" width="50">SL.</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Expense Head</th>
                    <th>Pay From</th>
                    <th class="text-end pe-4">Amount</th>
                    <th class="text-center">Doc</th>
                    <th class="text-center" width="100">Actions</th>
                  </tr>
                </thead>
                <tbody class="border-top-0">
                  <!-- Loading State -->
                  <tr v-if="tsn_list === null">
                    <td colspan="8" class="text-center py-5">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-2">Loading transactions...</p>
                    </td>
                  </tr>
                  
                  <!-- Empty State -->
                  <tr v-else-if="tsn_list && tsn_list.length === 0">
                    <td colspan="8" class="text-center py-5">
                      <div class="empty-state">
                        <i class="bx bx-transfer fs-1 text-muted mb-3"></i>
                        <h5 class="text-muted mb-2">No Transactions Found</h5>
                        <p class="text-muted small mb-3">Add your first transaction using the buttons above.</p>
                        <div class="d-flex gap-2 justify-content-center">
                          <button class="btn btn-primary btn-sm" @click="addBankModal()">
                            <i class="bx bx-plus-circle me-2"></i>Add Expense
                          </button>
                          <button class="btn btn-primary btn-sm" @click="addTransactionModal()">
                            <i class="bx bx-plus-circle me-2"></i>Add Transaction
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Data Rows -->
                  <tr v-else v-for="(item, index) in tsn_list" :key="index" class="transaction-row">
                    <td class="ps-4 fw-medium text-muted">{{ page_sl(tsn_pagination, index) }}</td>
                    <td>
                      <div class="d-flex align-items-center">
                        <i class="bx bx-calendar text-muted me-2"></i>
                        <span class="fw-medium">{{ item.date ? dDate(item.date) : '—' }}</span>
                      </div>
                    </td>
                    <td>
                      <div class="description-cell">
                        <span v-html="item.description"></span>
                        <router-link 
                          :to="`/accounts/invoice/details/${hash_id(item.invoice_id)}/1`" 
                          v-if="item.invoice_id" 
                          class="invoice-link ms-2"
                        >
                          <i class="bx bx-link-external"></i>
                          {{ item.invoice ? item.invoice.invoice_code : '' }}
                        </router-link>
                      </div>
                    </td>
                    <td>
                      <span class="badge bg-light text-dark px-3 py-2 rounded-pill" v-if="item.account_head">
                        <i class="bx bx-category me-1"></i>
                        {{ item.account_head.ac_head_title }}
                      </span>
                      <span v-else class="text-muted">—</span>
                    </td>
                    <td>
                      <span class="badge bg-light text-dark px-3 py-2 rounded-pill" v-if="item.receipt_head">
                        <i class="bx bx-credit-card me-1"></i>
                        {{ item.receipt_head.ac_head_title }}
                      </span>
                      <span v-else class="text-muted">—</span>
                    </td>
                    <td class="text-end pe-4">
                      <span class="amount-badge">
                        {{ formatCurrency(item.amount) }}
                      </span>
                    </td>
                    <td class="text-center">
                      <a 
                        :href="item.image_url" 
                        v-if="item.image_url" 
                        target="_blank"
                        class="doc-link"
                        title="View Document"
                      >
                        <i class="bx bx-file fs-5"></i>
                      </a>
                      <span v-else class="text-muted">—</span>
                    </td>
                    <td class="text-center">
                      <div class="btn-group" role="group">
                        <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          @click="viewTransactionDetails(item)"
                          title="View Details"
                        >
                          <i class="bx bx-show text-info"></i>
                        </button>
                        <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                          @click="editData(item)"
                          title="Edit Transaction"
                        >
                          <i class="bx bx-pencil text-primary"></i>
                        </button>
                        <button 
                          class="btn btn-sm btn-icon btn-light rounded-circle"
                          @click="deleteData(item)"
                          title="Delete Transaction"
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
          <div class="card-footer bg-white border-0 py-3" v-if="tsn_pagination && tsn_pagination.total > 0">
            <div class="row align-items-center">
              <div class="col-md-6 col-12">
                <p class="small text-muted mb-0">
                  {{ pagination_str(tsn_pagination) }}
                </p>
              </div>
              <div class="col-md-6 col-12">
                <div class="d-flex justify-content-end">
                  <b-pagination 
                    v-if="tsn_pagination" 
                    size="sm" 
                    v-model="tsn_pagination.current_page"
                    :per-page="tsn_pagination.per_page" 
                    :total-rows="tsn_pagination.total" 
                    @input="getBankListData"
                    class="custom-pagination mb-0"
                    pills
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Expense Modal -->
      <b-modal ref="ref_add_bank" size="lg" hide-footer centered class="transaction-modal">
        <template #modal-title>
          <div class="d-flex align-items-center">
            <div class="avatar avatar-sm bg-gradient-primary text-white rounded-3 me-2">
              <i class="bx bx-plus-circle"></i>
            </div>
            <h5 class="mb-0 fw-semibold">Add Expense</h5>
          </div>
        </template>
        <create-expense
          :accountHead="account_head"
          :paymentHead="payment_head"
          :bankItem="bank_item"
          @getBankInfos="getBankInfo()"
        />
      </b-modal>

      <!-- Add Transaction Modal -->
      <b-modal ref="ref_add_transaction" size="lg" hide-footer centered class="transaction-modal">
        <template #modal-title>
          <div class="d-flex align-items-center">
            <div class="avatar avatar-sm bg-gradient-success text-white rounded-3 me-2">
              <i class="bx bx-transfer"></i>
            </div>
            <h5 class="mb-0 fw-semibold">Add Transaction</h5>
          </div>
        </template>
        <create-transaction
          :accountHead="account_head_all"
          :paymentHead="payment_head"
          :bankItem="bank_item"
          @getBankInfos="getBankInfo()"
        />
      </b-modal>

      <!-- Transaction Details Modal -->
      <b-modal ref="viewTransactionModal" size="lg" hide-footer centered class="transaction-details-modal">
        <template #modal-title>
          <div class="d-flex align-items-center">
            <div class="avatar avatar-sm bg-gradient-info text-white rounded-3 me-2">
              <i class="bx bx-info-circle"></i>
            </div>
            <h5 class="mb-0 fw-semibold">Transaction Details</h5>
          </div>
        </template>
        
        <div class="transaction-details-container p-2" v-if="selectedTransaction">
          <!-- Transaction Header -->
          <div class="transaction-header text-center mb-4">
            <div class="transaction-icon-large mx-auto mb-3">
              <i class="bx bx-transfer"></i>
            </div>
            <h4 class="fw-bold mb-1">Transaction #{{ selectedTransaction.id }}</h4>
            <span class="badge bg-light text-dark px-3 py-2 rounded-pill mt-2">
              {{ selectedTransaction.date ? dDate(selectedTransaction.date) : '—' }}
            </span>
          </div>

          <!-- Transaction Details Grid -->
          <div class="row g-4">
            <!-- Description -->
            <div class="col-12">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-detail"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Description</span>
                  <span class="detail-value" v-html="selectedTransaction.description || '—'"></span>
                </div>
              </div>
            </div>

            <!-- Expense Head -->
            <div class="col-md-6" v-if="selectedTransaction.account_head">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-category"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Expense Head</span>
                  <span class="detail-value">{{ selectedTransaction.account_head.ac_head_title }}</span>
                </div>
              </div>
            </div>

            <!-- Pay From -->
            <div class="col-md-6" v-if="selectedTransaction.receipt_head">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-credit-card"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Pay From</span>
                  <span class="detail-value">{{ selectedTransaction.receipt_head.ac_head_title }}</span>
                </div>
              </div>
            </div>

            <!-- Amount -->
            <div class="col-md-6">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-dollar"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Amount</span>
                  <span class="detail-value amount-value">{{ formatCurrency(selectedTransaction.amount) }}</span>
                </div>
              </div>
            </div>

            <!-- Date -->
            <div class="col-md-6">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-calendar"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Transaction Date</span>
                  <span class="detail-value">{{ selectedTransaction.date ? dDate(selectedTransaction.date) : '—' }}</span>
                </div>
              </div>
            </div>

            <!-- Invoice Link -->
            <div class="col-12" v-if="selectedTransaction.invoice_id">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-receipt"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Related Invoice</span>
                  <router-link 
                    :to="`/accounts/invoice/details/${hash_id(selectedTransaction.invoice_id)}/1`"
                    class="invoice-link-detail"
                  >
                    <i class="bx bx-link-external me-1"></i>
                    {{ selectedTransaction.invoice ? selectedTransaction.invoice.invoice_code : 'View Invoice' }}
                  </router-link>
                </div>
              </div>
            </div>

            <!-- Document -->
            <div class="col-12" v-if="selectedTransaction.image_url">
              <div class="detail-card">
                <div class="detail-icon">
                  <i class="bx bx-file"></i>
                </div>
                <div class="detail-content">
                  <span class="detail-label">Document</span>
                  <a :href="selectedTransaction.image_url" target="_blank" class="doc-link-detail">
                    <i class="bx bx-download me-1"></i>
                    View Document
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer border-0 pt-4">
          <button class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" @click="$refs.viewTransactionModal.hide()">
            <i class="bx bx-x me-2"></i>Close
          </button>
        </div>
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../Partials/MainLayout.vue";
import Swal from "sweetalert2";
import CreateTransaction from "./CreateTransaction.vue";
import CreateExpense from "./CreateExpense.vue";
import Treeselect from "@riophae/vue-treeselect";
import { BPagination } from "bootstrap-vue";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
  name: "TransactionList",
  metaInfo: {
    titleTemplate: "%s | Transaction List",
  },
  components: {
    MainLayout,
    CreateTransaction,
    CreateExpense,
    Treeselect,
    BPagination,
    flatPickr
  },
  data() {
    return {
      tsn_list: null,
      tsn_pagination: null,
      bank_item: null,
      pagination: null,
      account_head: [],
      account_head_all: [],
      payment_head: [],
      selectedTransaction: null,
      filter_query: {
        filter_name: "",
        task_status: null,
        date: "",
        task_ladder: null,
        priority: null,
        tab_search_type: null,
      },
      flatPickrConfigs: {
        attendance_date: {
          mode: "range",
          dateFormat: "Y-m-d",
          altFormat: "F j, Y",
          altInput: true,
        },
      },
      transaction: {
        expense_head_id: null,
        date_date: null,
      }
    };
  },
  computed: {
    accountHeadType: function () {
      if (this.account_head && this.account_head.length) {
        return this.account_head.map((item) => {
          return {
            id: item.id,
            label: item.ac_head_title,
          };
        });
      } else {
        return [];
      }
    },
    totalAmount: function() {
      if (!this.tsn_list) return 0;
      return this.tsn_list.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    }
  },
  methods: {
    // formatCurrency(value) {
    //   if (!value && value !== 0) return '0.00';
    //   return new Intl.NumberFormat(undefined, { 
    //     minimumFractionDigits: 2, 
    //     maximumFractionDigits: 2 
    //   }).format(value);
    // },

    formatCurrency(value) {
      if (!value && value !== 0) return '0.00';

      return parseFloat(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    
    viewTransactionDetails(item) {
      this.selectedTransaction = item;
      this.$refs.viewTransactionModal.show();
    },
    
    resetFilters() {
      this.transaction = {
        expense_head_id: null,
        date_date: null,
      };
      this.getBankListData();
    },
    
    downloadExcelReport: function () {
      var ref = this;
      var jq = this.jq();
      let download_url = ref.apiUrl("download/account_transaction_report");

      if (!ref.auth_user || !ref.auth_user.id) {
        console.error("Invalid auth_user or missing auth_id.");
        return;
      }

      var auth_id = ref.auth_user.id;
      const params = ref.filter_query || {};
      params.auth_id = auth_id;
      var params_query = jq.param(params);

      if (!params_query) {
        console.error("Invalid parameters passed to the query string.");
        return;
      }

      download_url += "?" + params_query;
      window.location.href = download_url;
    },
    
    editData(item) {
      this.bank_item = item;
      this.$refs.ref_add_bank.show();
    },
    
    addBankModal() {
      this.bank_item = "";
      this.$refs.ref_add_bank.show();
    },
    
    addTransactionModal() {
      this.bank_item = "";
      this.$refs.ref_add_transaction.show();
    },
    
    getBankInfo() {
      this.getBankListData();
      this.$refs.ref_add_bank.hide();
      this.$refs.ref_add_transaction.hide();
    },
    
    filterData() {
      if (this.transaction.expense_head_id || this.transaction.date_date) {
        this.getBankListData();
      }
    },
    
    getBankListData: async function (page = 1) {
      let ref = this;
      ref.wait_me(".wait_me_tsn_list");

      let qstr = Object.assign(this.transaction, {
        id: this.hash_id(this.$route.params.id, false)[0],
        page: page
      });

      let url = ref.apiUrl("api/v1/client/ajax/logged_in_transasction_list");
      let jq = ref.jq();

      try {
        let res = await jq.get(url, qstr);
        this.account_head = res.data.account_head;
        this.account_head_all = res.data.account_head_all;
        this.payment_head = res.data.payment_head;
        this.tsn_list = res.data.transactionList.data;
        this.tsn_pagination = res.data.transactionList;
        ref.wait_me(".wait_me_tsn_list", "hide");
      } catch (error) {
        console.log(error);
        ref.wait_me(".wait_me_tsn_list", "hide");
      }
    },
    
    deleteData: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Delete Transaction?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, delete",
          cancelButtonText: "Cancel",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.deleteBankInfo(item);
          }
        });
    },
    
    deleteBankInfo: async function (item) {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_tsn_list");
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/delete_bank_info"),
          { id: item.id }
        );
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getBankListData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_tsn_list", "hide");
      }
    },
    
    page_sl(pagination, index) {
      if (!pagination) return index + 1;
      return ((pagination.current_page - 1) * pagination.per_page) + index + 1;
    },
    
    pagination_str(pagination) {
      if (!pagination) return '';
      const from = ((pagination.current_page - 1) * pagination.per_page) + 1;
      const to = Math.min(pagination.current_page * pagination.per_page, pagination.total);
      return `Showing ${from} to ${to} of ${pagination.total} transactions`;
    }
  },
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    this.getBankListData();
  },
};
</script>

<style scoped>
.transaction-list-page {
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
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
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

.transaction-row {
  transition: background-color 0.2s;
}

.transaction-row:hover {
  background-color: rgba(102, 126, 234, 0.05) !important;
}

/* Description Cell */
.description-cell {
  max-width: 300px;
  word-break: break-word;
  font-size: 0.95rem;
}

.invoice-link {
  display: inline-flex;
  align-items: center;
  color: #667eea;
  text-decoration: none;
  font-size: 0.85rem;
  padding: 0.2rem 0.5rem;
  background-color: rgba(102, 126, 234, 0.1);
  border-radius: 6px;
}

.invoice-link:hover {
  background-color: #667eea;
  color: white;
}

/* Amount Badge */
.amount-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  background: linear-gradient(135deg, #667eea 10%, #764ba2 100%);
  color: white;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.85rem;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

/* Doc Link */
.doc-link {
  color: #667eea;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.doc-link:hover {
  color: #764ba2;
  transform: scale(1.1);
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

/* Modal Styles */
.transaction-modal :deep(.modal-content),
.transaction-details-modal :deep(.modal-content) {
  border: none;
  border-radius: 16px;
  overflow: hidden;
}

.transaction-modal :deep(.modal-header),
.transaction-details-modal :deep(.modal-header) {
  border-bottom: 1px solid #e9ecef;
  padding: 1.25rem 1.5rem;
  background: #f8f9fa;
}

.transaction-modal :deep(.modal-body),
.transaction-details-modal :deep(.modal-body) {
  padding: 1.5rem;
}

/* Transaction Details */
.transaction-details-container {
  padding: 1rem;
}

.transaction-header {
  border-bottom: 2px dashed #e9ecef;
  padding-bottom: 1.5rem;
  margin-bottom: 1.5rem;
}

.transaction-icon-large {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2.5rem;
  margin: 0 auto;
}

/* Detail Cards */
.detail-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 12px;
  transition: all 0.2s ease;
  height: 100%;
}

.detail-card:hover {
  background-color: #f1f3f5;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.detail-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.detail-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.detail-label {
  font-size: 0.7rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.25rem;
}

.detail-value {
  font-size: 1rem;
  color: #212529;
  font-weight: 500;
  word-break: break-word;
}

.amount-value {
  font-size: 1.2rem;
  font-weight: 700;
  color: #667eea;
}

.invoice-link-detail {
  display: inline-flex;
  align-items: center;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  padding: 0.3rem 0.8rem;
  background-color: white;
  border-radius: 30px;
  transition: all 0.2s;
}

.invoice-link-detail:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.doc-link-detail {
  display: inline-flex;
  align-items: center;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  padding: 0.3rem 0.8rem;
  background-color: white;
  border-radius: 30px;
  transition: all 0.2s;
}

.doc-link-detail:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Badge Styles */
.badge {
  font-weight: 500;
  font-size: 0.75rem;
  padding: 0.35rem 0.65rem;
}

.badge.bg-light {
  background-color: #f8f9fa !important;
  color: #495057 !important;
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
  
  .detail-card {
    padding: 0.75rem;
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

/* Preserved original classes */
.bg-label-success {
  background: #13426c !important;
  color: #ffffff !important;
}
</style>