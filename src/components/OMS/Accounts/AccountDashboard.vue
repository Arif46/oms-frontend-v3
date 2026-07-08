<template>
  <section class="account-dashboard">
    <main-layout>
      <div class="container-fluid px-4 wait_me_account_dashboard_list">
        <!-- Breadcrumb -->
        <div class="row mb-4">
          <div class="col-12">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb bg-transparent p-0 mb-0">
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  <i class="bx bx-home-alt me-1"></i>Accounts Overview
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Row 1: Statistics Cards -->
        <div class="row g-4 mb-4">
          <!-- Total Revenue Card -->
          <div class="col-xl-3 col-md-6">
            <div class="stats-card revenue-card">
              <div class="stats-icon bg-revenue">
                <i class="bx bx-trending-up"></i>
              </div>
              <div class="stats-content">
                <span class="stats-label">TOTAL REVENUE</span>
                <div class="stats-value">{{ formatNumber(totalRevenue) }}</div>
                <div class="stats-trend positive">
                  <i class="bx bx-calendar"></i>
                  <span>{{ fiscalYearText }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Total Expenses Card -->
          <div class="col-xl-3 col-md-6">
            <div class="stats-card expense-card">
              <div class="stats-icon bg-expense">
                <i class="bx bx-trending-down"></i>
              </div>
              <div class="stats-content">
                <span class="stats-label">TOTAL EXPENSES</span>
                <div class="stats-value">{{ formatNumber(totalExpenses) }}</div>
                <div class="stats-trend negative">
                  <i class="bx bx-calendar"></i>
                  <span>{{ fiscalYearText }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Net Profit Card -->
          <div class="col-xl-3 col-md-6">
            <div class="stats-card profit-card">
              <div class="stats-icon bg-profit">
                <i class="bx bx-dollar-circle"></i>
              </div>
              <div class="stats-content">
                <span class="stats-label">{{ netProfit >= 0 ? 'NET PROFIT' : 'NET LOSS' }}</span>
                <div class="stats-value">{{ formatNumber(Math.abs(netProfit)) }}</div>
                <div class="stats-trend" :class="netProfit >= 0 ? 'positive' : 'negative'">
                  <i class="bx" :class="netProfit >= 0 ? 'bx-up-arrow-alt' : 'bx-down-arrow-alt'"></i>
                  <span>{{ netProfit >= 0 ? 'Surplus' : 'Deficit' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Project Margins Card -->
          <div class="col-xl-3 col-md-6">
            <div class="stats-card margin-card">
              <div class="stats-icon bg-margin">
                <i class="bx bx-pie-chart-alt"></i>
              </div>
              <div class="stats-content">
                <span class="stats-label">PROJECT MARGINS</span>
                <div 
                  class="stats-value" 
                  :class="projectMargin < 0 ? 'text-danger' : 'text-success'"
                >
                  {{ formatNumber(projectMargin) }}%
                </div>
                <div class="stats-trend" :class="projectMargin < 0 ? 'negative' : 'positive'">
                  <i class="bx bx-calculator"></i>
                  <span>Net Profit / Revenue × 100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Row 2: Charts -->
        <div class="row g-4 mb-4">
          <!-- Revenue vs Expenses vs Profit Chart -->

          <div class="col-xl-8 col-lg-7">
            <div class="dashboard-card">
              <div class="card-header">
                <h5 class="card-title">Revenue vs Expenses vs Profit</h5>
              </div>
              <div class="card-body chart-container">
                <div class="comparison-chart">
                  <div class="chart-bars-container">
                    <div class="chart-column-group" v-for="(month, index) in months" :key="index">
                      <div class="chart-column">
                        <div class="bars-wrapper">
                          <!-- Revenue Bar -->
                          <div
                            class="bar revenue-bar"
                            :style="{ height: getRevenueHeight(month) + 'px' }"
                            :title="`Revenue: ${formatNumber(monthRevenueMap[month] || 0)}`"
                          ></div>

                          <!-- Expense Bar -->
                          <div
                            class="bar expense-bar"
                            :style="{ height: getExpenseHeight(month) + 'px' }"
                            :title="`Expense: ${formatNumber(monthExpenseMap[month] || 0)}`"
                          ></div>

                          <!-- Profit Bar -->
                          <div
                            class="bar profit-bar"
                            :style="{
                              height: getProfitHeight(month) + 'px',
                              backgroundColor: (monthProfitMap[month] || 0) < 0 ? '#dc3545' : '#28a745'
                            }"
                            :title="`Profit: ${formatNumber(monthProfitMap[month] || 0)}`"
                          ></div>
                        </div>
                        <div class="column-label">{{ month }}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Chart Legend -->
                <div class="chart-legend">
                  <span class="legend-item">
                    <span class="legend-dot revenue-dot"></span> Revenue
                  </span>
                  <span class="legend-item">
                    <span class="legend-dot expense-dot"></span> Expenses
                  </span>
                  <span class="legend-item">
                    <span class="legend-dot profit-dot" 
                          :style="{ backgroundColor: '#28a745' }"></span> Profit
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Expense Breakdown -->
          <div class="col-xl-4 col-lg-5">
            <div class="dashboard-card">
              <div class="card-header">
                <h5 class="card-title">Expense Breakdown</h5>
                <!-- <span class="badge bg-light text-dark">Fiscal year distribution</span> -->
              </div>
              <div class="card-body">
                <div class="expense-breakdown">
                  <div class="expense-item" v-for="(item, index) in expenseBreakdown" :key="index">
                    <div class="expense-info">
                      <span class="expense-category">{{ item.category }}</span>
                      <span class="expense-percentage">{{ item.percentage }}%</span>
                    </div>
                    <div class="progress-bar-container">
                      <div class="progress-bar" :style="{ width: item.percentage + '%' }" :class="item.color"></div>
                    </div>
                  </div>

                  <div v-if="expenseBreakdown.length === 0" class="text-muted small">
                    No expense data found.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Row 3: Income / Expense Heads -->
        <div class="row g-4 mb-4">
            <!-- Recent Transactions -->
            <div class="col-xl-6 col-lg-6">
                <div class="dashboard-card">
                  <div class="card-header">
                      <h5 class="card-title">Recent Transactions</h5>
                      <!-- <span class="badge bg-light text-dark">All accounts</span> -->
                  </div>
                  <div class="card-body p-0">
                      <div class="transactions-list">
                          <div class="transaction-item" v-for="(transaction, index) in recentTransactions" :key="index">
                              <div class="transaction-icon">
                                  <i :class="transaction.icon"></i>  <!-- Static icon class -->
                              </div>
                              <div class="transaction-details">
                                  <div class="transaction-title">{{ transaction.title }}</div>
                                  <div class="transaction-meta">
                                      <span class="transaction-category category-revenue">{{ transaction.category }}</span>  <!-- Static category -->
                                      <span class="transaction-date">{{ transaction.date }}</span>
                                  </div>
                              </div>
                              <!-- Add amount on the right side -->
                              <div class="transaction-amount">
                                  <span>{{ formatCurrency(transaction.amount) }}</span>  <!-- Format amount -->
                              </div>
                          </div>
                      </div>
                  </div>
                </div>
            </div>
            <!-- Outstanding Invoices -->
            <div class="col-xl-6 col-lg-6">
              <div class="dashboard-card">
                  <div class="card-header">
                      <h5 class="card-title">Outstanding Invoices</h5>
                  </div>
                  <div class="card-body p-0">
                      <div class="invoices-list">
                          <div class="invoice-item" v-for="(invoice, index) in outstandingInvoices" :key="index">
                              <div class="invoice-info">
                                  <div class="invoice-client">{{ invoice.client }}</div>
                                  <div class="invoice-due">Due {{ invoice.dueDate }}: {{ formatNumber(invoice.amount) }}</div>
                                  <!-- Display 'X days ago' -->
                                  <div class="invoice-duration">{{ invoice.days_elapsed }}</div>  <!-- Display the human-readable time -->
                              </div>
                              <div class="invoice-chart">
                                  <div class="mini-chart">
                                      <div class="chart-bar" :style="{ width: invoice.percentage + '%' }" :class="invoice.color"></div>
                                  </div>
                              </div>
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

export default {
  name: 'AccountDashboard',
  components: {
    MainLayout
  },
  data() {
    return {
      loading: false,

      totalRevenue: 0,
      totalExpenses: 0,
      netProfit: 0,
      projectMargin: 0,

      fiscalYear: {
        from: null,
        to: null
      },

      months: [],
      chartMax: 0,
      chartRows: [],

      incomeHeads: [],
      expenseHeads: [],

      monthRevenueMap: {},
      monthExpenseMap: {},
      monthProfitMap: {},
      // Recent transactions
      // recentTransactions: [
      //     { title: 'Client Payment – Revive North America', category: 'Revenue', date: 'Feb 24', icon: 'bx bx-dollar-circle', iconClass: 'revenue', categoryClass: 'category-revenue' },
      //     { title: 'AWS Infrastructure – GDB', category: 'Tech', date: 'Apr 23', icon: 'bx bx-cloud', iconClass: 'tech', categoryClass: 'category-tech' },
      //     { title: 'Project Invoice – SaaS Client BD', category: 'Revenue', date: 'Feb 24', icon: 'bx bx-dollar-circle', iconClass: 'revenue', categoryClass: 'category-revenue' },
      //     { title: 'Payroll Processing – Feb 2024', category: 'Salary', date: 'Mar 01', icon: 'bx bx-user', iconClass: 'salary', categoryClass: 'category-salary' },
      //     { title: 'Google Ads Campaign', category: 'Marketing', date: 'Feb 28', icon: 'bx bx-target-lock', iconClass: 'marketing', categoryClass: 'category-marketing' },
      //     { title: 'Retailer – Medical SaaS Client', category: 'Revenue', date: 'Feb 22', icon: 'bx bx-dollar-circle', iconClass: 'revenue', categoryClass: 'category-revenue' },
      //     { title: 'Office Utilities – Fab', category: 'Admin', date: 'Feb 26', icon: 'bx bx-building', iconClass: 'admin', categoryClass: 'category-admin' }
      //   ],
      recentTransactions: [],
  
        // Outstanding invoices
        outstandingInvoices: [],
    };
  },

  computed: {
    fiscalYearText() {
      if (this.fiscalYear.from && this.fiscalYear.to) {
        return `${this.fiscalYear.from} to ${this.fiscalYear.to}`;
      }
      return 'Fiscal year';
    },

    expenseBreakdown() {
      if (!this.expenseHeads.length || !this.totalExpenses) return [];

      const colors = ['bg-salaries', 'bg-operations', 'bg-marketing', 'bg-tech', 'bg-admin'];

      return this.expenseHeads.map((item, index) => {
        const percentage = this.totalExpenses > 0
          ? ((Number(item.amount || 0) / this.totalExpenses) * 100).toFixed(2)
          : 0;

        return {
          category: item.particular,
          percentage: Number(percentage),
          color: colors[index % colors.length]
        };
      });
    }
  },

  methods: {
    formatCurrency(value) {
        if (!value && value !== 0) return '0.00';
        return parseFloat(value).toLocaleString('en-IN', {  // Format for Indian currency, adjust as needed
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    },
    formatNumber(value) {
      if (value === null || value === undefined || value === '') return '0.00';

      return parseFloat(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },

    async getAccountDashboard() {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/get_account_dashboard');
      let jq = ref.jq();

      ref.loading = true;

      ref.wait_me(".wait_me_account_dashboard_list");

      try {
        let res = await jq.get(url);

        const data = res.data || {};

        ref.totalRevenue = Number(data.total_income || 0);
        ref.totalExpenses = Number(data.total_expense || 0);
        ref.netProfit = Number(data.net_profit || 0);
        ref.projectMargin = Number(data.project_margin || 0);

        ref.fiscalYear = data.fiscal_year || {
          from: null,
          to: null
        };

        ref.incomeHeads = data.income_heads || [];
        ref.expenseHeads = data.expense_heads || [];
        ref.outstandingInvoices = data.outstanding_invoices || [];
        ref.recentTransactions = data.recent_transactions || [];

        const chart = data.chart || {};
        ref.months = chart.labels || [];
        ref.chartMax = Number(chart.max || 0);
        ref.chartRows = chart.rows || [];

        ref.monthRevenueMap = {};
        ref.monthExpenseMap = {};
        ref.monthProfitMap = {};

        ref.chartRows.forEach(row => {
          ref.monthRevenueMap[row.month] = Number(row.revenue || 0);
          ref.monthExpenseMap[row.month] = Number(row.expense || 0);
          ref.monthProfitMap[row.month] = Number(row.profit || 0);
        });

      } catch (err) {
        ref.alert(ref.err_msg(err), 'error');
      }finally {
        ref.wait_me(".wait_me_account_dashboard_list", "hide");
      }
    },

    scaleBarHeight(value) {
      const maxHeight = 150;
      const minHeight = 8;

      value = Number(value || 0);

      if (value <= 0 || this.chartMax <= 0) return minHeight;

      const scaled = (value / this.chartMax) * maxHeight;
      return Math.max(Math.round(scaled), minHeight);
    },

    getRevenueHeight(month) {
      return this.scaleBarHeight(this.monthRevenueMap[month] || 0);
    },

    getExpenseHeight(month) {
      return this.scaleBarHeight(this.monthExpenseMap[month] || 0);
    },

    getProfitHeight(month) {
      const value = Math.abs(Number(this.monthProfitMap[month] || 0));
      return this.scaleBarHeight(value);
    },

    getExpensePercent(amount) {
      if (!this.totalExpenses || this.totalExpenses <= 0) return 0;
      return ((Number(amount || 0) / this.totalExpenses) * 100).toFixed(2);
    }
  },

  created() {
    this.setup_urls();
  },

  mounted() {
    this.getAccountDashboard();
  }
};
</script>

<style scoped>
.account-dashboard {
  background-color: #f8f9fc;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Stats Cards */
.stats-card {
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(226, 232, 240, 0.6);
  transition: all 0.3s ease;
  height: 100%;
  position: relative;
}

.stats-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.04);
  border-color: #cbd5e0;
}

.stats-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.bg-revenue {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(16, 185, 129, 0.15);
}

.bg-expense {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(245, 158, 11, 0.15);
}

.bg-profit {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(59, 130, 246, 0.15);
}

.bg-margin {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  box-shadow: 0 6px 12px rgba(139, 92, 246, 0.15);
}

.stats-content {
  flex: 1;
}

.stats-label {
  font-size: 0.75rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  font-weight: 600;
  display: block;
  margin-bottom: 0.5rem;
}

.stats-value {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
  margin-bottom: 0.5rem;
}

.stats-trend {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
}

.stats-trend.positive {
  color: #10b981;
}
.stats-trend.negative {
  color: #f59e0b;
}

.stats-footer {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #64748b;
}

/* Dashboard Cards */
.dashboard-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(226, 232, 240, 0.6);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.dashboard-card .card-header {
  padding: 1.25rem 1.5rem;
  background: transparent;
  border-bottom: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 70px;
}

.dashboard-card .card-title {
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  display: flex;
  align-items: center;
}

.dashboard-card .card-body {
  padding: 1.5rem;
  flex: 1;
}

/* Chart Container - Fixed height */
.chart-container {
  display: flex;
  flex-direction: column;
  height: 300px; /* Fixed height for chart area */
}

.comparison-chart {
  flex: 1;
  min-height: 200px;
  display: flex;
  align-items: flex-end;
  margin-bottom: 1rem;
}

.chart-bars-container {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  width: 100%;
  height: 100%;
}

.chart-column-group {
  display: flex;
  justify-content: center;
  width: 60px;
  height: 100%;
}

.chart-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 40px;
  height: 100%;
}

.bars-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  height: 180px; /* Fixed height for bars */
  margin-bottom: 0.5rem;
}

.bar {
  width: 100%;
  border-radius: 6px 6px 0 0;
  margin-bottom: 4px;
  transition: height 0.3s ease;
  min-height: 4px;
}

.revenue-bar {
  background: linear-gradient(180deg, #10b981, #059669);
}

.expense-bar {
  background: linear-gradient(180deg, #f59e0b, #d97706);
}

.profit-bar {
  background: linear-gradient(180deg, #3b82f6, #2563eb);
}

.column-label {
  font-size: 0.75rem;
  font-weight: 500;
  color: #64748b;
  text-align: center;
  width: 100%;
}

/* Chart Legend */
.chart-legend {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #64748b;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.revenue-dot {
  background: #10b981;
}
.expense-dot {
  background: #f59e0b;
}
.profit-dot {
  background: #3b82f6;
}

/* Expense Breakdown */
.expense-breakdown {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.expense-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.expense-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.expense-category {
  font-size: 0.9rem;
  font-weight: 500;
  color: #1e293b;
}

.expense-percentage {
  font-size: 0.9rem;
  font-weight: 600;
  color: #64748b;
}

.progress-bar-container {
  height: 8px;
  background: #f1f5f9;
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.bg-salaries {
  background: linear-gradient(90deg, #10b981, #059669);
}
.bg-operations {
  background: linear-gradient(90deg, #f59e0b, #d97706);
}
.bg-marketing {
  background: linear-gradient(90deg, #3b82f6, #2563eb);
}
.bg-tech {
  background: linear-gradient(90deg, #8b5cf6, #7c3aed);
}
.bg-admin {
  background: linear-gradient(90deg, #64748b, #475569);
}

/* Transactions List */
.transactions-list {
  display: flex;
  flex-direction: column;
}

.transaction-item {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  transition: background 0.2s;
}

.transaction-item:hover {
  background: #f8fafc;
}

.transaction-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  color: white;
}

.transaction-icon.revenue {
  background: linear-gradient(135deg, #10b981, #059669);
}
.transaction-icon.tech {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
}
.transaction-icon.salary {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}
.transaction-icon.marketing {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.transaction-icon.admin {
  background: linear-gradient(135deg, #64748b, #475569);
}

.transaction-details {
  flex: 1;
}

.transaction-title {
  font-size: 0.95rem;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 0.25rem;
}

.transaction-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.transaction-category {
  font-size: 0.75rem;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-weight: 500;
}

.category-revenue {
  background: #e6f7e6;
  color: #10b981;
}
.category-tech {
  background: #e6f0ff;
  color: #3b82f6;
}
.category-salary {
  background: #f0e6ff;
  color: #8b5cf6;
}
.category-marketing {
  background: #fff3e0;
  color: #f59e0b;
}
.category-admin {
  background: #f0f2f5;
  color: #64748b;
}

.transaction-date {
  font-size: 0.75rem;
  color: #94a3b8;
}

/* Invoices List */
.invoices-list {
  display: flex;
  flex-direction: column;
}

.invoice-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  transition: background 0.2s;
}

.invoice-item:hover {
  background: #f8fafc;
}

.invoice-info {
  flex: 1;
}

.invoice-client {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.25rem;
}

.invoice-due {
  font-size: 0.85rem;
  color: #64748b;
}

.invoice-chart {
  width: 100px;
}

.mini-chart {
  height: 6px;
  background: #f1f5f9;
  border-radius: 3px;
  overflow: hidden;
}

.mini-chart .chart-bar {
  height: 100%;
  border-radius: 3px;
}

.chart-primary {
  background: linear-gradient(90deg, #3b82f6, #2563eb);
}
.chart-success {
  background: linear-gradient(90deg, #10b981, #059669);
}
.chart-warning {
  background: linear-gradient(90deg, #f59e0b, #d97706);
}
.chart-info {
  background: linear-gradient(90deg, #8b5cf6, #7c3aed);
}

/* Cash Flow Card */
.cashflow-card .card-body {
  padding: 1rem 1.5rem;
}

.cashflow-metrics {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.cashflow-metric {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.metric-label {
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 500;
}

.metric-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
}

/* Quick Stats Cards */
.quick-stat-card {
  background: white;
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
  transition: all 0.2s;
  height: 100%;
}

.quick-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.04);
}

.quick-stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.bg-primary-light {
  background: linear-gradient(135deg, #eef2ff 0%, #ffffff 100%);
  color: #4f46e5;
}
.bg-success-light {
  background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
  color: #10b981;
}
.bg-warning-light {
  background: linear-gradient(135deg, #fef9e7 0%, #ffffff 100%);
  color: #f59e0b;
}
.bg-danger-light {
  background: linear-gradient(135deg, #fef2f2 0%, #ffffff 100%);
  color: #ef4444;
}

.quick-stat-content {
  flex: 1;
}

.quick-stat-label {
  font-size: 0.75rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  font-weight: 600;
  display: block;
  margin-bottom: 0.25rem;
}

.quick-stat-value {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e293b;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }

  .stats-card {
    padding: 1.25rem;
  }

  .stats-value {
    font-size: 1.5rem;
  }

  .chart-bars-container {
    gap: 1rem;
  }

  .chart-column-group {
    width: 40px;
  }

  .cashflow-metrics {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .quick-stat-card {
    padding: 1rem;
  }
}

/* Badge Styles */
.badge {
  font-weight: 500;
  font-size: 0.7rem;
  padding: 0.3rem 0.6rem;
  border-radius: 30px;
}
</style>