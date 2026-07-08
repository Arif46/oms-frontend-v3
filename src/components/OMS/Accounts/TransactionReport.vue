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
              <div class="col-md-5">
                <h4 class="mb-0 fw-bold">
                  <i class="bx bx-pie-chart-alt-2 me-2"></i>Transaction Report
                </h4>
                <p class="text-white-50 mb-0 mt-1 small">
                  View income and expense summary
                  <span v-if="info.date_range.from && info.date_range.to">
                    | {{ info.date_range.from }} to {{ info.date_range.to }}
                  </span>
                </p>
              </div>

              <div class="col-md-7">
                <div class="d-flex justify-content-end gap-2 align-items-center">
                  <div class="date-filter-wrapper" style="min-width: 250px;">
                    <flat-pickr
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm date-picker"
                      v-model="form.filter.date_range"
                      :config="flatPickrConfigs.attendance_date"
                      placeholder="Select Date Range"
                    />
                  </div>

                  <button
                    class="btn btn-light btn-sm px-3 py-2 rounded-3"
                    @click="clear_tsn_report"
                    title="Clear Filters"
                  >
                    <i class="bx bx-reset me-1"></i>Clear
                  </button>

                  <button
                    class="btn btn-light btn-sm px-3 py-2 rounded-3"
                    @click="get_tsn_report"
                  >
                    <i class="bx bx-pie-chart-alt me-1"></i>Get Report
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="card-body p-4">
            <!-- Summary Cards -->
            <div class="row g-3 mb-4">
              <div class="col-md-4">
                <div class="summary-card income-card">
                  <div class="summary-icon">
                    <i class="bx bx-trending-up"></i>
                  </div>
                  <div class="summary-content">
                    <span class="summary-label">Total Income</span>
                    <span class="summary-amount">৳ {{ formatBalance(info.total_income) }}</span>
                  </div>
                </div>
              </div>

              <div class="col-md-4">
                <div class="summary-card expense-card">
                  <div class="summary-icon">
                    <i class="bx bx-trending-down"></i>
                  </div>
                  <div class="summary-content">
                    <span class="summary-label">Total Expense</span>
                    <span class="summary-amount">৳ {{ formatBalance(info.total_expense) }}</span>
                  </div>
                </div>
              </div>

              <div class="col-md-4">
                <div class="summary-card" :class="info.net_profit >= 0 ? 'profit-card' : 'loss-card'">
                  <div
                    class="summary-icon"
                    :class="info.net_profit >= 0 ? 'profit-icon' : 'loss-icon'"
                  >
                    <i class="bx" :class="info.net_profit >= 0 ? 'bx-line-chart' : 'bx-down-arrow-alt'"></i>
                  </div>
                  <div class="summary-content">
                    <span class="summary-label">
                      {{ info.net_profit >= 0 ? 'Net Profit' : 'Net Loss' }}
                    </span>
                    <span
                      class="summary-amount"
                      :class="info.net_profit >= 0 ? 'text-success' : 'text-danger'"
                    >
                      ৳ {{ formatBalance(Math.abs(info.net_profit)) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Transaction Table -->
            <div class="table-wrapper wait_me_tsn_list">
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                  <thead class="bg-light">
                    <tr>
                      <th class="ps-4">Particulars</th>
                      <th width="150" class="text-end pe-4">Debit (৳)</th>
                      <th width="150" class="text-end pe-4">Credit (৳)</th>
                    </tr>
                  </thead>

                  <tbody class="border-top-0">
                    <!-- Income Section -->
                    <tr class="section-header">
                      <td class="ps-4" colspan="3">
                        <div class="d-flex align-items-center">
                          <div class="section-icon income-bg">
                            <i class="bx bx-trending-up"></i>
                          </div>
                          <span class="section-title">Income</span>
                          <span class="section-count">{{ list.income_heads.length }} items</span>
                        </div>
                      </td>
                    </tr>

                    <!-- Income Rows -->
                    <tr
                      v-for="(row, index) in list.income_heads"
                      :key="'income-' + index"
                      class="transaction-row"
                    >
                      <td class="ps-4">
                        <div class="particular-cell">
                          <span class="particular-text">{{ row.particular }}</span>
                        </div>
                      </td>
                      <td class="text-end pe-4">
                        <span class="text-muted">—</span>
                      </td>
                      <td class="text-end pe-4">
                        <span class="amount-badge credit">
                          {{ formatBalance(row.amount) }}
                        </span>
                      </td>
                    </tr>

                    <!-- Empty Income -->
                    <tr v-if="list.income_heads.length === 0" class="empty-row">
                      <td colspan="3" class="text-center py-3 text-muted">
                        <i class="bx bx-data me-1"></i> No income records found
                      </td>
                    </tr>

                    <!-- Expense Section -->
                    <tr class="section-header">
                      <td class="ps-4" colspan="3">
                        <div class="d-flex align-items-center">
                          <div class="section-icon expense-bg">
                            <i class="bx bx-trending-down"></i>
                          </div>
                          <span class="section-title">Expense</span>
                          <span class="section-count">{{ list.expense_heads.length }} items</span>
                        </div>
                      </td>
                    </tr>

                    <!-- Expense Rows -->
                    <tr
                      v-for="(row, index) in list.expense_heads"
                      :key="'expense-' + index"
                      class="transaction-row"
                    >
                      <td class="ps-4">
                        <div class="particular-cell">
                          <span class="particular-text">{{ row.particular }}</span>
                        </div>
                      </td>
                      <td class="text-end pe-4">
                        <span class="amount-badge debit">
                          {{ formatBalance(row.amount) }}
                        </span>
                      </td>
                      <td class="text-end pe-4">
                        <span class="text-muted">—</span>
                      </td>
                    </tr>

                    <!-- Empty Expense -->
                    <tr v-if="list.expense_heads.length === 0" class="empty-row">
                      <td colspan="3" class="text-center py-3 text-muted">
                        <i class="bx bx-data me-1"></i> No expense records found
                      </td>
                    </tr>

                    <!-- Total Income Row -->
                    <tr class="total-balance-row">
                      <td class="ps-4">
                        <div class="total-balance-label">
                          <i class="bx bx-wallet me-2"></i>
                          <strong>Total Income</strong>
                        </div>
                      </td>
                      <td class="text-end pe-4">
                        <div class="text-muted">—</div>
                      </td>
                      <td class="text-end pe-4">
                        <div class="total-amount credit">
                          ৳ {{ formatBalance(info.total_income) }}
                        </div>
                      </td>
                    </tr>

                    <!-- Total Expense Row -->
                    <tr class="total-balance-row">
                      <td class="ps-4">
                        <div class="total-balance-label">
                          <i class="bx bx-receipt me-2"></i>
                          <strong>Total Expense</strong>
                        </div>
                      </td>
                      <td class="text-end pe-4">
                        <div class="total-amount debit">
                          ৳ {{ formatBalance(info.total_expense) }}
                        </div>
                      </td>
                      <td class="text-end pe-4">
                        <div class="text-muted">—</div>
                      </td>
                    </tr>

                    <!-- Net Row -->
                    <tr class="net-balance-row">
                      <td class="ps-4" colspan="2">
                        <div class="net-balance-label">
                          <i class="bx bx-bar-chart-alt-2 me-2"></i>
                          <strong>{{ netBalance >= 0 ? 'Net Profit' : 'Net Loss' }}</strong>
                          <span
                            class="badge ms-2"
                            :class="netBalance >= 0 ? 'bg-success' : 'bg-danger'"
                          >
                            {{ netBalance >= 0 ? 'Surplus' : 'Deficit' }}
                          </span>
                        </div>
                      </td>
                      <td class="text-end pe-4">
                        <span
                          class="net-amount"
                          :class="netBalance >= 0 ? 'text-success' : 'text-danger'"
                        >
                          ৳ {{ formatBalance(Math.abs(netBalance)) }}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="text-center py-5">
              <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
              <p class="text-muted mt-2">Loading transaction data...</p>
            </div>
          </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../Partials/MainLayout.vue";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";

export default {
  name: "TransactionReport",
  metaInfo: {
    titleTemplate: "%s | Transaction Report",
  },
  components: {
    MainLayout,
    flatPickr,
  },
  data() {
    return {
      loading: false,

      flatPickrConfigs: {
        attendance_date: {
          mode: "range",
          dateFormat: "Y-m-d",
          altFormat: "F j, Y",
          altInput: true,
        },
      },

      list: {
        income_heads: [],
        expense_heads: [],
      },

      form: {
        filter: {
          account_head_id: null,
          date_range: null,
        },
      },

      info: {
        total_income: 0.0,
        total_expense: 0.0,
        net_profit: 0.0,
        total_balance: {
          debit: 0.0,
          credit: 0.0,
        },
        date_range: {
          from: null,
          to: null,
        },
        fiscal_year: {
          from: null,
          to: null,
        },
      },
    };
  },

  computed: {
    netBalance() {
      return Number(this.info.net_profit || 0);
    },
  },

  methods: {
    formatBalance(value) {
      if (!value && value !== 0) return '0.00';
      let x = parseFloat(value).toFixed(2);
      let afterPoint = x.split('.')[1]; // decimal part
      let beforePoint = x.split('.')[0]; // integer part

      let lastThree = beforePoint.slice(-3);
      let otherNumbers = beforePoint.slice(0, -3);
      if (otherNumbers !== '') {
          lastThree = ',' + lastThree;
      }
      let formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
      return formatted + '.' + afterPoint;
    },

    float2(value) {
      return this.formatBalance(value);
    },

    async get_tsn_report() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/account_transaction_report");
      let jq = ref.jq();

      ref.loading = true;
      ref.wait_me(".wait_me_tsn_list");

      try {
        let res = await jq.get(url, ref.form.filter);

        this.list.income_heads = res.data.income_heads || [];
        this.list.expense_heads = res.data.expense_heads || [];

        this.info.total_income = Number(res.data.total_income || 0);
        this.info.total_expense = Number(res.data.total_expense || 0);
        this.info.net_profit = Number(res.data.net_profit || 0);

        this.info.total_balance = res.data.total_balance || {
          debit: 0.0,
          credit: 0.0,
        };

        this.info.date_range = res.data.date_range || {
          from: null,
          to: null,
        };

        this.info.fiscal_year = res.data.fiscal_year || {
          from: null,
          to: null,
        };

        // Default date range set in picker if empty
        if (
          !this.form.filter.date_range &&
          this.info.date_range.from &&
          this.info.date_range.to
        ) {
          this.form.filter.date_range = `${this.info.date_range.from} to ${this.info.date_range.to}`;
        }
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.loading = false;
        ref.wait_me(".wait_me_tsn_list", "hide");
      }
    },

    clear_tsn_report() {
      this.form.filter.date_range = null;
      this.form.filter.account_head_id = null;
      this.get_tsn_report();
    },
  },

  created() {
    this.setup_urls();
  },

  mounted() {
    this.get_tsn_report();
  },
};
</script>

<style scoped>
.transaction-report-page {
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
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
  height: 38px !important;
  font-size: 0.875rem !important;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02) !important;
  border-radius: 8px !important;
  width: 100%;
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
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
}

