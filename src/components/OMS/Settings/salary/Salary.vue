<template>
  <section class="payment-receipt-page">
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
                  <span class="text-secondary">Salary</span>
                </li>
                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                  Payment Receipt
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Page Header -->
        <div class="row mb-4 align-items-center">
          <div class="col-md-8">
            <div class="d-flex flex-column flex-md-row align-items-md-center gap-2">
              <div class="flex-shrink-0 bg-gradient-primary rounded-circle d-flex align-items-center justify-content-center" style="width: 44px; height: 44px;">
                <i class="bx bx-file fs-4 text-info"></i>
              </div>
              <div>
                <h5 class="text-dark fw-bold mb-0" style="font-size: 1.25rem; letter-spacing: 0.5px;">
                  Payment Receipt
                </h5>
                <span class="text-muted small">Manage monthly salary payments and receipts</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistics Cards -->
        <div class="row g-3 mb-4">
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="stat-icon bg-primary bg-opacity-10 rounded-3 p-3 me-3">
                    <i class="bx bx-calendar text-white fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small text-uppercase fw-semibold">Total Months</span>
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
                  <div class="stat-icon bg-success bg-opacity-10 rounded-3 p-3 me-3">
                    <i class="bx bx-dollar-circle text-white fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small text-uppercase fw-semibold">Total Payable</span>
                    <h4 class="mb-0 fw-bold">{{ formatCurrency(totalPayable) }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="stat-icon bg-info bg-opacity-10 rounded-3 p-3 me-3">
                    <i class="bx bx-credit-card text-white fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small text-uppercase fw-semibold">Total Paid</span>
                    <h4 class="mb-0 fw-bold">{{ formatCurrency(totalPaid) }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="stat-icon bg-warning bg-opacity-10 rounded-3 p-3 me-3">
                    <i class="bx bx-time text-white fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small text-uppercase fw-semibold">Total Due</span>
                    <h4 class="mb-0 fw-bold">{{ formatCurrency(totalDue) }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div class="card-header bg-white border-0 p-4">
            <div class="row align-items-center">
              <div class="col-md-6">
                <h5 class="mb-0 fw-semibold">
                  <i class="bx bx-list-ul me-2 text-primary"></i>
                  Monthly Payment Summary
                </h5>
              </div>
              <div class="col-md-6">
                <div class="d-flex justify-content-end gap-2">
                  <div class="input-group" style="max-width: 250px;">
                    <span class="input-group-text bg-light border-0">
                      <i class="bx bx-search"></i>
                    </span>
                    <input 
                      type="text" 
                      class="form-control bg-light border-0" 
                      placeholder="Search by Year, Month"
                      v-model="search.query"
                      @input="filterData"
                    >
                  </div>
                  <!-- <button class="btn btn-outline-secondary" @click="exportData">
                    <i class="bx bx-download"></i>
                  </button> -->
                </div>
              </div>
            </div>
          </div>

          <div class="table-responsive wait_me_list_data">
            <table class="table table-hover align-middle mb-0">
              <thead class="bg-light">
                <tr>
                  <th class="ps-4" width="60">#</th>
                  <th>Year</th>
                  <th>Month</th>
                  <th class="text-end">Payable</th>
                  <th class="text-end">Paid</th>
                  <th class="text-end">Due</th>
                  <th class="text-center" width="120">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredData && filteredData.length > 0" 
                    v-for="(item, index) in filteredData" 
                    :key="index">
                  <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                  <td>
                    <span class="badge bg-light text-dark px-3 py-2">
                      <i class="bx bx-calendar me-1"></i>{{ item.year }}
                    </span>
                  </td>
                  <td>
                    <span class="fw-semibold">{{ getMonthName(item.month) }}</span>
                  </td>
                  <td class="text-end">
                    <span class="text-primary fw-semibold">{{ formatCurrency(item.total_payable_amount) }}</span>
                  </td>
                  <td class="text-end">
                    <span class="text-success fw-semibold">{{ formatCurrency(item.total_paid_amount) }}</span>
                  </td>
                  <td class="text-end">
                    <span :class="dueClass(item.total_payable_amount, item.total_paid_amount)" class="fw-semibold">
                      {{ formatCurrency(dueAmount(item.total_payable_amount, item.total_paid_amount)) }}
                    </span>
                  </td>
                  <td class="text-center">
                    <router-link 
                      :to="`/settings/employee-salary-list/${item.month}/${item.year}`"
                      class="btn btn-sm btn-icon btn-light rounded-circle"
                      title="View Details"
                    >
                      <i class="bx bx-show text-primary"></i>
                    </router-link>
                  </td>
                </tr>
                
                <!-- Empty State -->
                <tr v-else-if="listData && listData.length === 0">
                  <td colspan="7" class="text-center py-5">
                    <div class="empty-state">
                      <img src="/assets/img/empty.svg" alt="Empty" height="120" class="mb-3">
                      <h5 class="text-muted mb-2">No Payment Records Found</h5>
                      <p class="text-muted small mb-0">There are no monthly payment records to display.</p>
                    </div>
                  </td>
                </tr>
                <tr v-else>
                  <td colspan="7" class="text-center py-5">
                    <div class="spinner-border text-primary" role="status">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="text-muted mt-3">Loading payment data...</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          <!-- <div class="card-footer bg-white border-0 py-3 px-4" v-if="listData && listData.length > 0">
            <div class="row align-items-center">
              <div class="col-md-6">
                <p class="small text-muted mb-0">
                  Showing <span class="fw-semibold">1</span> to 
                  <span class="fw-semibold">{{ filteredData.length }}</span> of 
                  <span class="fw-semibold">{{ listData.length }}</span> records
                </p>
              </div>
              <div class="col-md-6">
                <nav aria-label="Page navigation" class="float-end">
                  <ul class="pagination pagination-sm mb-0">
                    <li class="page-item disabled">
                      <a class="page-link" href="#"><i class="bx bx-chevron-left"></i></a>
                    </li>
                    <li class="page-item active"><a class="page-link" href="#">1</a></li>
                    <li class="page-item"><a class="page-link" href="#">2</a></li>
                    <li class="page-item"><a class="page-link" href="#">3</a></li>
                    <li class="page-item">
                      <a class="page-link" href="#"><i class="bx bx-chevron-right"></i></a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div> -->
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Swal from "sweetalert2";

export default {
  name: "PaymentReceipt",
  components: { MainLayout },
  data() {
    return {
      listData: [],
      filteredData: [],
      search: { query: "" },
    };
  },
  computed: {
    totalPayable() {
      return this.listData.reduce((sum, item) => 
        sum + (parseFloat(item.total_payable_amount) || 0), 0);
    },
    totalPaid() {
      return this.listData.reduce((sum, item) => 
        sum + (parseFloat(item.total_paid_amount) || 0), 0);
    },
    totalDue() {
      return this.listData.reduce((sum, item) => {
        const due = this.dueAmount(item.total_payable_amount, item.total_paid_amount);
        return sum + parseFloat(due);
      }, 0);
    }
  },
  methods: {
    // formatCurrency(value) {
    //   if (!value && value !== 0) return '0.00';
    //   return parseFloat(value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    // },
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
    dueAmount(payable, paid) {
      const paya = payable ? parseFloat(payable) : 0;
      const pad = paid ? parseFloat(paid) : 0;
      const payNow = paya - pad;
      return payNow < 0 ? 0 : payNow;
    },
    dueClass(payable, paid) {
      const due = this.dueAmount(payable, paid);
      if (due <= 0) return 'text-success';
      if (due > 0 && due < (parseFloat(payable) / 2)) return 'text-warning';
      return 'text-danger';
    },
    getMonthName(month) {
      const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
      return months[parseInt(month) - 1] || month;
    },
    filterData() {
      if (!this.search.query) {
        this.filteredData = this.listData;
        return;
      }
      const query = this.search.query.toLowerCase();
      this.filteredData = this.listData.filter(item => 
        item.year.toString().includes(query) ||
        this.getMonthName(item.month).toLowerCase().includes(query)
      );
    },
    refreshData() {
      this.getListData();
    },
    exportData() {
      this.alert('Export feature coming soon!', 'info');
    },
    getListData: async function() {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get-payment-list-montly-data");
      let jq = ref.jq();
      try {
        ref.wait_me(".wait_me_list_data");
        let res = await jq.get(url);
        this.listData = res.data.data;
        this.filteredData = [...this.listData];
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },
    alert(msg, type = 'success') {
      Swal.fire({ icon: type, title: msg, showConfirmButton: false, timer: 1500 });
    }
  },
  created() { this.setup_urls(); },
  mounted() { this.getListData(); }
};
</script>

<style scoped>
.payment-receipt-page {
  background-color: #f8fafc;
  min-height: 100vh;
  padding: 1.5rem 0;
}

.stat-icon {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.breadcrumb-item + .breadcrumb-item::before {
  content: "›";
  font-size: 1.2rem;
  line-height: 1;
  color: #6c757d;
}

.table th {
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  color: #64748b;
  padding: 1rem 0.75rem;
}

.table td {
  padding: 1rem 0.75rem;
}

.btn-icon {
  width: 36px;
  height: 36px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-icon:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.empty-state {
  padding: 3rem;
}

.pagination .page-link {
  border: none;
  color: #64748b;
  font-weight: 500;
  padding: 0.5rem 0.75rem;
}

.pagination .page-item.active .page-link {
  background-color: #4361ee;
  color: white;
}

@media (max-width: 768px) {
  .payment-receipt-page {
    padding: 1rem;
  }
}
</style>