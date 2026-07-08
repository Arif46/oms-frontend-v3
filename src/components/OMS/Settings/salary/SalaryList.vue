<template>
  <section class="employee-salary-page">
    <main-layout>
      <div class="container-fluid px-4 wait_me_list_data">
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
                  Employee Salary List
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Page Header -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
          <div class="card-header bg-gradient-primary text-white px-4 py-4 border-0">
            <div class="row align-items-center">
              <div class="col-lg-7 col-md-6">
                <div class="d-flex align-items-center gap-3">
                  <div class="bg-white bg-opacity-25 rounded-circle d-flex justify-content-center align-items-center" style="width:52px; height:52px;">
                    <i class="bx bx-user-voice fs-2 text-info"></i>
                  </div>
                  <div>
                    <h3 class="fw-bold mb-1 text-info" style="font-size: 1.25rem; letter-spacing: 0.5px;">
                      Employee Salary List
                    </h3>
                    <div class="text-info-50 fw-semibold small">
                      Detailed view of employee salary, payments, dues & adjustments
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-5 col-md-6 mt-3 mt-md-0 text-end d-flex justify-content-md-end align-items-center gap-2">
                <button class="btn btn-info px-4 py-2 rounded-pill fw-semibold text-white" @click="printReport">
                  <i class="bx bx-printer me-2"></i>Print
                </button>
                <!-- Example advanced actions -->
                <!--
                <button class="btn btn-outline-light px-4 py-2 rounded-pill fw-semibold" @click="exportData">
                  <i class="bx bx-export me-2"></i>Export
                </button>
                -->
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Cards -->
        <div class="row g-3 mb-4" v-if="total_d">
          <div class="col-md-3">
            <div class="summary-card card border-0 shadow-sm rounded-4 p-3">
              <div class="d-flex align-items-center">
                <div class="summary-icon bg-primary rounded-3 p-3 me-3">
                  <i class="bx bx-calendar text-white fs-4"></i>
                </div>
                <div>
                  <span class="text-muted small text-uppercase">Period</span>
                  <h5 class="mb-0 fw-bold">{{ (total_d.month) }} {{ total_d.year }}</h5>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="summary-card card border-0 shadow-sm rounded-4 p-3">
              <div class="d-flex align-items-center">
                <div class="summary-icon bg-success rounded-3 p-3 me-3">
                  <i class="bx bx-dollar-circle text-white fs-4"></i>
                </div>
                <div>
                  <span class="text-muted small text-uppercase">Total Payable</span>
                  <h5 class="mb-0 fw-bold text-success">{{ formatCurrency(total_d.totalPayableAmount) }}</h5>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="summary-card card border-0 shadow-sm rounded-4 p-3">
              <div class="d-flex align-items-center">
                <div class="summary-icon bg-info rounded-3 p-3 me-3">
                  <i class="bx bx-credit-card text-white fs-4"></i>
                </div>
                <div>
                  <span class="text-muted small text-uppercase">Total Paid</span>
                  <h5 class="mb-0 fw-bold text-info">{{ formatCurrency(total_d.totalPaidAmount) }}</h5>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="summary-card card border-0 shadow-sm rounded-4 p-3">
              <div class="d-flex align-items-center">
                <div class="summary-icon bg-warning rounded-3 p-3 me-3">
                  <i class="bx bx-time text-white fs-4"></i>
                </div>
                <div>
                  <span class="text-muted small text-uppercase">Total Due</span>
                  <h5 class="mb-0 fw-bold text-warning">{{ formatCurrency(total_d.totalDue) }}</h5>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
          <!-- Filters -->
          <div class="card-header bg-white border-0 p-4">
            <div class="row g-3">
              <div class="col-md-4">
                <div class="input-group">
                  <span class="input-group-text bg-light border-0">
                    <i class="bx bx-search"></i>
                  </span>
                  <input 
                    type="text" 
                    class="form-control bg-light border-0" 
                    placeholder="Search employee..."
                    v-model="search.employee"
                    @input="filterEmployees"
                  >
                </div>
              </div>
              <div class="col-md-3">
                <div class="input-group">
                  <span class="input-group-text bg-light border-0">
                    <i class="bx bx-check-shield"></i>
                  </span>
                  <select class="form-select bg-light border-0" v-model="search.status">
                    <option value="">All Status</option>
                    <option value="Paid">Paid</option>
                    <option value="Due">Due</option>
                    <option value="Partial-paid">Partial</option>
                  </select>
                </div>
              </div>
              <!-- <div class="col-md-2">
                <select class="form-select bg-light border-0" v-model="search.department">
                  <option value="">All Departments</option>
                </select>
              </div> -->
              <div class="col-md-5 text-end">
                <button class="btn btn-primary me-2" @click="applyFilters">
                  <i class="bx bx-filter-alt me-2"></i>Apply Filters
                </button>
                <button class="btn btn-outline-secondary" @click="resetFilters">
                  <i class="bx bx-reset me-2"></i>Reset
                </button>
              </div>
            </div>
          </div>

          <!-- Table -->
          <div class="table-responsive wait_me_list_data">
            <table class="table table-hover align-middle mb-0">
              <thead class="bg-light">
                <tr>
                  <th class="ps-4" width="50">#</th>
                  <th>Employee</th>
                  <!-- <th>Period</th> -->
                  <th class="text-end">Salary</th>
                  <th class="text-center">Extras/Penalty</th>
                  <th class="text-end">Tax</th>
                  <th class="text-end">Payable</th>
                  <th class="text-end">Paid</th>
                  <th class="text-end">Due</th>
                  <th>Status</th>
                  <th class="text-center" width="150">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in filteredListData" :key="item.id">
                  <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                  <td>
                    <div class="d-flex align-items-center">
                      <div class="employee-avatar me-2">
                        <span class="avatar-initial rounded-circle bg-primary text-white">
                          {{ getInitials(item.employee) }}
                        </span>
                      </div>
                      <div>
                        <span class="fw-semibold" style="font-size: 14px;">
                          {{ item.employee.first_name }} {{ item.employee.last_name }}
                        </span>
                        <br>
                        <small class="text-muted">{{ item.employee.employee_code || 'N/A' }}</small>
                      </div>
                    </div>
                  </td>
                  <!-- <td>
                    <span class="badge bg-light text-dark">
                      {{ (item.month) }} {{ item.year }}
                    </span>
                  </td> -->
                  <td class="text-end fw-semibold">{{ formatCurrency(item.amount) }}</td>
                  <td class="text-center">
                    <!-- Bonus -->
                    <span 
                      v-if="item.extra_amount && item.extra_amount > 0"
                      class="badge d-inline-flex align-items-center me-1"
                      :style="{ backgroundColor: '#E8F6EF', color: '#1FC19C', border: '1px solid #1FC19C' }"
                      :title="'Bonus: ' + formatCurrency(item.extra_amount)"
                    >
                      <i class="bx bx-plus-circle me-1" style="color: #27c26c;"></i>
                      <span>{{ formatCurrency(item.extra_amount) }}</span>
                    </span>
                    <!-- Penalty -->
                    <span 
                      v-if="item.penalties_amount && item.penalties_amount > 0"
                      class="badge d-inline-flex align-items-center"
                      :style="{ backgroundColor: '#FFE9E6', color: '#D83A52', border: '1px solid #D83A52' }"
                      :title="'Penalty: ' + formatCurrency(item.penalties_amount)"
                    >
                      <i class="bx bx-minus-circle me-1" style="color: #D83A52;"></i>
                      <span>{{ formatCurrency(item.penalties_amount) }}</span>
                    </span>
                    <span 
                      v-if="(!item.extra_amount || item.extra_amount <= 0) && (!item.penalties_amount || item.penalties_amount <= 0)" 
                      class="text-muted">-</span>
                  </td>
                  <td class="text-end">
                    {{ taxDeduction(item.tax_deduction) }}
                  </td>
                  
                  <!-- Payable (Editable) -->
                  <td class="text-end">
                    <div v-if="editId === item.id" class="editable-input">
                      <input
                        type="number"
                        step="0.01"
                        class="form-control form-control-sm text-end"
                        v-model.number="draft.payable"
                        @keydown.enter="saveRow(item)"
                        @keydown.esc="cancelEdit"
                      >
                    </div>
                    <span v-else class="fw-semibold">{{ n2(item.payable_amount || 0) }}</span>
                  </td>
                  
                  <!-- Paid (Editable) -->
                  <td class="text-end">
                    <div v-if="editId === item.id" class="editable-input">
                      <input
                        type="number"
                        step="0.01"
                        class="form-control form-control-sm text-end"
                        v-model.number="draft.paid"
                        @keydown.enter="saveRow(item)"
                        @keydown.esc="cancelEdit"
                      >
                    </div>
                    <span v-else class="text-success fw-semibold">{{ n2(item.total_paid || 0) }}</span>
                  </td>
                  
                  <!-- Due -->
                  <td class="text-end">
                    <span v-if="editId === item.id" class="fw-semibold">
                      {{ n2(Math.max((draft.payable || 0) - (draft.paid || 0), 0)) }}
                    </span>
                    <span v-else :class="dueClass(item.payable_amount, item.total_paid)" class="fw-semibold">
                      {{ totalDue(item.payable_amount, item.total_paid) }}
                    </span>
                  </td>
                  
                  <!-- Status -->
                  <td>
                    <span class="status-badge text-white" :class="getStatusClass(item.payment_status)">
                      {{ item.payment_status }}
                    </span>
                  </td>
                  
                  <!-- Actions -->
                  <td class="text-center">
                    <div class="d-flex justify-content-center gap-2">
                      <!-- View Details -->
                      <button 
                        v-if="item.type !== 2"
                        class="btn btn-outline-primary btn-sm px-2 py-1 rounded-pill"
                        @click="openSalaryModal(item.id, item.employee_id, item.payment_status)"
                        title="View Details">
                        <i class="bx bx-show me-0"></i>
                      </button>

                      <button 
                        v-if="item.type == 2"
                        class="btn btn-outline-primary btn-sm px-2 py-1 rounded-pill"
                        @click="openFestiveSalaryModal(item.id, item.employee_id, item.payment_status, item.payable_amount)"
                        title="View Details">
                        <i class="bx bx-show me-0"></i>
                      </button>

                      <!-- Edit / Save / Cancel -->
                      <button 
                        v-if="editId !== item.id"
                        class="btn btn-outline-info btn-sm px-2 py-1 rounded-pill"
                        @click="startEdit(item)"
                        title="Edit">
                        <i class="bx bx-edit me-0"></i>
                      </button>
                      <template v-else>
                        <button 
                          class="btn btn-outline-success btn-sm px-2 py-1 rounded-pill"
                          @click="saveRow(item)"
                          title="Save">
                          <i class="bx bx-check me-0"></i>
                        </button>
                        <button 
                          class="btn btn-outline-danger btn-sm px-2 py-1 rounded-pill"
                          @click="cancelEdit"
                          title="Cancel">
                          <i class="bx bx-x me-0"></i>
                        </button>
                      </template>

                      <!-- Delete -->
                      <button 
                        class="btn btn-outline-danger btn-sm px-2 py-1 rounded-pill"
                        @click="deleteRow(item)"
                        title="Delete">
                        <i class="bx bx-trash me-0"></i>
                      </button>

                      <!-- Penalty & Bonus -->
                      <router-link 
                        v-if="item.type !== 2"
                        :to="`/settings/penalty-bonus/${item.employee_id}/${item.month}/${item.year}`"
                        class="btn btn-outline-warning btn-sm px-2 py-1 rounded-pill"
                        :class="{ disabled: editId === item.id }"
                        title="Penalty & Bonus">
                        <i class="bx bx-git-branch me-0"></i>
                      </router-link>
                    </div>
                  </td>
                </tr>
                
                <!-- Empty State -->
                <tr v-if="listData && listData.length === 0">
                  <td colspan="11" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bx bx-data fs-1 text-muted mb-3"></i>
                      <h5 class="text-muted">No Salary Records Found</h5>
                      <p class="text-muted small">No employee salary records for this period.</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main-layout>

    <!-- Salary Details Modal -->
    <b-modal size="lg" ref="salaryModel" hide-footer centered class="salary-modal wait_me_list_data">
      <template #modal-title>
        <div class="d-flex align-items-center">
          <div class="modal-avatar me-3">
            <span class="avatar-initial rounded-circle bg-primary text-white">
              {{ getInitials(employee) }}
            </span>
          </div>
          <div>
            <h5 class="mb-0 fw-bold">Salary Details</h5>
            <p class="text-muted small mb-0">{{ employee.first_name }} {{ employee.last_name }}</p>
          </div>
        </div>
      </template>

      <div class="modal-body p-4 wait_me_list_data">
        <!-- Employee Info Cards -->
        <div class="row g-3 mb-4">
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-id-card fs-4 text-primary me-3"></i>
                <div>
                  <small class="text-muted d-block">Employee ID</small>
                  <span class="fw-semibold">{{ employee.employee_code || 'N/A' }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-calendar fs-4 text-success me-3"></i>
                <div>
                  <small class="text-muted d-block">Joining Date</small>
                  <span class="fw-semibold">{{ dateFormate(employee.joining_date) }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-briefcase fs-4 text-info me-3"></i>
                <div>
                  <small class="text-muted d-block">Designation</small>
                  <span class="fw-semibold">{{ cn(employee, 'designation.name', '') }}</span>
                  
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-star fs-4 text-warning me-3"></i>
                <div>
                  <small class="text-muted d-block">Grade</small>
                  <span class="fw-semibold">{{ grade.name || 'N/A' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Salary Breakdown Table -->
        <h6 class="fw-semibold mb-3">Salary Breakdown</h6>
        <div class="table-responsive">
          <table class="table table-bordered">
            <thead class="table-light">
              <tr style="color: white;">
                <th style="color: white;">#</th>
                <th style="color: white;">Payroll Head</th>
                <th style="color: white;" class="text-end">Amount</th>
                <th style="color: white;" class="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in payrollList" :key="index">
                <td>{{ index + 1 }}</td>
                <td>{{ item.payroll_head_name }}</td>
                <td class="text-end" style="width: 220px;">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    class="form-control form-control-sm text-end"
                    v-model.number="item.amount"
                    @input="item._edited = true; recalculatePayrollTotal()"
                  >
                </td>
                <td class="text-end">
                  <button
                    class="btn btn-sm btn-primary"
                    @click="savePayrollBreakdown"
                    :disabled="!item._edited"
                  >
                    <i class="bx bx-save me-2"></i>Update
                  </button>
                </td>
              </tr>
              <tr v-if="!payrollList.length">
                <td colspan="3" class="text-center py-3">No payroll items found</td>
              </tr>
            </tbody>
            <tfoot>
              <tr class="table-light">
                <th colspan="2">Total Salary</th>
                <th class="text-end">{{ formatCurrency(totalAmount) }}</th>
                <th class="text-end"></th>
              </tr>
            </tfoot>
          </table>
        </div>
        <!-- Adjustments -->
        <h6 class="fw-semibold mb-3 mt-4">Adjustments</h6>
        <div class="row g-3">
          <div class="col-md-4">
            <label class="form-label small">Add (Bonus)</label>
            <input type="number" v-model="form.add_amount" class="form-control" 
                   @input="calculatePayableAmount" placeholder="0.00">
            <input type="text" v-model="form.add_remarks" class="form-control mt-2" 
                   placeholder="Remarks">
          </div>
          <div class="col-md-4">
            <label class="form-label small">Penalty</label>
            <input type="number" v-model="form.penalty_amount" class="form-control" 
                   @input="calculatePayableAmount" placeholder="0.00">
            <input type="text" v-model="form.penalty_remarks" class="form-control mt-2" 
                   placeholder="Remarks">
          </div>
          <div class="col-md-4">
            <label class="form-label small">Tax Deduction</label>
            <input type="number" v-model="form.tax_amount" class="form-control" 
                   @input="calculatePayableAmount" placeholder="0.00">
            <div class="mt-3">
              <button class="btn btn-sm btn-primary" @click="saveAdjustments">
                <i class="bx bx-save me-2"></i>Save
              </button>
            </div>
          </div>
        </div>
        <!-- Payable Summary -->
        <div class="summary-box bg-light p-3 rounded-3 mt-4">
          <div class="row">
            <div class="col-md-4">
              <small class="text-muted d-block">Partial Paid</small>
              <span class="fw-bold text-info">{{ formatCurrency(partialPaid) }}</span>
            </div>
            <div class="col-md-4">
              <small class="text-muted d-block">Payable Amount</small>
              <span class="fw-bold text-primary fs-5">{{ formatCurrency(payableAmount) }}</span>
            </div>
            <div class="col-md-4 text-end">
              <button v-if="paymentStatus === 'Due' || paymentStatus === 'Partial-paid'" 
                  class="btn btn-success" @click="addPaymentShowNow">
                <i class="bx bx-money me-2"></i>Pay Now
              </button>
              <button v-else class="btn btn-info" @click="viewPaymentHistory">
                <i class="bx bx-history me-2"></i>History
              </button>
            </div>
          </div>
        </div>

        <!-- Payment Form -->
        <div v-if="add_payment_show" class="payment-form mt-4 p-3 border rounded-3 wait_me_list_data">
          <h6 class="fw-semibold mb-3">Make Payment</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Amount</label>
              <input type="number" id="amount" v-model="form.pay_amount" class="form-control">
            </div>
            <div class="col-md-6">
              <label class="form-label">Payment From</label>
              <treeselect v-model="form.payment_from" :options="accountHeadType" 
                         placeholder="Select Account" />
            </div>
            <div class="col-12">
              <label class="form-label">Remarks</label>
              <input type="text" v-model="form.pay_remarks" class="form-control" 
                     placeholder="Payment remarks">
            </div>
            <div class="col-12">
              <label class="form-label">Attachment</label>
              <input type="file" class="form-control" @change="getAttachments" 
                     accept="image/*, .pdf">
            </div>
            <div class="col-12 text-end">
              <button class="btn btn-primary" @click="paymentPaid">
                <i class="bx bx-check-circle me-2"></i>Confirm Payment
              </button>
            </div>
          </div>
        </div>

        <!-- Payment History -->
        <div v-if="payment_history_show" class="payment-history mt-4">
          <h6 class="fw-semibold mb-3">Payment History</h6>
          <div class="table-responsive">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Remarks</th>
                  <th class="text-end">Amount</th>
                  <th>Attachment</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in payment_history" :key="index">
                  <td>{{ dateFormate(item.created_at) }}</td>
                  <td>{{ item.remarks || '-' }}</td>
                  <td class="text-end fw-semibold">{{ formatCurrency(item.amount) }}</td>
                  <td>
                    <a :href="item.image_url" target="_blank" v-if="item.image_url">
                      <i class="bx bx-file fs-5"></i>
                    </a>
                    <span v-else>-</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </b-modal>


      <!-- Festive Salary Details Modal -->
    <b-modal size="lg" ref="festiveSalaryModel" hide-footer centered class="salary-modal wait_me_list_data">
      <template #modal-title>
        <div class="d-flex align-items-center">
          <div class="modal-avatar me-3">
            <span class="avatar-initial rounded-circle bg-primary text-white">
              {{ getInitials(employee) }}
            </span>
          </div>
          <div>
            <h5 class="mb-0 fw-bold">Salary Details</h5>
            <p class="text-muted small mb-0">{{ employee.first_name }} {{ employee.last_name }}</p>
          </div>
        </div>
      </template>

      <div class="modal-body p-4 wait_me_list_data">
        <!-- Employee Info Cards -->
        <div class="row g-3 mb-4">
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-id-card fs-4 text-primary me-3"></i>
                <div>
                  <small class="text-muted d-block">Employee ID</small>
                  <span class="fw-semibold">{{ employee.employee_code || 'N/A' }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-calendar fs-4 text-success me-3"></i>
                <div>
                  <small class="text-muted d-block">Joining Date</small>
                  <span class="fw-semibold">{{ dateFormate(employee.joining_date) }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-briefcase fs-4 text-info me-3"></i>
                <div>
                  <small class="text-muted d-block">Designation</small>
                  <span class="fw-semibold">{{ cn(employee, 'designation.name', '') }}</span>
                  
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-card bg-light p-3 rounded-3">
              <div class="d-flex align-items-center">
                <i class="bx bx-star fs-4 text-warning me-3"></i>
                <div>
                  <small class="text-muted d-block">Grade</small>
                  <span class="fw-semibold">{{ grade.name || 'N/A' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Payment Form -->
        <div class="payment-form mt-4 p-3 border rounded-3 wait_me_list_data">
          <h6 class="fw-semibold mb-3">Make Payment</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Amount</label>
              <input type="number" id="amount" v-model="form.pay_amount" class="form-control">
            </div>
            <div class="col-md-6">
              <label class="form-label">Payment From</label>
              <treeselect v-model="form.payment_from" :options="accountHeadType" 
                         placeholder="Select Account" />
            </div>
            <div class="col-12">
              <label class="form-label">Remarks</label>
              <input type="text" v-model="form.pay_remarks" class="form-control" 
                     placeholder="Payment remarks">
            </div>
            <div class="col-12">
              <label class="form-label">Attachment</label>
              <input type="file" class="form-control" @change="getAttachments" 
                     accept="image/*, .pdf">
            </div>
            <div class="col-12 text-end">
              <button class="btn btn-primary" @click="paymentPaid">
                <i class="bx bx-check-circle me-2"></i>Confirm Payment
              </button>
            </div>
          </div>
        </div>

        <!-- Payment History -->
        <div v-if="payment_history_show" class="payment-history mt-4">
          <h6 class="fw-semibold mb-3">Payment History</h6>
          <div class="table-responsive">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Remarks</th>
                  <th class="text-end">Amount</th>
                  <th>Attachment</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in payment_history" :key="index">
                  <td>{{ dateFormate(item.created_at) }}</td>
                  <td>{{ item.remarks || '-' }}</td>
                  <td class="text-end fw-semibold">{{ formatCurrency(item.amount) }}</td>
                  <td>
                    <a :href="item.image_url" target="_blank" v-if="item.image_url">
                      <i class="bx bx-file fs-5"></i>
                    </a>
                    <span v-else>-</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </b-modal>

  </section>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import moment from 'moment';

export default {
  name: "EmployeeSalaryList",
  components: { MainLayout, Treeselect },
  data() {
    return {
      editId: null,
      draft: { payable: 0, paid: 0 },
      listData: [],
      filteredListData: [],
      payment_head: [],
      total_d: null,
      payment_history: [],
      employee: {},
      grade: {},
      payrollList: [],
      attachments: [],
      totalAmount: 0,
      payableAmount: 0,
      partialPaid: 0,
      payment_history_show: false,
      add_payment_show: false,
      paymentStatus: '',
      id: null,
      search: {
        employee: "",
        status: "",
        department: ""
      },
      form: {
        add_remarks: "",
        add_amount: 0,
        penalty_remarks: "",
        penalty_amount: 0,
        tax_amount: 0,
        pay_amount: 0,
        pay_remarks: "",
        id: '',
        payment_from: null
      }
    };
  },
  computed: {
    accountHeadType() {
      return this.payment_head.map(item => ({
        id: item.id,
        label: item.ac_head_title
      })) || [];
    }
  },
  watch: {
    'form.pay_amount'(newValue) {
      const maxAmount = parseFloat(this.payableAmount);
      if (parseFloat(newValue) > maxAmount) {
        this.form.pay_amount = maxAmount;
      }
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
    // formatCurrency(v) { return parseFloat(v || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,'); },
    n2(v) { return parseFloat(v || 0).toFixed(2); },
    getInitials(emp) { return emp ? (emp.first_name.charAt(0) || '') + (emp.last_name.charAt(0) || '') : '?'; },
    getMonthName(m) { return moment().month(m-1).format('MMMM'); },
    dueAmount(payable, paid) { return Math.max((parseFloat(payable)||0) - (parseFloat(paid)||0), 0); },
    totalDue(payable, paid) { return this.n2(this.dueAmount(payable, paid)); },
    dueClass(payable, paid) {
      const due = this.dueAmount(payable, paid);
      if (due <= 0) return 'text-success';
      if (due < (parseFloat(payable)||0)/2) return 'text-warning';
      return 'text-danger';
    },
    getStatusClass(status) {
      return {
        'Paid': 'bg-success',
        'Due': 'bg-danger',
        'Partial-paid': 'bg-warning'
      }[status] || 'bg-secondary';
    },
    taxDeduction(d) { return d ? this.n2(d) : '-'; },
    dateFormate(d) { return d ? moment(d).format('DD MMM YYYY') : '-'; },
    
    filterEmployees() {
      let filtered = [...this.listData];
      if (this.search.employee) {
        const q = this.search.employee.toLowerCase();
        filtered = filtered.filter(i => 
          i.employee.first_name.toLowerCase().includes(q) ||
          i.employee.last_name.toLowerCase().includes(q) ||
          i.employee.employee_code.toLowerCase().includes(q)
        );
      }
      if (this.search.status) {
        filtered = filtered.filter(i => i.payment_status === this.search.status);
      }
      this.filteredListData = filtered;
    },
    resetFilters() { this.search = { employee: '', status: '', department: '' }; this.filteredListData = [...this.listData]; },
    applyFilters() { this.filterEmployees(); },
    exportData() { this.alert('Export feature coming soon', 'info'); },
    printReport() { window.print(); },
    
    startEdit(item) {
      this.editId = item.id;
      this.draft = { payable: Number(item.payable_amount || 0), paid: Number(item.total_paid || 0) };
    },
    cancelEdit() { this.editId = null; this.draft = { payable: 0, paid: 0 }; },
    
    async saveRow(item) {
      let payable = Number(this.draft.payable || 0);
      let paid = Number(this.draft.paid || 0);
      if (payable <= 0) return this.alert('Invalid payable amount', 'error');
      if (paid < 0) return this.alert('Amount cannot be negative', 'error');
      if (paid > payable) paid = payable;
      
      try {
        this.wait_me('.wait_me_list_data');
        const payload = new FormData();
        payload.append('adjust_ayable_mount', payable);
        payload.append('id', item.id);
        payload.append('employeeId', item.employee_id);
        payload.append('adjust_paid_amount', paid);
        
        await this.jq().ajax({
          url: this.base_url + '/api/v1/client/ajax/adjust-employee-payment-paid',
          data: payload, cache: false, contentType: false, processData: false, type: 'POST',
          success: res => {
            this.alert(res.msg);
            this.getListData(this.$route.params.month, this.$route.params.year);
            this.cancelEdit();
          },
          error: xhr => this.alert(this.err_msg(xhr), 'error'),
          complete: () => this.wait_me('.wait_me_list_data', 'hide')
        });
      } catch (e) { this.alert(this.err_msg(e), 'error'); }
    },
    
    deleteRow(item) {
      Swal.fire({
        title: 'Delete Salary Record?',
        text: `Delete salary for ${item.employee.first_name} ${item.employee.last_name}?`,
        icon: 'warning', showCancelButton: true, confirmButtonText: 'Delete', cancelButtonText: 'Cancel',
        customClass: { confirmButton: 'btn btn-danger', cancelButton: 'btn btn-secondary' }
      }).then(r => r.isConfirmed && this.delete_emp_month_salary(item));
    },
    
    async delete_emp_month_salary(item) {
      try {
        let res = await this.jq().post(this.apiUrl('api/v1/client/ajax/delete-employee-salary'), {
          id: item.id, employeeId: item.employee_id, month: item.month, year: item.year
        });
        this.alert(res.msg);
        this.getListData(this.$route.params.month, this.$route.params.year);
      } catch (e) { this.alert(this.err_msg(e), 'error'); }
    },
    
    // calculatePayableAmount() {
    //   const add = parseFloat(this.form.add_amount) || 0;
    //   const penalty = parseFloat(this.form.penalty_amount) || 0;
    //   const tax = parseFloat(this.form.tax_amount) || 0;
    //   this.payableAmount = (parseFloat(this.totalAmount) - parseFloat(this.partialPaid)) + add - penalty - tax;
    // },

    calculatePayableAmount() {
      const total = parseFloat(this.totalAmount) || 0;
      const partial = parseFloat(this.partialPaid) || 0;
      const add = parseFloat(this.form.add_amount) || 0;
      const penalty = parseFloat(this.form.penalty_amount) || 0;
      const tax = parseFloat(this.form.tax_amount) || 0;

      let payable = (total - partial) + add - penalty - tax;

      if (payable < 0) payable = 0;

      this.payableAmount = payable.toFixed(2);
    },
    
    async openSalaryModal(id, employeeId, payment_status) {
      try {
        this.wait_me(".wait_me_list_data");
        
        let type = 1 //monthly salary
        
        let res = await this.jq().get(
          this.apiUrl("api/v1/client/ajax/get-payment-details-with-employee-data"),
          { id, employeeId, type }
        );

        this.employee = res.data.employee;
        this.grade = res.data.grade;

        this.payrollList = (res.data.payrollList || []).map(i => ({
          ...i,
          payroll_head_name: i.payroll_head.name || i.payroll_head_name || "N/A",
          amount: Number(i.amount || 0),
        }));

        this.partialPaid = (res.data.partialPaid || []).reduce((s, i) => {
          return s + parseFloat(i.amount || 0);
        }, 0);

        this.totalAmount = this.payrollList.reduce((s, i) => {
          return s + Number(i.amount || 0);
        }, 0).toFixed(2);

        this.form.add_amount = res.data.epay ? Number(res.data.epay.extra_amount || 0) : 0;
        this.form.add_remarks = res.data.epay ? (res.data.epay.add_remarks || "") : "";
        this.form.penalty_amount = res.data.epay ? Number(res.data.epay.penalties_amount || 0) : 0;
        this.form.penalty_remarks = res.data.epay ? (res.data.epay.penalty_remarks || "") : "";
        this.form.tax_amount = res.data.epay ? Number(res.data.epay.tax_deduction || 0) : 0;

        this.paymentStatus = payment_status;
        this.form.id = id;

        this.calculatePayableAmount();

        this.$refs.salaryModel.show();
      } catch (e) {
        this.alert(this.err_msg(e), "error");
      } finally {
        this.wait_me(".wait_me_list_data", "hide");
      }
    },

    async openFestiveSalaryModal(id, employeeId, payment_status, payable_amount) {
      try {
        this.wait_me(".wait_me_list_data");

        let type = 2 //festive salary

        let res = await this.jq().get(
          this.apiUrl("api/v1/client/ajax/get-payment-details-with-employee-data"),
          { id, employeeId, type }
        );

        this.employee = res.data.employee;
        this.grade = res.data.grade;

        this.payrollList = (res.data.payrollList || []).map(i => ({
          ...i,
          payroll_head_name: i.payroll_head.name || i.payroll_head_name || "N/A",
          amount: Number(i.amount || 0),
        }));

        this.partialPaid = (res.data.partialPaid || []).reduce((s, i) => {
          return s + parseFloat(i.amount || 0);
        }, 0);

        this.totalAmount = this.payrollList.reduce((s, i) => {
          return s + Number(i.amount || 0);
        }, 0).toFixed(2);

        this.form.add_amount = res.data.epay ? Number(res.data.epay.extra_amount || 0) : 0;
        this.form.add_remarks = res.data.epay ? (res.data.epay.add_remarks || "") : "";
        this.form.penalty_amount = res.data.epay ? Number(res.data.epay.penalties_amount || 0) : 0;
        this.form.penalty_remarks = res.data.epay ? (res.data.epay.penalty_remarks || "") : "";
        this.form.tax_amount = res.data.epay ? Number(res.data.epay.tax_deduction || 0) : 0;

        this.paymentStatus = payment_status;
        this.form.id = id;

        this.form.pay_amount = payable_amount

        this.payableAmount = payable_amount

        this.$refs.festiveSalaryModel.show();
      } catch (e) {
        this.alert(this.err_msg(e), "error");
      } finally {
        this.wait_me(".wait_me_list_data", "hide");
      }
    },

    recalculatePayrollTotal() {
      let total = 0;

      this.payrollList = this.payrollList.map(item => {
        const amount = Number(item.amount || 0);
        total += amount;
        return {
          ...item,
          amount
        };
      });

      this.totalAmount = total.toFixed(2);
      this.calculatePayableAmount();
    },

    async savePayrollBreakdown() {
      let ref = this;

      try {
        ref.wait_me(".wait_me_list_data");

        const payload = {
          id: this.form.id,
          employee_id: this.employee.id,
          month: this.$route.params.month,
          year: this.$route.params.year,
          payroll_list: this.payrollList.map(item => ({
            id: item.id,
            payroll_head_id: item.payroll_head_id,
            amount: Number(item.amount || 0),
          })),
          total_amount: Number(this.totalAmount || 0),
        };

        let res = await this.jq().post(
          this.apiUrl("api/v1/client/ajax/update-salary-breakdown"),
          payload
        );

        this.alert(res.msg || "Salary breakdown updated successfully");
        this.getListData(this.$route.params.month, this.$route.params.year);
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },
    
    async viewPaymentHistory() {
      try {
        this.wait_me(".wait_me_list_data");
        let res = await this.jq().get(this.apiUrl("api/v1/client/ajax/get_all_transaction_details"), { id: this.form.id });
        this.payment_history = res.data.data;
        this.payment_history_show = true;
        this.add_payment_show = false;
      } catch (e) { this.alert(this.err_msg(e), 'error'); } 
      finally { this.wait_me(".wait_me_list_data", "hide"); }
    },
    
    addPaymentShowNow() {
      this.form.pay_amount = this.payableAmount;
      this.add_payment_show = true;
      this.payment_history_show = false;
    },
    
    getAttachments(e) { this.attachments = e.target.files ? [{ file: e.target.files[0] }] : []; },

    saveAdjustments: async function() {
      let ref = this;
      try {
        ref.wait_me(".wait_me_list_data");

        const payload = {
          id: this.form.id,
          employee_id: this.employee.id,
          month: this.$route.params.month,
          year: this.$route.params.year,
          add_amount: Number(this.form.add_amount || 0),
          add_remarks: this.form.add_remarks || "",
          penalty_amount: Number(this.form.penalty_amount || 0),
          penalty_remarks: this.form.penalty_remarks || "",
          tax_deduction: Number(this.form.tax_amount || 0),
          payable_amount: Number(this.payableAmount || 0),
        };

        let res = await this.jq().post(
          this.apiUrl("api/v1/client/ajax/update-salary-adjustments"),
          payload
        );

        this.alert(res.msg || "Adjustments updated successfully");
        this.getListData(this.$route.params.month, this.$route.params.year);
        this.paymentStatus = "Due";
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    paymentPaid: function () {
      let ref = this;

      if (!this.form.payment_from) {
        this.alert('Please Fill the Payment form', "error");
        return;
      }

      ref.wait_me(".wait_me_list_data");

      let payload = new FormData();

      if (this.attachments && this.attachments.length > 0) {
        payload.append("file", this.attachments[0].file);
      }

      payload.append("employeeId", this.employee.id || '');
      payload.append("amount", this.form.pay_amount || 0);
      payload.append("remarks", this.form.pay_remarks || '');
      payload.append("id", this.form.id || '');
      payload.append("payable_amount", this.payableAmount || 0);
      payload.append("add_remarks", this.form.add_remarks || '');
      payload.append("add_amount", this.form.add_amount || 0);
      payload.append("penalty_remarks", this.form.penalty_remarks || '');
      payload.append("penalty_amount", this.form.penalty_amount || 0);
      payload.append("tax_amount", this.form.tax_amount || 0);
      payload.append("payment_from", this.form.payment_from || '');

      let jq = ref.jq();

      jq.ajax({
        url: this.base_url + "/api/v1/client/ajax/employee-payment-paid",
        type: "POST",
        data: payload,
        cache: false,
        contentType: false,
        processData: false,

        success: function (res) {
          ref.alert(res.msg, "success");

          ref.getListData(
            ref.$route.params.month,
            ref.$route.params.year
          );

          ref.add_payment_show = false;

          if (ref.$refs.salaryModel) {
            ref.$refs.salaryModel.hide();
          }

          if (ref.$refs.festiveSalaryModel) {
            ref.$refs.festiveSalaryModel.hide();
          }

          ref.wait_me(".wait_me_list_data", "hide");
        },

        error: function (err) {
          ref.alert("Something went wrong", "error");
          ref.wait_me(".wait_me_list_data", "hide");
        }
      });
    },
    
    async getListData(month, year) {
      try {
        this.wait_me(".wait_me_list_data");
        let res = await this.jq().get(this.apiUrl("api/v1/client/ajax/get-payment-list-montly-record-data"), { month, year });
        // Sort the listData by employee name's first character (A-Z)
        this.listData = res.data.data.sort((a, b) => {
          // Make sure first_name exists, fall back to empty string if not
          const nameA = (a.first_name || '').toUpperCase();
          const nameB = (b.first_name || '').toUpperCase();
          if (nameA < nameB) return -1;
          if (nameA > nameB) return 1;
          return 0;
        });
        this.filteredListData = [...this.listData];
        this.payment_head = res.data.payment_head;
        this.total_d = res.data.total;
      } catch (e) { this.alert(this.err_msg(e), "error"); } 
      finally { this.wait_me(".wait_me_list_data", "hide"); }
    },
    
    alert(msg, type = 'success') { Swal.fire({ icon: type, title: msg, showConfirmButton: false, timer: 1500 }); }
  },
  created() { this.setup_urls(); },
  mounted() {
    if (this.$route.params.month && this.$route.params.year)
      this.getListData(this.$route.params.month, this.$route.params.year);
  }
};
</script>

<style scoped>
.employee-salary-page {
  background-color: #f8fafc;
  min-height: 100vh;
  padding: 1.5rem 0;
}

.summary-card {
  transition: transform 0.2s;
}
.summary-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.1) !important;
}

.summary-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.employee-avatar {
  width: 40px;
  height: 40px;
}

.avatar-initial {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.status-badge {
  display: inline-block;
  padding: 0.35rem 0.75rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}
.bg-success { background-color: #d1fae5; color: #065f46; }
.bg-danger { background-color: #fee2e2; color: #991b1b; }
.bg-warning { background-color: #fed7aa; color: #92400e; }
.bg-secondary { background-color: #f1f5f9; color: #475569; }

.action-buttons {
  display: flex;
  gap: 0.25rem;
  justify-content: center;
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s;
}
.btn-icon:hover {
  background-color: #f1f5f9;
  transform: scale(1.1);
}

.editable-input {
  width: 120px;
}

.modal-avatar {
  width: 48px;
  height: 48px;
}

.info-card {
  border: 1px solid #e2e8f0;
}

.empty-state {
  padding: 3rem;
}

@media print {
  .btn, .action-buttons, .breadcrumb { display: none; }
}
</style>