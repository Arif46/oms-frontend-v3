<template>
  <section class="transaction-report-page">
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
                  Transaction Report
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Main Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <!-- Card Header -->
          <div class="card-header bg-gradient-primary text-white p-4 border-0">
            <div class="row align-items-center">
              <div class="col-md-6">
                <h4 class="mb-0 fw-bold">
                  <i class="bx bx-pie-chart-alt-2 me-2"></i>Transaction Balance Report
                </h4>
                <p class="text-white-50 mb-0 mt-1 small">
                  View account balances and transaction details
                </p>
              </div>
              <div class="col-md-6">
                <div class="d-flex justify-content-end gap-2">
                  <div class="date-filter-wrapper">
                    <flat-pickr
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker"
                      v-model="form.filter.date_range"
                      :config="flatPickrConfigs.attendance_date"
                      placeholder="Select Date Range"
                    />
                  </div>
                  <button
                    class="btn btn-light btn-sm px-3 py-2 rounded-3"
                    @click="clear_tsn_report()"
                    title="Clear Filters"
                  >
                    <i class="bx bx-reset me-1"></i>Clear
                  </button>
                  <button
                    class="btn btn-light btn-sm px-3 py-2 rounded-3"
                    @click="get_report()"
                  >
                    <i class="bx bx-pie-chart-alt me-1"></i>Get Report
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="card-body p-4">
            <!-- Account Balance Cards -->
            <div class="card border-0 shadow-sm rounded-4 mb-4">
              <!-- <div class="card-header bg-white py-3 px-4 border-bottom">
                <div class="d-flex align-items-center justify-content-between">
                  <h5 class="fw-bold mb-0">
                    <i class="bx bx-list-ul text-primary me-2"></i>
                    Account Balances List
                  </h5>
                  <span class="badge bg-light text-primary rounded-pill px-3 py-2">
                    {{ list.account_heads.length }} Accounts
                  </span>
                </div>
              </div> -->
              
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0 accounts-list-table">
                  <thead class="bg-light">
                    <tr>
                      <th style="width: 20%;">#</th>
                      <th style="width: 20%;">Account Name</th>
                      <th style="width: 20%;" class="text-end">Current Balance</th>
                      <th style="width: 20%;" class="text-center">Type</th>
                      <th style="width: 20%;" class="text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(acc, index) in list.account_heads" 
                        :key="acc.id"
                        @click="activate_acc(acc)"
                        :class="{'active-row': info.active_acc && info.active_acc.id === acc.id}"
                        class="account-row">
                      <td class="ps-4">{{ index + 1 }}</td>
                      <td>
                        <div class="d-flex align-items-center">
                          <div class="account-icon-mini me-2" :class="getAccountIconClass(acc)">
                            <i :class="getAccountIcon(acc)"></i>
                          </div>
                          <span class="fw-medium">{{ acc.label }}</span>
                        </div>
                      </td>
                      <td class="text-end">
                        <span class="current-balance" :class="acc.balance_type">
                          ৳ {{ acc.balance_amount}}
                        </span>
                      </td>
                      <td class="text-center">
                        <span class="type-badge" :class="acc.balance_type">
                          {{ acc.balance_type === 'debit' ? 'Dr' : 'Cr' }}
                        </span>
                      </td>
                      <td class="text-center">
                        <button class="btn btn-sm view-btn" 
                                :class="info.active_acc && info.active_acc.id === acc.id ? 'btn-primary' : 'btn-outline-primary'"
                                @click.stop="activate_acc(acc)">
                          <i class="bx" :class="info.active_acc && info.active_acc.id === acc.id ? 'bx-check-circle' : 'bx-show'"></i>
                          {{ info.active_acc && info.active_acc.id === acc.id ? 'Selected' : 'View' }}
                        </button>
                      </td>
                    </tr>
                    <tr v-if="list.account_heads.length === 0">
                      <td colspan="5" class="text-center py-5">
                        <div class="empty-state">
                          <i class="bx bx-data fs-1 text-muted mb-3"></i>
                          <p class="text-muted mb-0">No accounts found</p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Transaction Details Table -->
            <div v-show="info.active_acc" class="transaction-table-wrapper wait_me_tsn_list">
              <div class="table-header mb-3">
                <h5 class="fw-semibold mb-0">
                  <i class="bx bx-detail text-primary me-2"></i>
                  Transaction Details - {{ info.active_acc ? info.active_acc.label : '' }}
                </h5>
              </div>

              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                  <thead class="bg-light">
                    <tr>
                      <th width="60" class="ps-4">SL#</th>
                      <th width="120">Date</th>
                      <th>Particulars</th>
                      <th width="140" class="text-end pe-4">Debit (৳)</th>
                      <th width="140" class="text-end pe-4">Credit (৳)</th>
                    </tr>
                  </thead>
                  <tbody class="border-top-0">
                    <!-- Loading State -->
                    <tr v-if="list.balance_report === null">
                      <td colspan="5" class="text-center py-5">
                        <div class="spinner-border text-primary" role="status">
                          <span class="visually-hidden">Loading...</span>
                        </div>
                        <p class="text-muted mt-2">Loading transactions...</p>
                      </td>
                    </tr>
                    
                    <!-- Empty State -->
                    <tr v-else-if="cn(list, 'balance_report.length', 0) === 0">
                      <td colspan="5" class="text-center py-5">
                        <div class="empty-state">
                          <i class="bx bx-data fs-1 text-muted mb-3"></i>
                          <h5 class="text-muted mb-2">No Transactions Found</h5>
                          <p class="text-muted small">No transactions available for the selected period.</p>
                        </div>
                      </td>
                    </tr>

                    <!-- Data Rows -->
                    <template v-else-if="cn(list, 'balance_report.length', null)">
                      <tr v-for="(row, index) in list.balance_report" :key="index" class="transaction-row">
                        <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                        <td>
                          <span class="date-badge">{{ row.date }}</span>
                        </td>
                        <td>
                          <div class="particulars-cell">
                            <span class="fw-semibold d-block">{{ row.opposite_account }}</span>
                            <small class="text-muted">{{ row.description }}</small>
                          </div>
                        </td>
                        <td class="text-end pe-4">
                          <span v-if="row.debit_amount" class="amount-badge debit">
                            {{ (row.debit_amount) }}
                          </span>
                          <span v-else class="text-muted">—</span>
                        </td>
                        <td class="text-end pe-4">
                          <span v-if="row.credit_amount" class="amount-badge credit">
                            {{ (row.credit_amount) }}
                          </span>
                          <span v-else class="text-muted">—</span>
                        </td>
                      </tr>

                      <!-- Closing Balance Row -->
                      <tr class="closing-balance-row">
                        <td colspan="3" class="text-end fw-semibold">
                          Closing Balance
                          <span v-if="cn(info.closing_balance, 'type', null) === 'debit'" class="badge bg-danger bg-opacity-10 text-white ms-2">
                            Debit
                          </span>
                          <span v-else-if="cn(info.closing_balance, 'type', null) === 'credit'" class="badge bg-success bg-opacity-10 text-success ms-2">
                            Credit
                          </span>
                        </td>
                        <td class="text-end pe-4">
                          <strong v-if="cn(info.closing_balance, 'type', null) === 'debit'" class="closing-amount">
                            {{ (info.closing_balance.amount) }}
                          </strong>
                        </td>
                        <td class="text-end pe-4">
                          <strong v-if="cn(info.closing_balance, 'type', null) === 'credit'" class="closing-amount">
                            {{ (info.closing_balance.amount) }}
                          </strong>
                        </td>
                      </tr>
                    </template>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- No Account Selected Message -->
            <div v-if="!info.active_acc" class="no-account-selected text-center py-5">
              <div class="empty-state">
                <i class="bx bx-folder-open fs-1 text-muted mb-3"></i>
                <h5 class="text-muted mb-2">No Account Selected</h5>
                <p class="text-muted small">Click on an account card above to view its transaction details.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
  name: "TransactionReport",
  metaInfo: {
    titleTemplate: "%s | Transaction Report",
  },
  components: {
    MainLayout,
    Treeselect,
    flatPickr
  },
  data() {
    return {
      account_head: [],
      payment_head: [],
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
      list: {
        account_heads: [],
        balance_report: null
      },
      form: {
        filter: {
          acc_id: null,
          date_range: null
        }
      },
      info: {
        total_balance: {
          'debit': 0.00,
          'credit': 0.00
        },
        active_acc: null,
        closing_balance: null
      }
    };
  },
  computed: {},
  methods: {
    // formatBalance(value) {
    //   if (!value && value !== 0) return '0.00';
    //   return parseFloat(value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    // },

    formatBalance(value) {
      if (!value && value !== 0) return '0.00';

      return parseFloat(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    
    formatCurrency(value) {
      return this.formatBalance(value);
    },


    
    getAccountIcon(acc) {
      const name = (acc.label || '').toLowerCase();
      
      if (name.includes('cash')) return 'bx bx-money';
      if (name.includes('bank')) return 'bx bx-building';
      if (name.includes('salary')) return 'bx bx-user';
      if (name.includes('rent')) return 'bx bx-home';
      if (name.includes('utility')) return 'bx bx-bulb';
      if (name.includes('tax')) return 'bx bx-tax';
      if (name.includes('insurance')) return 'bx bx-shield';
      if (name.includes('investment')) return 'bx bx-trending-up';
      if (name.includes('loan')) return 'bx bx-credit-card';
      if (name.includes('asset')) return 'bx bx-package';
      if (name.includes('liability')) return 'bx bx-error';
      if (name.includes('equity')) return 'bx bx-line-chart';
      if (name.includes('revenue')) return 'bx bx-dollar-circle';
      if (name.includes('expense')) return 'bx bx-cart-alt';
      
      return acc.balance_type === 'debit' ? 'bx bx-down-arrow-circle' : 'bx bx-up-arrow-circle';
    },
    
    getAccountIconClass(acc) {
      const name = (acc.label || '').toLowerCase();
      if (name.includes('cash')) return 'icon-cash';
      if (name.includes('bank')) return 'icon-bank';
      if (name.includes('salary')) return 'icon-salary';
      return 'icon-default';
    },
    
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
    
    acc_balance_report_init_data: async function() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/account_balance_report_init_data");
      let jq = ref.jq();

      try {
        ref.wait_me('#accounts-balance');
        let res = await jq.get(url, ref.form.filter);
        this.list.account_heads = res.data.account_heads;
      } catch (err) {
        console.log(err);
      } finally {
        ref.wait_me('#accounts-balance', 'hide');
      }
    },
    
    downloadExcelReport: function() {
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
    
    get_balance_report: async function() {
      let ref = this;
      ref.wait_me(".wait_me_tsn_list");

      let url = ref.apiUrl("api/v1/client/ajax/account_balance_report");
      let jq = ref.jq();

      let f = ref.form.filter;

      if (ref.info.active_acc) {
        f.acc_id = ref.info.active_acc.id;
      }

      ref.list.balance_report = null;

      try {
        let res = await jq.get(url, f);
        ref.list.balance_report = res.data.balance_report;
        ref.info.closing_balance = res.data.closing_balance;
      } catch (err) {
        ref.alert(ref.err_msg(err), 'error');
      } finally {
        ref.wait_me(".wait_me_tsn_list", "hide");
      }
    },
    
    clear_tsn_report: function() {
      this.form.filter.date_range = null;
      this.acc_balance_report_init_data();
      this.get_balance_report();
    },
    
    activate_acc: function(acc) {
      let active_acc = this.info.active_acc;

      if (active_acc && active_acc.id == acc.id) {
        this.info.active_acc = null;
      } else {
        this.info.active_acc = acc;
        this.get_balance_report();
      }
    },
    
    acc_active_class: function(acc) {
      let active_acc = this.info.active_acc;
      if (active_acc && active_acc.id == acc.id) {
        return 'active';
      } else {
        return '';
      }
    },
    
    get_report: function() {
      let ref = this;
      ref.acc_balance_report_init_data();
      ref.get_balance_report();
    }
  },
  created: function() {
    this.setup_urls();
  },
  mounted: function() {
    this.acc_balance_report_init_data();
  }
};
</script>

<style scoped>
.transaction-report-page {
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

/* Date Picker Styling */
.date-picker {
  background-color: #ffffff !important;
  border: 1px solid #e9ecef !important;
  height: 36px !important;
  font-size: 0.875rem !important;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02) !important;
  border-radius: 8px !important;
  min-width: 240px;
}

.date-picker:hover {
  border-color: #667eea !important;
}

.date-picker:focus {
  border-color: #667eea !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
  outline: none;
}

/* Button Styles */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
  font-size: 0.875rem;
  border-radius: 8px !important;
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

/* Account Cards - Enhanced with better backgrounds and borders */
.account-card {
  background: white;
  border-radius: 16px;
  padding: 1.25rem 1rem;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  border: 1px solid #edf2f7;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.account-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.account-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.06);
  border-color: #cbd5e0;
}

.account-card:hover::after {
  opacity: 1;
}

.account-card.active {
  border: 2px solid #667eea;
  background: linear-gradient(135deg, #ffffff 0%, #fafbff 100%);
  box-shadow: 0 12px 24px rgba(102, 126, 234, 0.1);
}

.account-card.active::after {
  background: linear-gradient(90deg, #667eea, #764ba2, #667eea);
  opacity: 1;
  height: 4px;
}

/* Card Header Section */
.card-header-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.account-icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.account-card:hover .account-icon {
  transform: scale(1.05);
}

/* Icon variants */
.account-icon.icon-cash {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(16, 185, 129, 0.15);
}

.account-icon.icon-bank {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(59, 130, 246, 0.15);
}

.account-icon.icon-salary {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(139, 92, 246, 0.15);
}

.account-icon.icon-default {
  background: linear-gradient(135deg, #64748b 0%, #475569 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(100, 116, 139, 0.15);
}

.account-type-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.3rem 0.7rem;
  border-radius: 30px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: 1px solid currentColor;
}

.account-type-badge.debit {
  background: #fff5f5;
  color: #991b1b;
  border-color: #fecaca;
}

.account-type-badge.credit {
  background: #f0fdf4;
  color: #166534;
  border-color: #bbf7d0;
}

/* Card Content */
.account-card-content {
  flex: 1;
}

.account-name {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
  font-size: 0.95rem;
  line-height: 1.4;
  min-height: 2.6rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.account-balance {
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  border-radius: 12px;
  padding: 0.75rem;
  border: 1px solid #edf2f7;
  transition: all 0.3s ease;
}

.account-card:hover .account-balance {
  background: #f1f5f9;
  border-color: #cbd5e0;
}

.account-card.active .account-balance {
  background: linear-gradient(135deg, #eef2ff 0%, #ffffff 100%);
  border-color: #c7d2fe;
}

.balance-label {
  font-size: 0.65rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  font-weight: 600;
  display: block;
  margin-bottom: 0.25rem;
}

.balance-value {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.2;
}

.balance-value.debit {
  color: #991b1b;
}

.balance-value.credit {
  color: #166534;
}

.balance-value .currency {
  font-size: 0.8rem;
  font-weight: 600;
  opacity: 0.7;
}

.balance-value .amount {
  font-size: 1.1rem;
  letter-spacing: -0.01em;
}

/* Card Footer */
.account-card-footer {
  margin-top: 1rem;
  padding-top: 0.75rem;
  font-size: 0.75rem;
  color: #667eea;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-top: 1px solid #edf2f7;
  font-weight: 500;
}

.account-card-footer i {
  font-size: 1rem;
}

.account-card.active .account-card-footer {
  border-top-color: #c7d2fe;
  color: #4f46e5;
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

.transaction-row {
  transition: background-color 0.2s;
}

.transaction-row:hover {
  background-color: rgba(102, 126, 234, 0.05) !important;
}

/* Date Badge */
.date-badge {
  background-color: #f8f9fa;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  color: #495057;
  white-space: nowrap;
  border: 1px solid #e9ecef;
}

/* Particulars Cell */
.particulars-cell {
  max-width: 400px;
}

.particulars-cell .fw-semibold {
  font-size: 0.95rem;
  color: #212529;
}

.particulars-cell small {
  font-size: 0.8rem;
  color: #6c757d;
  display: block;
  margin-top: 0.25rem;
}

/* Amount Badge */
.amount-badge {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.85rem;
  border: 1px solid transparent;
}

.amount-badge.debit {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #991b1b;
  border-color: #fecaca;
}

.amount-badge.credit {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
  border-color: #bbf7d0;
}

/* Closing Balance Row */
.closing-balance-row {
  background-color: #f8f9fa;
  font-weight: 600;
}

.closing-balance-row td {
  border-bottom: none;
  padding: 1.25rem 0.75rem;
}

.closing-amount {
  font-size: 1.1rem;
  color: #212529;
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

/* No Account Selected */
.no-account-selected {
  background-color: #ffffff;
  border-radius: 16px;
  margin-top: 1rem;
  border: 1px dashed #e2e8f0;
}

/* Card */
.card {
  border-radius: 20px;
  transition: transform 0.2s, box-shadow 0.2s;
  background: #ffffff;
  border: 1px solid #edf2f7 !important;
}

.card:hover {
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.04) !important;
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
  
  .card-header .row > div:last-child {
    margin-top: 1rem;
  }
  
  .card-header .d-flex {
    flex-wrap: wrap;
  }
  
  .date-picker {
    min-width: 100%;
  }
  
  .table {
    min-width: 800px;
  }
  
  .account-card {
    padding: 1rem;
  }
  
  .account-icon {
    width: 38px;
    height: 38px;
    font-size: 1.1rem;
  }
  
  .account-name {
    font-size: 0.9rem;
    margin-bottom: 0.75rem;
  }
  
  .balance-value .amount {
    font-size: 1rem;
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

.card, .account-card {
  animation: fadeIn 0.3s ease-out;
}
</style>