.btn-light:hover {
  background: #f8f9fa;
  border-color: #667eea;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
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

/* Summary Cards */
.summary-card {
  background: white;
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid #edf2f7;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.summary-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.04);
  border-color: #cbd5e0;
}

.summary-card.income-card {
  background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
}

.summary-card.expense-card {
  background: linear-gradient(135deg, #fef2f2 0%, #ffffff 100%);
}

.summary-card.profit-card {
  background: linear-gradient(135deg, #ecfdf5 0%, #ffffff 100%);
}

.summary-card.loss-card {
  background: linear-gradient(135deg, #fef2f2 0%, #ffffff 100%);
}

.summary-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.summary-card.income-card .summary-icon {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(16, 185, 129, 0.15);
}

.summary-card.expense-card .summary-icon {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(239, 68, 68, 0.15);
}

.profit-icon {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(34, 197, 94, 0.15);
}

.loss-icon {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(239, 68, 68, 0.15);
}

.summary-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.summary-label {
  font-size: 0.8rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
}

.summary-amount {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
}

.summary-card.income-card .summary-amount {
  color: #059669;
}

.summary-card.expense-card .summary-amount {
  color: #dc2626;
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
  padding: 0.75rem 0.75rem;
  vertical-align: middle;
  font-size: 0.95rem;
  border-bottom: 1px solid #f1f3f5;
}

/* Section Header */
.section-header td {
  background-color: #f8fafc;
  border-bottom: 2px solid #e2e8f0 !important;
  padding: 1rem 0.75rem;
}

.section-icon {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  margin-right: 0.75rem;
  color: white;
}

.section-icon.income-bg {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.section-icon.expense-bg {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.section-title {
  font-weight: 600;
  font-size: 1rem;
  color: #1e293b;
  margin-right: 0.75rem;
}

.section-count {
  font-size: 0.75rem;
  background: #e2e8f0;
  padding: 0.2rem 0.5rem;
  border-radius: 30px;
  color: #475569;
  font-weight: 500;
}

/* Transaction Row */
.transaction-row {
  transition: background-color 0.2s;
}

.transaction-row:hover {
  background-color: rgba(102, 126, 234, 0.05) !important;
}

.particular-cell {
  display: flex;
  align-items: center;
}

.particular-text {
  color: #334155;
  font-weight: 500;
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

/* Empty Row */
.empty-row td {
  color: #94a3b8;
  font-style: italic;
}

/* Total Rows */
.total-balance-row {
  background-color: #f8fafc;
  border-top: 2px solid #e2e8f0;
}

.total-balance-row td {
  padding: 1.25rem 0.75rem;
}

.total-balance-label {
  display: flex;
  align-items: center;
  color: #1e293b;
}

.total-balance-label i {
  color: #667eea;
  font-size: 1.2rem;
}

.total-amount {
  font-size: 1.1rem;
  font-weight: 700;
}

.total-amount.debit {
  color: #991b1b;
}

.total-amount.credit {
  color: #166534;
}

/* Net Balance Row */
.net-balance-row {
  background: linear-gradient(135deg, #f1f5f9 0%, #ffffff 100%);
  border-top: 2px dashed #cbd5e0;
}

.net-balance-row td {
  padding: 1.25rem 0.75rem;
}

.net-balance-label {
  display: flex;
  align-items: center;
  color: #1e293b;
}

.net-balance-label i {
  color: #667eea;
  font-size: 1.2rem;
}

.net-amount {
  font-size: 1.3rem;
  font-weight: 700;
}

/* Badge Styles */
.badge {
  font-weight: 500;
  font-size: 0.7rem;
  padding: 0.3rem 0.6rem;
  border-radius: 30px;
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

  .date-filter-wrapper {
    min-width: 100% !important;
    width: 100%;
  }

  .btn {
    width: 100%;
  }

  .summary-card {
    padding: 1rem;
  }

  .summary-amount {
    font-size: 1.2rem;
  }

  .table {
    min-width: 600px;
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

.card,
.summary-card {
  animation: fadeIn 0.3s ease-out;
}
</style>