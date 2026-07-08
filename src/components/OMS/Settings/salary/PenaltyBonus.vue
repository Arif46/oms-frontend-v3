<template>
  <section class="penalty-page">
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
                  <router-link to="/settings/payment-receipt" class="text-secondary">
                    Salary
                  </router-link>
                </li>
                <li class="breadcrumb-item">
                  <router-link to="/settings/payment-receipt" class="text-secondary">
                    Payment Receipt
                  </router-link>
                </li>
                <li class="breadcrumb-item active text-primary fw-semibold">
                  Penalty & Bonus
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Page Header -->
        <div class="row mb-4">
          <div class="col-md-8">
            <h2 class="text-dark mb-1 fw-bold"  style="font-size: 1.25rem; letter-spacing: 0.5px;">Penalty & Bonus Management</h2>
            <p class="text-muted">Manage employee penalties and bonuses</p>
          </div>
        </div>

        <!-- Employee Info Card -->
        <div class="row mb-4" v-if="listReport">
          <div class="col-12">
            <div class="employee-info-card card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-4">
                <div class="row align-items-center">
                  <div class="col-md-auto">
                    <div class="employee-avatar-large">
                      <span class="avatar-initial rounded-circle bg-primary text-white">
                        {{ getInitials(listReport.employee) }}
                      </span>
                    </div>
                  </div>
                  <div class="col-md">
                    <h4 class="mb-1 fw-bold">{{ listReport.employee.first_name }} {{ listReport.employee.last_name }}</h4>
                    <div class="d-flex flex-wrap gap-3 mt-2">
                      <span class="badge bg-light text-dark">
                        <i class="bx bx-briefcase me-1"></i>
                        <!-- {{ listReport.employee.designation.name || 'N/A' }} -->
                      </span>
                      <span class="badge bg-light text-dark">
                        <i class="bx bx-calendar me-1"></i>
                        {{ listReport.month }} - {{ listReport.year }}
                      </span>
                      <span class="badge bg-light text-dark">
                        <i class="bx bx-time me-1"></i>
                        Working Days: {{ listReport.working_days || 0 }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row g-4">
          <!-- Left Column - Penalty List -->
          <div class="col-lg-9">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white border-0 p-4">
                <h5 class="mb-0 fw-semibold">
                  <i class="bx bx-list-ul me-2 text-primary"></i>
                  Penalty Records
                </h5>
              </div>
              
              <div class="table-responsive wait_me_list_data">
                <table class="table table-hover align-middle mb-0">
                  <thead class="bg-light">
                    <tr>
                      <th class="ps-4" width="60">#</th>
                      <th>Date</th>
                      <th>Entry Time</th>
                      <th class="text-end">Penalty Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="listData && listData.length > 0" 
                        v-for="(item, index) in listData" :key="index">
                      <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                      <td>
                        <div class="d-flex align-items-center">
                          <i class="bx bx-calendar text-muted me-2"></i>
                          {{ formatDate(item.entry_time) }}
                        </div>
                      </td>
                      <td>
                        <span class="badge bg-light text-dark">
                          <i class="bx bx-time me-1"></i>
                          {{ formatTime(item.entry_time) }}
                        </span>
                      </td>
                      <td class="text-end">
                        <span class="fw-semibold text-danger">{{ formatCurrency(item.penalties_amount) }}</span>
                      </td>
                    </tr>
                    
                    <tr v-else-if="listData && listData.length === 0">
                      <td colspan="4" class="text-center py-5">
                        <div class="empty-state">
                          <i class="bx bx-data fs-1 text-muted mb-3"></i>
                          <h5 class="text-muted">No Penalty Records</h5>
                          <p class="text-muted small">No penalty records found for this employee.</p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Right Column - Approval Form -->
          <div class="col-lg-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top" style="top: 20px;">
              <div class="card-header bg-white border-0 p-4">
                <h5 class="mb-0 fw-semibold">
                  <i class="bx bx-check-circle me-2 text-success"></i>
                  Approval
                </h5>
              </div>
              
              <div class="card-body p-4">
                <div class="total-penalty mb-4 p-3 bg-light rounded-3">
                  <small class="text-muted d-block">Total Penalty Amount</small>
                  <h3 class="text-danger fw-bold mb-0">{{ formatCurrency(formData.penalties_amount) }}</h3>
                </div>

                <div class="form-group mb-4">
                  <label class="form-label fw-semibold">Adjustment Amount</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light border-0">$</span>
                    <input 
                      type="number" 
                      class="form-control bg-light border-0" 
                      v-model="formData.penalties_amount"
                      step="0.01"
                    >
                  </div>
                  <small class="text-muted">You can adjust the penalty amount</small>
                </div>

                <div class="form-group mb-4">
                  <label class="form-label fw-semibold">Remarks (Optional)</label>
                  <textarea 
                    class="form-control bg-light border-0" 
                    rows="3"
                    v-model="formData.details"
                    placeholder="Add remarks..."
                  ></textarea>
                </div>

                <div class="d-grid gap-2">
                  <button 
                    class="btn btn-success py-3"
                    @click="updatedData('approved')"
                  >
                    <i class="bx bx-check-circle me-2"></i>
                    Approve Penalties
                  </button>
                  
                  <button 
                    class="btn btn-outline-danger py-3"
                    @click="updatedData('rejected')"
                  >
                    <i class="bx bx-x-circle me-2"></i>
                    Reject
                  </button>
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
import MainLayout from "../../Partials/MainLayout.vue";
import Swal from "sweetalert2";
import moment from 'moment';

export default {
  name: "PenaltyBonus",
  components: { MainLayout },
  data() {
    return {
      listData: [],
      listReport: '',
      formData: {
        penalties_amount: 0,
        extra_amount: 0,
        id: '',
        status: '',
        details: ''
      }
    };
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
    
    getInitials(emp) {
      if (!emp) return '?';
      return (emp.first_name.charAt(0) || '') + (emp.last_name.charAt(0) || '');
    },
    
    formatDate(entryTime) {
      return entryTime ? moment(entryTime).format('DD MMM YYYY') : '-';
    },
    
    formatTime(entryTime) {
      return entryTime ? moment(entryTime).format('hh:mm A') : '-';
    },

    async updatedData(status) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/store-penalty-bonus-data");
      ref.formData.status = status;
      
      try {
        ref.wait_me(".wait_me_list_data");
        let res = await ref.jq().post(url, ref.formData);
        ref.alert(res.msg);
        await ref.getListData(ref.$route.params.id, ref.$route.params.month, ref.$route.params.year);
        
        // Show success message based on action
        Swal.fire({
          icon: 'success',
          title: status === 'approved' ? 'Penalties Approved!' : 'Penalties Rejected',
          text: `The penalty request has been ${status}.`,
          showConfirmButton: false,
          timer: 2000
        });
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    async getListData(emp_id, month, year) {
      let ref = this;
      const params = { employeeId: emp_id, month, year };
      let url = ref.apiUrl("api/v1/client/ajax/get-penalty-bonus-data");
      
      try {
        ref.wait_me(".wait_me_list_data");
        let res = await ref.jq().get(url, params);
        this.listData = res.data.data;
        this.listReport = res.data.eMonthRecord;
        this.formData.penalties_amount = res.data.totalAmount;
        this.formData.id = res.data.eMonthRecord.id;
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
  
  mounted() {
    if (this.$route.params.id && this.$route.params.month && this.$route.params.year) {
      this.getListData(this.$route.params.id, this.$route.params.month, this.$route.params.year);
    }
  }
};
</script>

<style scoped>
.penalty-page {
  background-color: #f8fafc;
  min-height: 100vh;
  padding: 1.5rem 0;
}

.employee-info-card {
  border-left: 4px solid #4361ee;
}

.employee-avatar-large {
  width: 64px;
  height: 64px;
}

.avatar-initial {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 600;
}

.sticky-top {
  position: sticky;
  top: 20px;
  z-index: 100;
}

.total-penalty {
  text-align: center;
}

.total-penalty h3 {
  font-size: 2rem;
}

.table th {
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  color: #64748b;
}

.table td {
  padding: 1rem 0.75rem;
}

.empty-state {
  padding: 3rem;
}

.badge {
  padding: 0.5rem 1rem;
  font-weight: 500;
}

.btn {
  font-weight: 500;
  transition: all 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

@media (max-width: 992px) {
  .col-lg-3 {
    margin-top: 1rem;
  }
  
  .sticky-top {
    position: static;
  }
}
</style>