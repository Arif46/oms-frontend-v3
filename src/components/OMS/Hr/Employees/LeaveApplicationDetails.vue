<template>
  <section class="leave-details-page">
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
                  <router-link to="/hr/emp/leave-applications" class="text-secondary">
                    Leave Applications
                  </router-link>
                </li>
                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                  Application Details
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Back Button -->
        <div class="row mb-3">
          <div class="col-12">
            <router-link to="/hr/emp/leave-applications" class="btn btn-outline-primary btn-sm rounded-3">
              <i class="bx bx-arrow-back me-1"></i> Back to List
            </router-link>
          </div>
        </div>

        <div class="row g-4 wait-me">
          <!-- Left Column - Employee Information -->
          <div class="col-lg-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top" style="top: 20px;">
              <!-- Profile Header -->
              <div class="profile-header bg-gradient-primary text-white p-4 text-center position-relative">
                <div class="avatar-wrapper mb-3">
                  <div class="avatar avatar-xl bg-white rounded-circle mx-auto d-flex align-items-center justify-content-center" v-if="!cn(info, 'employee.avatar_url', null)">
                    <span class="avatar-initial" style="font-size: 2.5rem; color: #667eea;">
                      {{ cn(info, 'employee.first_name', '').charAt(0) }}{{ cn(info, 'employee.last_name', '').charAt(0) }}
                    </span>
                  </div>
                  <div v-else class="mx-auto" style="width: 100px;">
                    <img :src="info.employee.avatar_url" alt="Avatar" class="rounded-circle" style="width: 100px; height: 100px; object-fit: cover; border: 3px solid white;">
                  </div>
                </div>
                <h5 class="fw-bold mb-1">{{ cn(info, 'employee.first_name', '') }} {{ cn(info, 'employee.last_name', '') }}</h5>
                <span class="badge bg-white text-primary px-3 py-2 rounded-pill">
                  {{ cn(info, 'employee.employee_code', 'N/A') }}
                </span>
              </div>

              <!-- Employee Details -->
              <div class="card-body p-0">
                <div class="employee-details p-4">
                  <div class="detail-section mb-4">
                    <h6 class="section-title fw-semibold mb-3">
                      <i class="bx bx-user-circle me-2 text-primary"></i>Personal Information
                    </h6>
                    <div class="detail-grid">
                      <div class="detail-row">
                        <span class="detail-label">Designation</span>
                        <span class="detail-value">{{ cn(info, 'employee.designation.name', '—') }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">Department</span>
                        <span class="detail-value">{{ cn(info, 'employee.designation.department.name', '—') }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">Email Address</span>
                        <span class="detail-value">{{ cn(info, 'employee.email', '—') }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">Phone Number</span>
                        <span class="detail-value">{{ cn(info, 'employee.phone', '—') }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">Gender</span>
                        <span class="detail-value">
                          <span :class="cn(info, 'employee.gender', '') === 'Male' ? 'text-primary' : 'text-danger'">
                            {{ cn(info, 'employee.gender', '—') }}
                          </span>
                        </span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">Region/Nationality</span>
                        <span class="detail-value">{{ cn(info, 'employee.nationality.name', '—') }}</span>
                      </div>
                    </div>
                  </div>

                  <div class="detail-section mb-4">
                    <h6 class="section-title fw-semibold mb-3">
                      <i class="bx bx-map me-2 text-primary"></i>Address Information
                    </h6>
                    <div class="detail-grid">
                      <div class="detail-row">
                        <span class="detail-label">Present Address</span>
                        <span class="detail-value">{{ formatAddress('present_address') }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="detail-label">Permanent Address</span>
                        <span class="detail-value">{{ formatAddress('permanent_address') }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Middle Column - Leave Application Details -->
          <div class="col-lg-6">
            <!-- Leave Application Card -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
              <div class="card-header bg-white py-3 border-0 d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div class="d-flex align-items-center">
                  <div class="header-icon me-2">
                    <i class="bx bx-calendar-check text-primary fs-4"></i>
                  </div>
                  <div>
                    <h5 class="mb-0 fw-semibold">Leave Application</h5>
                    <small class="text-muted">Application #{{ info.leave_app ? info.leave_app.id : '—' }}</small>
                  </div>
                </div>
                <div class="d-flex gap-2">
                  <button 
                    v-if="info.leave_app && (info.leave_app.hr_approval_status !== 'Approved' || (auth_user.user_type === 'super_admin' || auth_user.user_type === 'system_admin'))"
                    class="btn btn-gradient-primary btn-sm px-3 py-2 rounded-3" 
                    @click="go_to_edit(info.leave_app)"
                  >
                    <i class="bx bx-edit me-1"></i>Edit
                  </button>
                  <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="go_to('/hr/emp/leave-applications')">
                    <i class="bx bx-arrow-back me-1"></i>Back
                  </button>
                  <button 
                    class="btn btn-outline-info btn-sm px-3 py-2 rounded-3" 
                    @click="toggle_act_logs()"
                    v-tooltip="flag.show_act_logs ? 'Hide Activity Logs' : 'Show Activity Logs'"
                  >
                    <i class="bx bx-stopwatch"></i>
                  </button>
                </div>
              </div>

              <div class="card-body p-4">
                <!-- Application Info Grid -->
                <div class="row g-4">
                  <div class="col-md-6">
                    <div class="info-card p-3 rounded-3">
                      <div class="d-flex align-items-center mb-3">
                        <i class="bx bx-building text-primary fs-5 me-2"></i>
                        <span class="fw-semibold">Office Information</span>
                      </div>
                      <div class="info-content">
                        <div class="mb-2">
                          <small class="text-muted d-block">Office</small>
                          <span class="fw-medium">{{ cn(info.leave_app, 'office.name', '—') }}</span>
                        </div>
                        <div v-if="cn(info.leave_app, 'office_shift', null)">
                          <small class="text-muted d-block">Shift</small>
                          <span class="fw-medium">{{ cn(info.leave_app, 'office_shift.shift_name', '') }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <div class="info-card p-3 rounded-3">
                      <div class="d-flex align-items-center mb-3">
                        <i class="bx bx-category text-primary fs-5 me-2"></i>
                        <span class="fw-semibold">Leave Details</span>
                      </div>
                      <div class="info-content">
                        <div class="mb-2">
                          <small class="text-muted d-block">Leave Type</small>
                          <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                            {{ cn(info.leave_app, 'leave_type.name', '—') }}
                          </span>
                        </div>
                        <div class="mb-2">
                          <small class="text-muted d-block">Application Date</small>
                          <span class="fw-medium">{{ info.leave_app ? dDate(info.leave_app.date_of_application) : '—' }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <div class="info-card p-3 rounded-3">
                      <div class="d-flex align-items-center mb-3">
                        <i class="bx bx-calendar text-primary fs-5 me-2"></i>
                        <span class="fw-semibold">Start Date & Time</span>
                      </div>
                      <div class="date-info">
                        <div class="fw-bold text-primary">{{ info.leave_app ? dDate(info.leave_app.start_date) : '—' }}</div>
                        <small class="text-muted">
                          <i class="bx bx-time me-1"></i>{{ info.leave_app ? dTime(info.leave_app.start_date) : '' }}
                        </small>
                      </div>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <div class="info-card p-3 rounded-3">
                      <div class="d-flex align-items-center mb-3">
                        <i class="bx bx-calendar-check text-primary fs-5 me-2"></i>
                        <span class="fw-semibold">End Date & Time</span>
                      </div>
                      <div class="date-info">
                        <div class="fw-bold text-primary">{{ info.leave_app ? dDate(info.leave_app.end_date) : '—' }}</div>
                        <small class="text-muted">
                          <i class="bx bx-time me-1"></i>{{ info.leave_app ? dTime(info.leave_app.end_date) : '' }}
                        </small>
                      </div>
                    </div>
                  </div>

                  <div class="col-md-12">
                    <div class="info-card p-3 rounded-3">
                      <div class="d-flex align-items-center mb-3">
                        <i class="bx bx-time-five text-primary fs-5 me-2"></i>
                        <span class="fw-semibold">Duration</span>
                      </div>
                      <div class="duration-info">
                        <span class="duration-badge">
                          <i class="bx bx-time me-1"></i>
                          <span v-if="cn(info.leave_app, 'start_date', null) && cn(info.leave_app, 'end_date', null)">
                            <span v-if="dDate(info.leave_app.start_date) == dDate(info.leave_app.end_date)">
                              {{ getBetweenHour(info.leave_app.start_date, info.leave_app.end_date) }}
                            </span>
                            <span v-else>{{ dayMonthYearCount(info.leave_app.start_date, info.leave_app.end_date) }}</span>
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div class="col-12" v-if="cn(info.leave_app, 'attachment_url', null)">
                    <div class="info-card p-3 rounded-3">
                      <div class="d-flex align-items-center mb-3">
                        <i class="bx bx-paperclip text-primary fs-5 me-2"></i>
                        <span class="fw-semibold">Attachment</span>
                      </div>
                      <a :href="info.leave_app.attachment_url" target="_blank" class="btn btn-outline-primary btn-sm">
                        <i class="bx bx-download me-1"></i>
                        {{ info.leave_app.attachment_media ? info.leave_app.attachment_media.original_name : 'Download Attachment' }}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Leave Statistics -->
            <!-- Leave Statistics -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
              <div class="card-header bg-white py-3 border-0">
                <h6 class="mb-0 fw-semibold">
                  <i class="bx bx-stats text-primary me-2"></i>Leave Statistics ({{ currentYear }})
                </h6>
              </div>
              <div class="card-body p-4">
                <div class="row g-4">
                  <div class="col-md-5">
                    <div class="text-center">
                      <div class="circular-progress mb-2">
                        <div class="progress-ring">
                          <svg width="140" height="140" viewBox="0 0 140 140">
                            <circle cx="70" cy="70" r="60" fill="none" stroke="#e9ecef" stroke-width="8"/>
                            <circle cx="70" cy="70" r="60" fill="none" stroke="#667eea" 
                                    stroke-width="8" 
                                    :stroke-dasharray="circumference" 
                                    :stroke-dashoffset="progressOffset"
                                    stroke-linecap="round"
                                    transform="rotate(-90 70 70)"/>
                          </svg>
                          <div class="progress-text">
                            <div class="d-flex flex-column align-items-center justify-content-center">
                              <span class="progress-percentage">{{ usedPercentage }}%</span>
                              <span class="progress-label">Used</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-7">
                    <div class="stats-grid">
                      <div class="stat-item d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                        <span class="text-muted">Total Allowance</span>
                        <span class="fw-bold text-primary fs-5">{{ totalAllowance || 0 }} Days</span>
                      </div>
                      <div class="stat-item d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                        <span class="text-muted">Approved Leave</span>
                        <span class="fw-bold text-success fs-5">{{ total_leave || 0 }} Days</span>
                      </div>
                      <div class="stat-item d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                        <span class="text-muted">Pending Leave</span>
                        <span class="fw-bold text-warning fs-5">{{ total_absent || 0 }} Days</span>
                      </div>
                      <div class="stat-item d-flex justify-content-between align-items-center">
                        <span class="text-muted">Available Balance</span>
                        <span class="fw-bold text-info fs-5">{{ availableBalance || 0 }} Days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Leave History Table -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white py-3 border-0 d-flex justify-content-between align-items-center">
                <h6 class="mb-0 fw-semibold">
                  <i class="bx bx-history text-primary me-2"></i>Leave History
                </h6>
                <span class="badge bg-light text-dark">{{ attendance_list ? attendance_list.length : 0 }} records</span>
              </div>
              <div class="card-body p-0">
                <div class="table-responsive">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="bg-light">
                      <tr>
                        <th class="ps-4" width="50">#</th>
                        <th>App. Date</th>
                        <th>Leave Period</th>
                        <th class="text-center">Duration</th>
                        <th>Leave Type</th>
                        <th class="text-center pe-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="attendance_list === null">
                        <td colspan="6" class="text-center py-4">
                          <div class="spinner-border spinner-border-sm text-primary" role="status">
                            <span class="visually-hidden">Loading...</span>
                          </div>
                          <span class="ms-2 text-muted">Loading history...</span>
                        </td>
                      </tr>
                      <tr v-else-if="attendance_list && !attendance_list.length">
                        <td colspan="6" class="text-center py-4">
                          <i class="bx bx-calendar-x fs-4 text-muted mb-2 d-block"></i>
                          <span class="text-muted">No leave history found</span>
                        </td>
                      </tr>
                      <tr v-else v-for="(item, index) in attendance_list" :key="index">
                        <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                        <td>
                          <div class="d-flex flex-column">
                            <span class="fw-medium">{{ dDate(item.date_of_application) }}</span>
                            <small class="text-muted">{{ dTime(item.date_of_application) }}</small>
                          </div>
                        </td>
                        <td>
                          <div class="d-flex flex-column">
                            <span>{{ dDate(item.start_date) }}</span>
                            <small class="text-muted">→</small>
                            <span>{{ dDate(item.end_date) }}</span>
                          </div>
                        </td>
                        <td class="text-center">
                          <span class="duration-badge-small">
                            <span v-if="dDate(item.start_date) == dDate(item.end_date)">
                              {{ getBetweenHour(item.start_date, item.end_date) }}
                            </span>
                            <span v-else>{{ dayMonthYearCount(item.start_date, item.end_date) }}</span>
                          </span>
                        </td>
                        <td>
                          <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                            {{ item.leave_type ? item.leave_type.name : '—' }}
                          </span>
                        </td>
                        <td class="text-center pe-4">
                          <span :class="['status-badge-sm', getStatusClass(item.hr_approval_status)]">
                            {{ item.hr_approval_status || '—' }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column - Approvals & Reason & Activity Logs -->
          <div class="col-lg-3">
            <div class="row g-4 mb-4">
              <!-- Supervisor Approval -->
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                  <div class="card-header bg-white py-3 border-0">
                    <h6 class="mb-0 fw-semibold">
                      <i class="bx bx-user-check text-warning me-2"></i>Supervisor Approval
                    </h6>
                  </div>
                  <div class="card-body p-4">
                    <div class="d-flex align-items-center justify-content-between mb-3">
                      <span :class="['status-badge-lg', getStatusClass(info.leave_app ? info.leave_app.supervisor_approval_status : '')]">
                        <span :class="['status-dot', getStatusDotClass(info.leave_app ? info.leave_app.supervisor_approval_status : '')]"></span>
                        {{ info.leave_app ? info.leave_app.supervisor_approval_status : '—' }}
                      </span>
                      <b-dropdown 
                        :disabled="!has_permission('supervisor_approve_leave_applications')" 
                        v-if="info.leave_app" 
                        :text="'Change Status'"
                        class="approval-dropdown"
                        size="sm"
                        variant="outline-secondary"
                      >
                        <b-dropdown-item v-if="info.leave_app.supervisor_approval_status!='Pending'" @click="change_sv_approval_status('Pending')">Pending</b-dropdown-item>
                        <b-dropdown-item v-if="info.leave_app.supervisor_approval_status!='Approved'" @click="change_sv_approval_status('Approved')">Approved</b-dropdown-item>
                        <b-dropdown-item v-if="info.leave_app.supervisor_approval_status!='Rejected'" @click="change_sv_approval_status('Rejected')">Rejected</b-dropdown-item>
                        <b-dropdown-item v-if="info.leave_app.supervisor_approval_status!='Withdrawn'" @click="change_sv_approval_status('Withdrawn')">Withdrawn</b-dropdown-item>
                      </b-dropdown>
                    </div>
                    
                    <div v-if="cn(info.leave_app, 'supervisor_date_of_approval', null)" class="mb-2">
                      <small class="text-muted d-block">Approval Date</small>
                      <span class="fw-medium">
                        {{ dDate(info.leave_app.supervisor_date_of_approval) }} at {{ dTime(info.leave_app.supervisor_date_of_approval) }}
                      </span>
                    </div>
                    
                    <div v-if="cn(info.leave_app, 'supervisor_remarks', null)" class="mt-2 p-2 bg-light rounded-3">
                      <small class="text-muted d-block">Remarks</small>
                      <span class="fst-italic">"{{ info.leave_app.supervisor_remarks }}"</span>
                    </div>
                  </div>
                </div>

              <!-- HR Approval -->
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                  <div class="card-header bg-white py-3 border-0">
                    <h6 class="mb-0 fw-semibold">
                      <i class="bx bx-user-check text-primary me-2"></i>HR Approval
                    </h6>
                  </div>
                  <div class="card-body p-4">
                    <div class="d-flex align-items-center justify-content-between mb-3">
                      <span :class="['status-badge-lg', getStatusClass(info.leave_app ? info.leave_app.hr_approval_status : '')]">
                        <span :class="['status-dot', getStatusDotClass(info.leave_app ? info.leave_app.hr_approval_status : '')]"></span>
                        {{ info.leave_app ? info.leave_app.hr_approval_status : '—' }}
                      </span>
                      <b-dropdown 
                        :disabled="!has_permission('hr_approve_leave_applications')" 
                        v-if="info.leave_app" 
                        :text="'Change Status'"
                        class="approval-dropdown"
                        size="sm"
                        variant="outline-secondary"
                      >
                        <b-dropdown-item v-if="info.leave_app.hr_approval_status!='Pending'" @click="change_hr_approval_status('Pending')">Pending</b-dropdown-item>
                        <b-dropdown-item v-if="info.leave_app.hr_approval_status!='Approved'" @click="change_hr_approval_status('Approved')">Approved</b-dropdown-item>
                        <b-dropdown-item v-if="info.leave_app.hr_approval_status!='Rejected'" @click="change_hr_approval_status('Rejected')">Rejected</b-dropdown-item>
                        <b-dropdown-item v-if="info.leave_app.hr_approval_status!='Withdrawn'" @click="change_hr_approval_status('Withdrawn')">Withdrawn</b-dropdown-item>
                      </b-dropdown>
                    </div>
                    
                    <div v-if="cn(info.leave_app, 'hr_date_of_approval', null)" class="mb-2">
                      <small class="text-muted d-block">Approval Date</small>
                      <span class="fw-medium">
                        {{ dDate(info.leave_app.hr_date_of_approval) }} at {{ dTime(info.leave_app.hr_date_of_approval) }}
                      </span>
                    </div>
                    
                    <div v-if="cn(info.leave_app, 'hr_remarks', null)" class="mt-2 p-2 bg-light rounded-3">
                      <small class="text-muted d-block">Remarks</small>
                      <span class="fst-italic">"{{ info.leave_app.hr_remarks }}"</span>
                    </div>
                  </div>
                </div>
            </div>

            <!-- Reason for Leave - Activity Log Style -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center">
                  <i class="bx bx-message-rounded-dots text-info fs-5 me-2"></i>
                  <h6 class="mb-0 fw-semibold">Reason for Leave</h6>
                </div>
              </div>
              <div class="card-body p-4">
                <div class="timeline-item p-0">
                  <div class="timeline-badge">
                    <i class="bx bx-comment"></i>
                  </div>
                  <div class="timeline-content">
                    <div class="timeline-header mb-2">
                      <span class="fw-semibold">Employee Statement</span>
                      <small class="text-muted">{{ info.leave_app ? dDate(info.leave_app.date_of_application) : '—' }}</small>
                    </div>
                    <div class="reason-box p-3 rounded-3">
                      <div class="reason-text-wrapper">
                        <i class="bx bx-quote-left quote-start"></i>
                        <p class="mb-0 reason-text">
                          {{ cn(info.leave_app, 'reason_for_leave', 'No reason specified for this leave application.') }}
                        </p>
                        <i class="bx bx-quote-right quote-end"></i>
                      </div>
                    </div>
                    <div class="reason-meta mt-3 pt-2 border-top">
                      <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center">
                          <i class="bx bx-time-five text-muted me-1"></i>
                          <small class="text-muted">Applied on: {{ info.leave_app ? dDateTime(info.leave_app.created_at) : '—' }}</small>
                        </div>
                        <div class="d-flex align-items-center" v-if="info.leave_app && info.leave_app.reason_for_leave">
                          <i class="bx bx-check-circle text-success me-1"></i>
                          <small class="text-success">Provided</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Activity Logs -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden" v-if="flag.show_act_logs">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center justify-content-between">
                  <div class="d-flex align-items-center">
                    <i class="bx bx-stopwatch text-info me-2"></i>
                    <h6 class="mb-0 fw-semibold">Activity Logs</h6>
                  </div>
                  <button class="btn btn-sm btn-link text-muted p-0" @click="toggle_act_logs()">
                    <i class="bx bx-x"></i>
                  </button>
                </div>
              </div>
              <div class="card-body p-0">
                <act-logs ref="activity_logs" v-if="info.leave_app_id" :qstr="act_logs_qstr()" />
              </div>
            </div>
            
            <div class="text-center mt-3" v-if="!flag.show_act_logs">
              <button class="btn btn-outline-info btn-sm rounded-3 w-100" @click="toggle_act_logs()">
                <i class="bx bx-stopwatch me-1"></i> Show Activity Logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import ActLogs from '../../Partials/ActLogs.vue';
import { BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from 'sweetalert2';

export default {
  name: 'LeaveApplicationDetails',
  components: {
    MainLayout, ActLogs,
    BDropdown, BDropdownItem
  },
  data() {
    return {
      info: {
        leave_app_id: null,
        leave_app: null,
        employee: null,
      },
      flag: {
        show_act_logs: true
      },
      list: {
        act_logs: null
      },
      this_year_application: 0,
      attendance_list: [],
      total_leave: 0,
      total_absent: 0,
      total: 0,
      total_leave: 0,
      total_absent: 0,
      total: 0,
      used_percentage: 0,
      totalAllowance: ''
    }
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
    circumference() {
      return 2 * Math.PI * 60;
    },
    progressOffset() {
      const percentage = this.usedPercentage;
      return this.circumference - (percentage / 100) * this.circumference;
    },
    usedPercentage() {
      return this.used_percentage || 0;
    },
    availableBalance() {
      return this.info.leave_app && this.info.leave_app.company ? 
        (this.info.leave_app.company.days - (this.total_leave || 0)) : 0;
    }
  },
  methods: {
    cn(obj, path, defaultValue = '') {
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

    formatAddress(addressType) {
      const addr = this.cn(this.info, `employee.${addressType}`, null);
      if (!addr) return '—';
      const parts = [];
      if (addr.area) parts.push(addr.area.name);
      if (addr.district) parts.push(addr.district.name);
      if (addr.state) parts.push(addr.state.name);
      if (addr.country) parts.push(addr.country.name);
      return parts.length > 0 ? parts.join(', ') : '—';
    },
    
    getStatusClass(status) {
      const classes = {
        'Pending': 'status-pending',
        'Approved': 'status-approved',
        'Rejected': 'status-rejected',
        'Withdrawn': 'status-withdrawn'
      };
      return classes[status] || 'status-default';
    },

    getStatusDotClass(status) {
      const classes = {
        'Pending': 'dot-pending',
        'Approved': 'dot-approved',
        'Rejected': 'dot-rejected',
        'Withdrawn': 'dot-withdrawn'
      };
      return classes[status] || 'dot-default';
    },
    
    set_leave_app_id: function() {
      let ref = this;
      try {
        ref.info.leave_app_id = ref.hash_id(ref.$route.params.id, false)[0];
        if (!ref.info.leave_app_id) throw new Error('Invalid leave application info');
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
        ref.$router.push('/hr/emp/leave-applications');
      }
    },
    
    init_data: async function() {
      if (!this.info.leave_app_id) return;

      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/leave_app_init_data');

      let qstr = {
        leave_app_id: this.info.leave_app_id
      };

      ref.wait_me(".wait-me");

      try {
        let res = await jq.get(url, qstr);
        ref.info.leave_app = res.data.leave_app;
        ref.info.employee = res.data.leave_app.employee;
        ref.this_year_application = res.data.this_year_application;
        ref.attendance_list = res.data.attendance_list;
        ref.total_leave = res.data.total_approved_days || res.data.total_leave || 0;
        ref.total_absent = res.data.total_pending_days || res.data.total_absent || 0;
        ref.total = res.data.total_approved_days + (res.data.total_pending_days || 0);
        ref.used_percentage = res.data.used_percentage || 0;
        ref.totalAllowance = res.data.total_allowance || (ref.info.leave_app && ref.info.leave_app.company ? ref.info.leave_app.company.days : 0);
        
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      } finally {
        ref.wait_me(".wait-me", 'hide');
      }
    },
    
    change_hr_approval_status: function(status) {
      let level = 'Put Remarks';
      let placeholder = 'This is an optional field';
      let html_input = `<p>Are you sure you want to change HR approval status to ${status}?</p><div class="form-group"><label for="usr">${level}:</label><input id="swal_input" type="text" class="form-control" placeholder="${placeholder}"></div>`;

      Swal.fire({
        title: 'Confirmation!',
        html: html_input,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel',
        reverseButtons: true,
        buttonsStyling: false,
        customClass: {
          confirmButton: 'btn btn-sm btn-success ml-3',
          cancelButton: 'btn btn-sm btn-danger'
        },
        preConfirm: () => {
          return [
            document.getElementById('swal_input').value
          ]
        }
      }).then((result) => {
        if (result.isConfirmed) {
          this.update_hr_approval_status(status, result.value[0]);
        }
      });
    },
    
    update_hr_approval_status: async function(status, remarks) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/update_leave_app_hr_approval_status');

      let form_data = {
        leave_app_id: ref.info.leave_app.id,
        status: status,
        remarks: remarks,
      }

      try {
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        ref.init_data();
        if (ref.$refs.activity_logs) {
          ref.$refs.activity_logs.fetch_act_logs();
        }
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    
    change_sv_approval_status: function(status) {
      let level = 'Put Remarks';
      let placeholder = 'This is an optional field';
      let html_input = `<p>Are you sure you want to change Supervisor approval status to ${status}?</p><div class="form-group"><label for="usr">${level}:</label><input id="swal_input" type="text" class="form-control" placeholder="${placeholder}"></div>`;

      Swal.fire({
        title: 'Confirmation!',
        html: html_input,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel',
        reverseButtons: true,
        buttonsStyling: false,
        customClass: {
          confirmButton: 'btn btn-sm btn-success ml-3',
          cancelButton: 'btn btn-sm btn-danger'
        },
        preConfirm: () => {
          return [
            document.getElementById('swal_input').value
          ]
        }
      }).then((result) => {
        if (result.isConfirmed) {
          this.update_sv_approval_status(status, result.value[0]);
        }
      });
    },
    
    toggle_act_logs: function() {
      let ref = this;
      ref.flag.show_act_logs = !ref.flag.show_act_logs;
    },
    
    go_to_edit: function(row) {
      let ref = this;
      let hashed_id = ref.hash_id(row.id);
      ref.$router.push(`/hr/emp/leave-applications/add-edit/${hashed_id}`);
    },
    
    go_to: function(path) {
      this.$router.push(path);
    },
    
    update_sv_approval_status: async function(status, remarks) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl('api/v1/client/ajax/update_leave_app_sv_approval_status');

      let form_data = {
        leave_app_id: ref.info.leave_app.id,
        status: status,
        remarks: remarks,
      }

      try {
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        ref.init_data();
        if (ref.$refs.activity_logs) {
          ref.$refs.activity_logs.fetch_act_logs();
        }
      } catch (error) {
        ref.alert(ref.err_msg(error), 'error');
      }
    },
    
    act_logs_qstr: function() {
      let ref = this;
      return {
        query_type: 'act_logs',
        model: 'App\\Models\\EmpLeaveApplication',
        model_id: ref.info.leave_app_id
      }
    }
  },
  created: function() {
    this.setup_urls();
    this.set_leave_app_id();
  },
  mounted: function() {
    this.init_data();
  }
}
</script>

<style scoped>
.leave-details-page {
  background: linear-gradient(135deg, #f5f7fa 0%, #f8fafc 100%);
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Gradient Background */
.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.btn-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.btn-gradient-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(102, 126, 234, 0.3);
}

/* Avatar */
.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-xl {
  width: 100px !important;
  height: 100px !important;
}

.avatar-initial {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

/* Profile Header */
.profile-header {
  position: relative;
  border-bottom: none;
}

/* Employee Details */
.employee-details {
  background: white;
}

.section-title {
  font-size: 0.8rem;
  color: #334155;
  letter-spacing: 0.3px;
  padding-bottom: 8px;
  border-bottom: 2px solid #eef2f6;
}

.detail-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 8px;
  border-bottom: 1px dashed #f0f2f5;
}

.detail-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.detail-label {
  font-size: 0.7rem;
  color: #94a3b8;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.detail-value {
  font-size: 0.8rem;
  color: #1e293b;
  font-weight: 500;
  text-align: right;
}

/* Status Cards */
.status-overview .status-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #eef2f6;
  transition: all 0.2s ease;
}

.status-overview .status-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

/* Info Cards */
.info-card {
  background: linear-gradient(135deg, #fafcff 0%, #ffffff 100%);
  border: 1px solid #eef2f6;
  transition: all 0.2s ease;
}

.info-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

/* Status Badges */
.status-badge-lg {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1.2rem;
  border-radius: 40px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.status-badge-sm {
  display: inline-flex;
  align-items: center;
  padding: 0.3rem 0.9rem;
  border-radius: 30px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 0.5rem;
}

.status-pending {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  color: #92400e;
}
.dot-pending {
  background-color: #f59e0b;
}

.status-approved {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
}
.dot-approved {
  background-color: #10b981;
}

.status-rejected {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #991b1b;
}
.dot-rejected {
  background-color: #ef4444;
}

.status-withdrawn {
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  color: #475569;
}
.dot-withdrawn {
  background-color: #64748b;
}

/* Duration Badge */
.duration-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.4rem 1rem;
  background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
  border-radius: 40px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #4f46e5;
}

.duration-badge-small {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  background-color: #f1f5f9;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 500;
  color: #475569;
}

/* Circular Progress */
.circular-progress {
  position: relative;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: 140px;
  height: 140px;
}

.progress-ring {
  position: relative;
  width: 100%;
  height: 100%;
}

.progress-ring svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  width: auto;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1.2;
}

.progress-percentage {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
  margin-bottom: 2px;
}

.progress-label {
  font-size: 11px;
  color: #94a3b8;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* Small screen adjustment */
@media (max-width: 768px) {
  .circular-progress {
    width: 110px;
    height: 110px;
  }
  
  .progress-percentage {
    font-size: 22px;
  }
  
  .progress-label {
    font-size: 9px;
  }
}

/* Stats Grid */
.stats-grid .stat-item {
  transition: all 0.2s ease;
}

.stats-grid .stat-item:hover {
  padding-left: 8px;
}

/* Remarks Box */
.remarks-box {
  background: #fff8e7;
  border-left: 3px solid #f59e0b;
  border-radius: 8px;
}

.approval-meta {
  background: #f8fafc;
  border-radius: 10px;
}

/* Timeline / Activity Log Style for Reason */
.timeline-item {
  position: relative;
  display: flex;
  gap: 1rem;
}

.timeline-badge {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.timeline-badge i {
  font-size: 1rem;
  color: #4f46e5;
}

.timeline-content {
  flex: 1;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.reason-box {
  background: linear-gradient(135deg, #fefce8 0%, #fef9c3 50%);
  border-left: 4px solid #eab308;
  transition: all 0.2s ease;
}

.reason-box:hover {
  transform: translateX(4px);
}

.reason-text-wrapper {
  position: relative;
}

.quote-start, .quote-end {
  font-size: 1rem;
  color: #eab308;
  opacity: 0.5;
}

.quote-start {
  margin-right: 0.5rem;
  vertical-align: top;
}

.quote-end {
  margin-left: 0.5rem;
  vertical-align: bottom;
}

.reason-text {
  font-size: 0.85rem;
  line-height: 1.6;
  color: #334155;
  font-style: italic;
  display: inline;
}

.reason-meta {
  border-top-color: #eef2f6 !important;
}

/* Button Styles */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
  font-size: 0.8rem;
  border-radius: 10px !important;
}

.btn-sm {
  padding: 0.45rem 0.9rem;
}

.btn-outline-primary {
  border: 1px solid #667eea;
  color: #667eea;
}

.btn-outline-primary:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.btn-outline-secondary {
  border: 1px solid #dee2e6;
  color: #6c757d;
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
}

.btn-outline-info {
  border: 1px solid #17a2b8;
  color: #17a2b8;
}

.btn-outline-info:hover {
  background: #17a2b8;
  color: white;
  transform: translateY(-2px);
}

/* Approval Dropdown */
.approval-dropdown :deep(.btn) {
  border-radius: 10px !important;
  padding: 0.45rem 1rem;
  width: 100%;
}

/* Table Styles */
.table th {
  font-weight: 600;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #64748b;
  padding: 1rem 0.75rem;
  background-color: #f8fafc;
}

.table td {
  padding: 1rem 0.75rem;
  vertical-align: middle;
  font-size: 0.8rem;
  border-bottom: 1px solid #f1f5f9;
}

/* Card */
.card {
  border-radius: 20px;
  transition: all 0.2s ease;
  background: #ffffff;
  overflow: hidden;
}

.card:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}

/* Sticky */
.sticky-top {
  z-index: 1020;
}

/* Responsive */
@media (max-width: 992px) {
  .sticky-top {
    position: relative;
    top: 0;
  }
  
  .detail-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .detail-value {
    text-align: left;
  }
}

@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }
  
  .table {
    min-width: 700px;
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

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>