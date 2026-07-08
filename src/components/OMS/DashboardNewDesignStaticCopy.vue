<template>
    <section class="modern-dashboard">
      <main-layout>
        <div class="container-fluid px-4">
          <!-- Breadcrumb -->
          <div class="row mb-4">
            <div class="col-12">
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb bg-transparent p-0 mb-0">
                  <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                    <i class="bx bx-home-alt me-1"></i>Dashboard
                  </li>
                </ol>
              </nav>
            </div>
          </div>
  
          <!-- Row 1: Statistics Cards (like the image) -->
          <div class="row g-4 mb-4">
            <!-- Total Employees Card -->
            <div class="col-xl-3 col-md-6">
              <div class="stats-card">
                <div class="stats-icon bg-primary-light">
                  <i class="bx bx-group"></i>
                </div>
                <div class="stats-content">
                  <span class="stats-label">Total Employees</span>
                  <div class="stats-value">{{ attendance_statistics.total || 248 }}</div>
                  <div class="stats-trend positive">
                    <i class="bx bx-up-arrow-alt"></i>
                    <span>+4 from last month</span>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Present Today Card -->
            <div class="col-xl-3 col-md-6">
              <div class="stats-card">
                <div class="stats-icon bg-success-light">
                  <i class="bx bx-check-circle"></i>
                </div>
                <div class="stats-content">
                  <span class="stats-label">Present Today</span>
                  <div class="stats-value">{{ attendance_statistics.attend || 211 }}</div>
                  <div class="stats-trend positive">
                    <i class="bx bx-up-arrow-alt"></i>
                    <span>{{ attendance_statistics.total ? Math.round((attendance_statistics.attend/attendance_statistics.total)*100) : 85 }}% attendance</span>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Home Office Card -->
            <div class="col-xl-3 col-md-6">
              <div class="stats-card">
                <div class="stats-icon bg-warning-light">
                  <i class="bx bx-home"></i>
                </div>
                <div class="stats-content">
                  <span class="stats-label">Home Office</span>
                  <div class="stats-value">{{ attendance_statistics.working_from_home || 24 }}</div>
                  <div class="stats-trend neutral">
                    <i class="bx bx-time"></i>
                    <span>{{ attendance_statistics.late || 8 }} late today</span>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Total Due Card -->
            <div class="col-xl-3 col-md-6">
              <div class="stats-card">
                <div class="stats-icon bg-danger-light">
                  <i class="bx bx-error-circle"></i>
                </div>
                <div class="stats-content">
                  <span class="stats-label">Overall Due</span>
                  <div class="stats-value">৳ {{ formatNumber(total_overall_due || 0) }}</div>
                  <div class="stats-trend negative">
                    <i class="bx bx-down-arrow-alt"></i>
                    <span>{{ attendance_statistics.absent || 12 }} absent today</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <!-- Row 2: Charts and Tables (like the image) -->
          <div class="row g-4 mb-4">
            <!-- Weekly Attendance Chart (Left) -->
            <div class="col-xl-4 col-lg-6">
              <div class="dashboard-card">
                <div class="card-header">
                  <h5 class="card-title">Weekly Attendance</h5>
                  <span class="badge bg-light text-dark">Present vs Absent — This Week</span>
                </div>
                <div class="card-body">
                  <div class="weekly-chart">
                    <div class="chart-bar" v-for="(day, index) in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']" :key="index">
                      <div class="bar-label">{{ day }}</div>
                      <div class="bar-container">
                        <div class="bar present" :style="{ width: getPresentPercentage(day) + '%' }"></div>
                        <div class="bar absent" :style="{ width: getAbsentPercentage(day) + '%' }"></div>
                      </div>
                    </div>
                  </div>
                  <div class="chart-legend mt-3">
                    <span class="legend-item"><span class="legend-dot present-dot"></span> Present</span>
                    <span class="legend-item"><span class="legend-dot absent-dot"></span> Absent</span>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Payroll Trend Chart (Middle) -->
            <div class="col-xl-4 col-lg-6">
              <div class="dashboard-card">
                <div class="card-header">
                  <h5 class="card-title">Payroll Trend</h5>
                  <span class="badge bg-light text-dark">Gross vs Net — Last 6 Months (M ৳)</span>
                </div>
                <div class="card-body">
                  <div class="payroll-chart">
                    <div class="chart-bars">
                      <div class="chart-column" v-for="(month, index) in ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']" :key="index">
                        <div class="column gross" :style="{ height: getGrossHeight(month) + 'px' }"></div>
                        <div class="column net" :style="{ height: getNetHeight(month) + 'px', marginTop: '4px' }"></div>
                        <div class="column-label">{{ month }}</div>
                      </div>
                    </div>
                  </div>
                  <div class="chart-legend mt-3">
                    <span class="legend-item"><span class="legend-dot gross-dot"></span> Gross</span>
                    <span class="legend-item"><span class="legend-dot net-dot"></span> Net</span>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Headcount by Department (Right) -->
            <div class="col-xl-4 col-lg-6">
              <div class="dashboard-card">
                <div class="card-header">
                  <h5 class="card-title">Headcount</h5>
                  <span class="badge bg-light text-dark">By Department</span>
                </div>
                <div class="card-body">
                  <div class="department-list">
                    <div class="department-item" v-for="dept in departmentHeadcount" :key="dept.name">
                      <span class="dept-name">{{ dept.name }}</span>
                      <span class="dept-count">{{ dept.count }}</span>
                      <div class="progress-bar-container">
                        <div class="progress-bar" :style="{ width: (dept.count / maxDeptCount) * 100 + '%' }" :class="dept.color"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <!-- Row 3: Leave Requests and Top Performers (like the image) -->
          <div class="row g-4 mb-4">
            <!-- Leave Requests Card -->
            <div class="col-xl-4 col-lg-6">
              <div class="dashboard-card">
                <div class="card-header">
                  <h5 class="card-title">Leave Requests</h5>
                  <span class="badge bg-light text-dark">Current Period</span>
                </div>
                <div class="card-body p-0">
                  <div class="leave-requests-list">
                    <div class="leave-request-item" v-for="(leave, index) in leaveRequests" :key="index">
                      <div class="employee-avatar">
                        <span class="avatar-initial" :class="leave.avatarClass">{{ leave.initials }}</span>
                      </div>
                      <div class="request-details">
                        <div class="employee-name">{{ leave.name }}</div>
                        <div class="request-meta">
                          <span class="badge bg-light text-dark me-2">{{ leave.type }}</span>
                          <span class="leave-days">{{ leave.days }}</span>
                        </div>
                      </div>
                      <div class="request-status">
                        <span class="status-badge" :class="'status-' + leave.status.toLowerCase()">{{ leave.status }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Top Performers Card -->
            <div class="col-xl-4 col-lg-6">
              <div class="dashboard-card">
                <div class="card-header">
                  <h5 class="card-title">Top Performers</h5>
                  <span class="badge bg-light text-dark">Q1 2024 Rankings</span>
                </div>
                <div class="card-body p-0">
                  <div class="performers-list">
                    <div class="performer-item" v-for="(performer, index) in topPerformers" :key="index">
                      <div class="rank">{{ index + 1 }}</div>
                      <div class="performer-avatar" :class="performer.avatarClass">
                        <span>{{ performer.initials }}</span>
                      </div>
                      <div class="performer-details">
                        <div class="performer-name">{{ performer.name }}</div>
                        <div class="performer-dept">{{ performer.department }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Activity Feed Card -->
            <div class="col-xl-4 col-lg-6">
              <div class="dashboard-card">
                <div class="card-header">
                  <h5 class="card-title">Activity Feed</h5>
                  <span class="badge bg-light text-dark">Recent Actions</span>
                </div>
                <div class="card-body p-0">
                  <div class="activity-feed">
                    <div class="activity-item" v-for="(activity, index) in activityFeed" :key="index">
                      <div class="activity-icon" :class="activity.iconClass">
                        <i :class="activity.icon"></i>
                      </div>
                      <div class="activity-details">
                        <div class="activity-text">{{ activity.text }}</div>
                        <div class="activity-time">{{ activity.time }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <!-- Row 4: Today's Meetings and Tasks -->
          <div class="row g-4">
            <!-- Today's Meetings -->
            <div class="col-xl-6 col-lg-6">
              <div class="dashboard-card" v-if="daily_meeting_data && daily_meeting_data.length">
                <div class="card-header">
                  <h5 class="card-title">
                    <i class="bx bx-calendar-event me-2 text-primary"></i>
                    Today's Meetings
                  </h5>
                  <router-link to="/meeting/meetings" class="btn btn-sm btn-outline-primary">View All</router-link>
                </div>
                <div class="card-body p-0">
                  <div class="meetings-list">
                    <div class="meeting-item" v-for="meeting in daily_meeting_data.slice(0, 3)" :key="meeting.id">
                      <div class="meeting-time">
                        <span class="time-badge">{{ formatMeetingTime(meeting.start_time) }}</span>
                      </div>
                      <div class="meeting-content">
                        <div class="meeting-title">{{ meeting.title }}</div>
                        <div class="meeting-meta">
                          <span><i class="bx bx-user"></i> {{ meeting.host_name }}</span>
                          <span v-if="meeting.conference_room"><i class="bx bx-buildings"></i> {{ meeting.conference_room }}</span>
                        </div>
                      </div>
                      <div class="meeting-action">
                        <button v-if="meeting.online_meeting_link" @click="openMeetingLink(meeting.online_meeting_link)" class="btn btn-sm btn-outline-success">
                          <i class="bx bx-video"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- Today's Deadline Tasks -->
            <div class="col-xl-6 col-lg-6">
              <div class="dashboard-card" v-if="daily_task_check && daily_task_check.length">
                <div class="card-header">
                  <h5 class="card-title">
                    <i class="bx bx-task me-2 text-warning"></i>
                    Today's Deadline Tasks
                  </h5>
                </div>
                <div class="card-body p-0">
                  <div class="tasks-list">
                    <div class="task-item" v-for="task in daily_task_check.slice(0, 3)" :key="task.id">
                      <div class="task-priority" :class="getTaskPriorityClass(task.stage)"></div>
                      <div class="task-content">
                        <div class="task-title">{{ task.task_name }}</div>
                        <div class="task-meta">
                          <span><i class="bx bx-user"></i> {{ task.first_name }} {{ task.last_name }}</span>
                          <span><i class="bx bx-briefcase"></i> {{ task.project_name }}</span>
                        </div>
                      </div>
                      <div class="task-status">
                        <span class="badge" :class="getTaskBadgeClass(task.stage)">{{ task.stage }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <!-- Check-in/out Card (Floating at top right for current user) -->
          <div class="checkin-card" v-if="showAttendanceEntry && authUserEmployeeInfo">
            <div class="checkin-header">
              <h6>Quick Attendance</h6>
            </div>
            <div class="checkin-body">
              <div v-if="authUserCheckIn" class="checkin-info">
                <div class="checkin-time">
                  <span class="badge bg-success">Check In: {{ dTime(authUserCheckIn.attendance_datetime) }}</span>
                </div>
                <div class="checkin-status">
                  <span class="badge" :class="`bg-${authUserCheckIn.attendance_status.color_name}`">{{ authUserCheckIn.attendance_status.name }}</span>
                </div>
              </div>
              <div v-if="authUserCheckOut" class="checkout-info mt-2">
                <div class="checkout-time">
                  <span class="badge bg-danger">Check Out: {{ dTime(authUserCheckOut.attendance_datetime) }}</span>
                </div>
              </div>
              <div class="checkin-actions mt-3">
                <button v-if="!authUserCheckIn" class="btn btn-success btn-sm w-100" @click="userCheckInAttendanceToday()" :disabled="isLoading">
                  <i class="bx bx-log-in me-1"></i> Check In
                </button>
                <button v-if="authUserCheckIn && !authUserCheckOut" class="btn btn-danger btn-sm w-100" @click="openCheckOutModal()">
                  <i class="bx bx-log-out me-1"></i> Check Out
                </button>
              </div>
            </div>
          </div>
  
          <!-- Modals (unchanged) -->
          <b-modal centered v-model="checkoutOutModal" ref="checkoutOutModal" title="" class="modern-modal">
            <div class="row">
              <div class="col-md-12">
                <h5 class="mb-3">Are you sure you want to checkout?</h5>
                <div class="form-group" v-if="this.userCheckout.reasonRequired">
                  <label class="form-label fw-semibold">Early Leave Reason</label>
                  <treeselect v-model="userCheckout.early_leave_reason_id"
                    :options="earlyLeaveReasonsDropdownList" placeholder="Select Early Leave Reason" />
                </div>
              </div>
            </div>
            <template #modal-footer>
              <div class="w-100">
                <div class="row">
                  <div class="col-md-12 text-center">
                    <button class="btn btn-outline-secondary me-3" @click="checkoutOutModal = false">No</button>
                    <button class="btn btn-primary" @click="userCheckOutAttendanceToday()">Yes</button>
                  </div>
                </div>
              </div>
            </template>
          </b-modal>
  
          <b-modal v-model="home_office_attendance_modal" ref="home_office_attendance_modal" title="Home Office Attendance Approval" class="modern-modal">
            <div class="row">
              <div class="col-12">
                <div class="d-flex mb-3">
                  <div class="form-check me-3">
                    <input class="form-check-input" id="attend_from_office" name="attend_from" type="radio" value="office" v-model="form.home_office_attendance.attend_from"/>
                    <label for="attend_from_office" class="form-check-label">
                      <span class="fw-semibold">Attend from Office</span>
                    </label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" id="attend_from_home" name="attend_from" type="radio" value="home" v-model="form.home_office_attendance.attend_from"/>
                    <label for="attend_from_home" class="form-check-label">
                      <span class="fw-semibold">Attend from Home</span>
                    </label>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <label for="description" class="form-label fw-semibold">Leave any comments here (Optional)</label>
                <textarea class="form-control" id="description" name="description" rows="3" placeholder="Comments..." v-model="form.home_office_attendance.description"></textarea>
              </div>
            </div>
            <template #modal-footer>
              <div class="w-100">
                <div class="row">
                  <div class="col-md-12 text-end">
                    <button class="btn btn-outline-secondary me-3 btn-sm" @click="reset_home_office_attendance_modal()">Cancel</button>
                    <button class="btn btn-primary btn-sm" @click="submit_home_office_attendance()">Submit</button>
                  </div>
                </div>
              </div>
            </template>
          </b-modal>
        </div>
      </main-layout>
    </section>
  </template>
  
  <script>
  import MainLayout from './Partials/MainLayout.vue';
  import FullCalendar from '@fullcalendar/vue';
  import dayGridPlugin from '@fullcalendar/daygrid';
  import interactionPlugin from '@fullcalendar/interaction';
  import Treeselect from '@riophae/vue-treeselect'
  import Swal from 'sweetalert2';
  import Hashids from "hashids";
  import OwnTasks from "./Dashboard/OwnTasks.vue";
  import { Carousel, Slide } from 'vue-carousel';
  
  export default {
    name: 'Dashboard',
    components: {
      MainLayout,
      FullCalendar,
      Treeselect,
      OwnTasks,
      Carousel,
      Slide
    },
    data() {
      return {
        daily_task_check: null,
        daily_meeting_data: [],
        isLoading: false,
        checkoutOutModal: false,
        home_office_attendance_modal: false,
        ConnectWithGoogleCalendar: false,
        authUserCheckIn: '',
        authUserCheckOut: '',
        authUserAttendanceToday: '',
        showAttendanceEntry: false,
        authUserEmployeeInfo: false,
        calendarOptions: {
          plugins: [interactionPlugin, dayGridPlugin],
          initialView: 'dayGridMonth',
          weekends: true,
          eventColor: '#fdac41',
          eventTextColor: '#333333'
        },
        interviews: [],
        own_tasks: [],
        stage: '',
        attendance_statistics: {
          total: 0,
          attend: 0,
          late: 0,
          absent: 0,
          working_from_home: 0,
          working_from_office: 0
        },
        today_attendance: null,
        total_overall_due: 0,
        userCheckout: {
          reasonRequired: false,
          early_leave_reason_id: null,
        },
        dashboard_notices: [],
        form: {
          home_office_attendance: {
            user_id: null,
            attend_from: 'office',
            description: ''
          }
        },
        // Dashboard mock data for design
        departmentHeadcount: [
          { name: 'Engineering', count: 82, color: 'bg-primary' },
          { name: 'Sales', count: 54, color: 'bg-success' },
          { name: 'Marketing', count: 38, color: 'bg-warning' },
          { name: 'Finance', count: 31, color: 'bg-info' },
          { name: 'HR', count: 24, color: 'bg-secondary' },
          { name: 'Operations', count: 19, color: 'bg-danger' }
        ],
        leaveRequests: [
          { name: 'Rafiq Ahmed', initials: 'RA', avatarClass: 'bg-primary', type: 'Annual', days: '5d', status: 'Approved' },
          { name: 'Sadia Islam', initials: 'SI', avatarClass: 'bg-success', type: 'Sick', days: '2d', status: 'Pending' },
          { name: 'Kamal Hossain', initials: 'KH', avatarClass: 'bg-warning', type: 'Annual', days: '3d', status: 'Approved' }
        ],
        topPerformers: [
          { name: 'Arif Hossain', initials: 'AH', department: 'Engineering', avatarClass: 'bg-primary' },
          { name: 'Priya Das', initials: 'PD', department: 'Sales', avatarClass: 'bg-success' },
          { name: 'Imran Khan', initials: 'IK', department: 'Marketing', avatarClass: 'bg-warning' },
          { name: 'Fahana Akter', initials: 'FA', department: 'Engineering', avatarClass: 'bg-info' }
        ],
        activityFeed: [
          { text: 'Onboarding completed: Arafat Rahman (Engineering)', time: '2m ago', icon: 'bx bx-user-check', iconClass: 'bg-success' },
          { text: 'Payroll processed for March 2026', time: '1h ago', icon: 'bx bx-credit-card', iconClass: 'bg-primary' },
          { text: 'Performance review cycle started', time: '3h ago', icon: 'bx bx-bar-chart', iconClass: 'bg-warning' },
          { text: 'New meeting scheduled: Project Review', time: '5h ago', icon: 'bx bx-calendar', iconClass: 'bg-info' }
        ]
      }
    },
    computed: {
      earlyLeaveReasonList: function () {
        return this.cn(this.dropdownList, 'earlyLeaveReasons')
      },
      maxDeptCount() {
        return Math.max(...this.departmentHeadcount.map(d => d.count));
      }
    },
    mounted: function () {
      this.fetch_calender_events();
    },
    created: function () {
      this.setup_urls();
      this.fetch_daily_task();
      this.fetch_meeting_data();
      this.getAuthUserAttendance();
      this.fetch_today_interviews();
      this.fetch_attendance_statistics();
      this.fetch_dashbaord_notices();
    },
    methods: {
      formatNumber(value) {
        return new Intl.NumberFormat().format(value);
      },
      getPresentPercentage(day) {
        // Mock data - in real app would come from API
        const percentages = { 'Mon': 75, 'Tue': 80, 'Wed': 85, 'Thu': 70, 'Fri': 65 };
        return percentages[day] || 70;
      },
      getAbsentPercentage(day) {
        return 100 - this.getPresentPercentage(day);
      },
      getGrossHeight(month) {
        // Mock data - in real app would come from API
        const heights = { 'Oct': 60, 'Nov': 65, 'Dec': 70, 'Jan': 75, 'Feb': 80, 'Mar': 85 };
        return heights[month] || 60;
      },
      getNetHeight(month) {
        const gross = this.getGrossHeight(month);
        return Math.round(gross * 0.8); // Net is 80% of gross
      },
      getTaskPriorityClass(stage) {
        const classes = {
          'Pending': 'priority-warning',
          'In Process': 'priority-info',
          'Completed': 'priority-success',
          'Backlogs': 'priority-danger'
        };
        return classes[stage] || 'priority-secondary';
      },
      getTaskBadgeClass(stage) {
        const classes = {
          'Pending': 'bg-warning',
          'In Process': 'bg-info',
          'Completed': 'bg-success',
          'Backlogs': 'bg-danger',
          'Testing': 'bg-primary',
          'Deployed': 'bg-success'
        };
        return classes[stage] || 'bg-secondary';
      },
      attendFromNameClass(row) {
        if (row.status === 'late') {
          return "text-warning";
        }
        if (this.check_emp_attend_from(row, "office") === true) {
          return "text-info";
        }
        if (this.check_emp_attend_from(row, "home") === false) {
          return "text-primary";
        }
        return "";
      },
      getStatusTooltip(row) {
        const label = this.statusLabel(row.active_status);
        if (row.active_reason) {
          return `${label} - ${row.active_reason}`;
        }
        return label;
      },
      statusLabel(status) {
        return {
          available: 'Available',
          busy: 'Busy',
          dnd: 'Do not disturb',
          brb: 'Be right back'
        }[status]
      },
      statusIcon(status) {
        switch(status) {
          case 'available': return '<span class="dot dot-green"></span>';
          case 'busy': return '<span class="dot dot-red"></span>';
          case 'dnd': return '<span class="dot dot-dark"></span>';
          case 'brb': return '<span class="dot dot-yellow"></span>';
          default: return '';
        }
      },
      openMeetingLink(url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      },
      viewMeetingDetails(item) {
        this.$router.push(`/meeting/meetings/details/${this.hash_id(item.id)}`);
      },
      lateApprovalStatusColor: function (statusName) {
        if (statusName == 'Pending') {
          return 'bg-label-warning'
        } else if (statusName == 'Approved') {
          return 'bg-label-success'
        } else if (statusName == 'Rejected') {
          return 'bg-label-danger'
        }
      },
      check_auth_user_company: async function () {
        let ref = this;
        let url = ref.apiUrl('api/v1/client/ajax/check_auth_user_company');
        let jq = ref.jq();
        try {
          let res = await jq.get(url);
          if (!res.data.company_exists) {
            ref.$router.push('/basic-info');
          }
        } catch (error) {
          console.log(error);
          ref.$router.push('/logout');
        }
      },
      getDeviceTypeId: function () {
        const ua = navigator.userAgent;
        if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
          return 300; // tablet
        }
        if (
          /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
            ua
          )
        ) {
          return 200; //mobile
        }
        return 100; // computer
      },
      getAuthUserAttendance: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_auth_user_attendance_today'));
          if (res.data.company_attendance_entry_points.length) {
            const deviceId = this.getDeviceTypeId()
            const entryPointObj = res.data.company_attendance_entry_points.find(item => item.entry_point_id === deviceId)
            if (entryPointObj) {
              this.showAttendanceEntry = true
            }
          }
          this.authUserAttendanceToday = res.data.data
          this.authUserEmployeeInfo = res.data.employee
          if (res.data.data.length) {
            this.authUserCheckIn = res.data.data[0]
            if (res.data.data.length > 1) {
              this.authUserCheckOut = res.data.data[res.data.data.length - 1]
            }
          }
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
      userCheckInAttendanceToday: async function () {
        let ref = this;
        let jq = ref.jq();
        this.isLoading = true;
        try {
          let res = await jq.post(ref.apiUrl('api/v1/client/ajax/user_cheeck_in_attendance_today'));
          this.alert(res.msg)
          this.getAuthUserAttendance()
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        } finally {
          this.isLoading = false;
        }
      },
      requestForLateApprove: function (item) {
        const swalWithBootstrapButtons = Swal.mixin({
          customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: 'btn btn-danger'
          },
          buttonsStyling: false
        })
        let level = 'Please specify reason for late';
        let placeholder = 'Enter late reason';
        let html_input = '<div class="form-group"><label for="usr">' + level + ':</label><input id="late_reason" type="text" class="form-control" placeholder="' + placeholder + '"></div>';
        swalWithBootstrapButtons.fire({
          title: 'Do you want to request for removing your late count?',
          html: html_input,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes',
          cancelButtonText: 'No',
          reverseButtons: true,
          customClass: {
            confirmButton: 'btn btn-success ml-3',
            cancelButton: 'btn btn-danger'
          },
          preConfirm: () => {
            return [
              document.getElementById('late_reason').value
            ]
          }
        }).then((result) => {
          if (result.isConfirmed) {
            this.requestForLateApproveConfirmed(item, result.value[0])
          }
        })
      },
      requestForLateApproveConfirmed: async function (item, late_reason) {
        let ref = this;
        let jq = ref.jq();
        try {
          const params = Object.assign({ id: item.id, late_reason: late_reason })
          let res = await jq.post(ref.apiUrl('api/v1/client/ajax/late_approval_request'), params);
          this.alert(res.msg)
          this.getAuthUserAttendance()
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
      openCheckOutModal: async function () {
        this.checkoutOutModal = true
        let ref = this;
        let jq = ref.jq();
        try {
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/user_check_out_time_early_check'));
          if (res.data.leftEarly) {
            this.userCheckout.reasonRequired = true
          }
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
      userCheckOutAttendanceToday: async function () {
        if (this.userCheckout.reasonRequired) {
          if (!this.userCheckout.early_leave_reason_id) {
            this.alert('Reason field is required to check out', 'error')
          } else {
            this.userCheckOutAttendanceTodayConfirmed()
          }
        } else {
          this.userCheckOutAttendanceTodayConfirmed()
        }
      },
      userCheckOutAttendanceTodayConfirmed: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
          let res = await jq.post(ref.apiUrl('api/v1/client/ajax/user_cheeck_out_attendance_today'), this.userCheckout);
          this.alert(res.msg)
          this.checkoutOutModal = false
          this.getAuthUserAttendance()
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
      fetch_calender_events: async function () {
        let calendarApi = this.$refs.holidays_calender.getApi();
        let calender_date = calendarApi.getDate();
        let ref = this;
        let url = ref.apiUrl('api/v1/client/ajax/fetch_dashboard_calender_data');
        let jq = ref.jq();
        ref.wait_me('.calender-holder');
        try {
          let res = await jq.get(url, { calender_date: calender_date });
          calendarApi.setOption('events', res.data.events);
          if(res.data.connect_with_google ==1){
            this.ConnectWithGoogleCalendar = true
          } else {
            this.ConnectWithGoogleCalendar = false
          }
        } catch (err) {
          ref.alert(ref.err_msg(err), 'error');
        } finally {
          ref.wait_me('.calender-holder', 'hide');
        }
      },
      fetch_today_interviews: async function () {
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/fetch_dashboard_interviews');
        try {
          let res = await jq.get(url);
          ref.interviews = res.data.interviews;
        } catch (err) {
          ref.alert(ref.err_msg(err), 'error');
        }
      },
      fetch_attendance_statistics: async function () {
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/fetch_attendance_statistics');
        try {
          let res = await jq.get(url);
          ref.attendance_statistics = res.data.attendance_statistics;
          ref.today_attendance = res.data.today_attendance;
        } catch (err) {
          ref.alert(ref.err_msg(err), 'error');
        }
      },
      gen_interviewer_hash_ids: function (interviewer_id) {
        var hashids = new Hashids('interview-panel', 32);
        return hashids.encode(interviewer_id);
      },
      attendance_status_color: function (row) {
        if (row.status == 'absent') {
          return 'text-danger';
        } else if (row.status == 'in_time') {
          return 'text-success';
        } else if (row.status == 'late') {
          return 'text-warning';
        }
      },
      fetch_dashbaord_notices: async function () {
        let ref = this;
        let url = ref.apiUrl('api/v1/client/ajax/fetch_dashboard_notices');
        let jq = ref.jq();
        try {
          let res = await jq.get(url);
          ref.dashboard_notices = res.data.dashboard_notices;
        } catch (err) {
          ref.alert(ref.err_msg(err), 'error');
        }
      },
      fetch_daily_task: async function () {
        let ref = this;
        let url = ref.apiUrl('api/v1/client/ajax/daily_tasks');
        let jq = ref.jq();
        try {
          let res = await jq.get(url);
          if (res.data.data && res.data.data.length) {
            ref.daily_task_check = res.data.data;
          }
        } catch (err) {
          console.log(ref.err_msg(err));
        }
      },
      fetch_meeting_data: async function () {
        let ref = this;
        let url = ref.apiUrl('api/v1/client/ajax/get_meeting_data');
        let jq = ref.jq();
        try {
          let res = await jq.get(url);
          if (res.data.data && res.data.data.length) {
            ref.daily_meeting_data = res.data.data;
          }
        } catch (err) {
          console.log(ref.err_msg(err));
        }
      },
      formatMeetingTime(time) {
        if (!time) return '';
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours, 10);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
      },
      truncateText(text, length) {
        if (!text) return '';
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
      },
      getInvitationStatusClass(status) {
        const classes = {
          'accepted': 'success',
          'pending': 'warning',
          'declined': 'danger',
          'tentative': 'info',
          'sent': 'primary'
        };
        return classes[status.toLowerCase()] || 'secondary';
      },
      getAttendanceStatusClass(status) {
        const classes = {
          'present': 'success',
          'absent': 'danger',
          'late': 'warning',
          'excused': 'info'
        };
        return classes[status.toLowerCase()] || 'secondary';
      },
      updateAllInvoicePaymentStatus: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
          await jq.post(ref.apiUrl('api/v1/client/ajax/update_all_invoice_payment_status'));
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
      removeGoogleAuth: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
          let res = await jq.post(ref.apiUrl('api/v1/client/ajax/disconnect_google_calendar'));
          this.alert(res.msg)
          this.fetch_calender_events();
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
      check_emp_attend_from: function(row, from) {
        if(['late', 'in_time'].includes(row.status)){
          if(from=='office' && row.attend_to_office){
            return true;
          } else return false;
        } else return null;
      },
      open_home_office_attendance_modal: function(row) {
        let ref = this;
        let f = ref.form.home_office_attendance;
        f.user_id = row.user_id;
        if(row.attend_to_office){
          f.attend_from = 'office';
        } else {
          f.attend_from = 'home';
        }
        ref.home_office_attendance_modal = true;
        ref.fetch_home_office_attendance_log();
      },
      submit_home_office_attendance: async function() {
        let ref = this;
        let jq = ref.jq();
        let url = ref.apiUrl('api/v1/client/ajax/submit_home_office_attendance');
        let f = ref.form.home_office_attendance;
        ref.wait_me('.modal-content');
        try {
          let res = await jq.post(url, f);
          ref.alert(res.msg);
          ref.fetch_attendance_statistics();
          ref.reset_home_office_attendance_modal();
        } catch(err) {
          ref.alert(ref.err_msg(err), 'error')
        } finally {
          ref.wait_me('.modal-content', 'hide');
        }
      },
      fetch_home_office_attendance_log: async function() {
        let ref = this;
        let f = ref.form.home_office_attendance;
        let url = ref.apiUrl('api/v1/client/ajax/home_office_attendance_log');
        let jq = ref.jq();
        ref.wait_me('.modal-content');
        try {
          let res = await jq.get(url, f);
          f.attend_from = res.data.attend_from;
          f.description = res.data.description;
        } catch(err) {
          console.log(err);
        } finally {
          ref.wait_me('.modal-content', 'hide');
        }
      },
      reset_home_office_attendance_modal: function() {
        let ref = this;
        let f = ref.form.home_office_attendance;
        ref.home_office_attendance_modal = false;
        f.user_id = null;
        f.attend_from = 'office';
        f.description = '';
      }
    }
  }
  </script>
  
  <style scoped>
  .modern-dashboard {
    background-color: #f8f9fc;
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    position: relative;
  }
  
  /* Stats Cards */
  .stats-card {
    background: white;
    border-radius: 20px;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
    border: 1px solid rgba(226, 232, 240, 0.6);
    transition: all 0.3s ease;
    height: 100%;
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
  
  .stats-content {
    flex: 1;
  }
  
  .stats-label {
    font-size: 0.8rem;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    font-weight: 600;
    display: block;
    margin-bottom: 0.25rem;
  }
  
  .stats-value {
    font-size: 1.8rem;
    font-weight: 700;
    color: #1e293b;
    line-height: 1.2;
    margin-bottom: 0.25rem;
  }
  
  .stats-trend {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.75rem;
  }
  
  .stats-trend.positive {
    color: #10b981;
  }
  .stats-trend.negative {
    color: #ef4444;
  }
  .stats-trend.neutral {
    color: #f59e0b;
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
  
  /* Weekly Chart */
  .weekly-chart {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .chart-bar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  
  .bar-label {
    width: 40px;
    font-size: 0.8rem;
    font-weight: 500;
    color: #64748b;
  }
  
  .bar-container {
    flex: 1;
    height: 24px;
    background: #f1f5f9;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
  }
  
  .bar.present {
    height: 100%;
    background: linear-gradient(90deg, #10b981, #059669);
    transition: width 0.3s ease;
  }
  
  .bar.absent {
    height: 100%;
    background: linear-gradient(90deg, #ef4444, #dc2626);
    transition: width 0.3s ease;
  }
  
  /* Payroll Chart */
  .payroll-chart {
    height: 200px;
    display: flex;
    align-items: flex-end;
  }
  
  .chart-bars {
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    width: 100%;
    height: 180px;
  }
  
  .chart-column {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 40px;
  }
  
  .column.gross {
    width: 100%;
    background: linear-gradient(180deg, #667eea, #764ba2);
    border-radius: 8px 8px 0 0;
    transition: height 0.3s ease;
  }
  
  .column.net {
    width: 100%;
    background: linear-gradient(180deg, #10b981, #059669);
    border-radius: 8px 8px 0 0;
    transition: height 0.3s ease;
  }
  
  .column-label {
    margin-top: 0.5rem;
    font-size: 0.7rem;
    font-weight: 500;
    color: #64748b;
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
    font-size: 0.8rem;
    color: #64748b;
  }
  
  .legend-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  
  .present-dot {
    background: #10b981;
  }
  .absent-dot {
    background: #ef4444;
  }
  .gross-dot {
    background: #667eea;
  }
  .net-dot {
    background: #10b981;
  }
  
  /* Department List */
  .department-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .department-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  
  .dept-name {
    width: 100px;
    font-size: 0.9rem;
    font-weight: 500;
    color: #1e293b;
  }
  
  .dept-count {
    width: 40px;
    font-weight: 600;
    color: #4f46e5;
    text-align: right;
  }
  
  .progress-bar-container {
    flex: 1;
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
  
  .progress-bar.bg-primary {
    background: linear-gradient(90deg, #667eea, #764ba2);
  }
  .progress-bar.bg-success {
    background: linear-gradient(90deg, #10b981, #059669);
  }
  .progress-bar.bg-warning {
    background: linear-gradient(90deg, #f59e0b, #d97706);
  }
  .progress-bar.bg-info {
    background: linear-gradient(90deg, #3b82f6, #2563eb);
  }
  .progress-bar.bg-secondary {
    background: linear-gradient(90deg, #64748b, #475569);
  }
  .progress-bar.bg-danger {
    background: linear-gradient(90deg, #ef4444, #dc2626);
  }
  
  /* Leave Requests */
  .leave-requests-list {
    display: flex;
    flex-direction: column;
  }
  
  .leave-request-item {
    display: flex;
    align-items: center;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.2s;
  }
  
  .leave-request-item:hover {
    background: #f8fafc;
  }
  
  .employee-avatar {
    margin-right: 1rem;
  }
  
  .avatar-initial {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    color: white;
  }
  
  .avatar-initial.bg-primary {
    background: linear-gradient(135deg, #667eea, #764ba2);
  }
  .avatar-initial.bg-success {
    background: linear-gradient(135deg, #10b981, #059669);
  }
  .avatar-initial.bg-warning {
    background: linear-gradient(135deg, #f59e0b, #d97706);
  }
  
  .request-details {
    flex: 1;
  }
  
  .employee-name {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }
  
  .request-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .leave-days {
    font-size: 0.8rem;
    font-weight: 500;
    color: #64748b;
  }
  
  .request-status .status-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 30px;
    font-size: 0.75rem;
    font-weight: 500;
  }
  
  .status-approved {
    background: linear-gradient(135deg, #dcfce7, #bbf7d0);
    color: #166534;
  }
  .status-pending {
    background: linear-gradient(135deg, #fef3c7, #fde68a);
    color: #92400e;
  }
  
  /* Top Performers */
  .performers-list {
    display: flex;
    flex-direction: column;
  }
  
  .performer-item {
    display: flex;
    align-items: center;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.2s;
  }
  
  .performer-item:hover {
    background: #f8fafc;
  }
  
  .rank {
    width: 30px;
    font-weight: 700;
    color: #64748b;
    margin-right: 0.5rem;
  }
  
  .performer-avatar {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    color: white;
    margin-right: 1rem;
  }
  
  .performer-avatar.bg-primary {
    background: linear-gradient(135deg, #667eea, #764ba2);
  }
  .performer-avatar.bg-success {
    background: linear-gradient(135deg, #10b981, #059669);
  }
  .performer-avatar.bg-warning {
    background: linear-gradient(135deg, #f59e0b, #d97706);
  }
  .performer-avatar.bg-info {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
  }
  
  .performer-details {
    flex: 1;
  }
  
  .performer-name {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }
  
  .performer-dept {
    font-size: 0.8rem;
    color: #64748b;
  }
  
  /* Activity Feed */
  .activity-feed {
    display: flex;
    flex-direction: column;
  }
  
  .activity-item {
    display: flex;
    align-items: flex-start;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.2s;
  }
  
  .activity-item:hover {
    background: #f8fafc;
  }
  
  .activity-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    margin-right: 1rem;
  }
  
  .activity-icon.bg-success {
    background: linear-gradient(135deg, #10b981, #059669);
  }
  .activity-icon.bg-primary {
    background: linear-gradient(135deg, #667eea, #764ba2);
  }
  .activity-icon.bg-warning {
    background: linear-gradient(135deg, #f59e0b, #d97706);
  }
  .activity-icon.bg-info {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
  }
  
  .activity-details {
    flex: 1;
  }
  
  .activity-text {
    font-size: 0.9rem;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }
  
  .activity-time {
    font-size: 0.75rem;
    color: #94a3b8;
  }
  
  /* Meetings List */
  .meetings-list {
    display: flex;
    flex-direction: column;
  }
  
  .meeting-item {
    display: flex;
    align-items: center;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.2s;
  }
  
  .meeting-item:hover {
    background: #f8fafc;
  }
  
  .meeting-time {
    width: 70px;
    margin-right: 1rem;
  }
  
  .time-badge {
    background: #eef2ff;
    color: #4f46e5;
    padding: 0.25rem 0.5rem;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 600;
  }
  
  .meeting-content {
    flex: 1;
  }
  
  .meeting-title {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }
  
  .meeting-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.75rem;
    color: #64748b;
  }
  
  .meeting-meta i {
    font-size: 0.8rem;
    margin-right: 0.25rem;
  }
  
  /* Tasks List */
  .tasks-list {
    display: flex;
    flex-direction: column;
  }
  
  .task-item {
    display: flex;
    align-items: center;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.2s;
  }
  
  .task-item:hover {
    background: #f8fafc;
  }
  
  .task-priority {
    width: 4px;
    height: 40px;
    border-radius: 4px;
    margin-right: 1rem;
  }
  
  .priority-warning {
    background: #f59e0b;
  }
  .priority-info {
    background: #3b82f6;
  }
  .priority-success {
    background: #10b981;
  }
  .priority-danger {
    background: #ef4444;
  }
  
  .task-content {
    flex: 1;
  }
  
  .task-title {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }
  
  .task-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.75rem;
    color: #64748b;
  }
  
  .task-meta i {
    font-size: 0.8rem;
    margin-right: 0.25rem;
  }
  
  /* Check-in Card (Floating) */
  .checkin-card {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 300px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    border: 1px solid #edf2f7;
    z-index: 1000;
    overflow: hidden;
  }
  
  .checkin-header {
    padding: 1rem;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
  }
  
  .checkin-header h6 {
    margin: 0;
    font-weight: 600;
  }
  
  .checkin-body {
    padding: 1rem;
  }
  
  .checkin-info, .checkout-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  /* Calendar Styles (preserved from original) */
  .fc-event-time,
  .fc-event-title {
    padding: 0 1px;
    white-space: normal;
  }
  
  .alert-gradient {
    border-color: #ffcece;
    color: #ffffff;
    background: rgb(68, 58, 180);
    background: linear-gradient(315deg, rgb(8 0 103) 0%, rgb(149 25 73) 72%, rgb(2 111 105) 100%);
  }
  
  .alert-gradient-2 {
    border-color: #ffcece;
    color: #ffffff;
    background: rgb(128, 30, 160);
    background: linear-gradient(335deg, rgba(128, 30, 160, 1) 19%, rgba(69, 146, 252, 1) 45%, rgba(191, 20, 107, 1) 54%, rgba(209, 14, 96, 1) 68%, rgba(254, 0, 69, 1) 68%);
  }
  
  .VueCarousel-navigation-prev {
    background: linear-gradient(45deg, rgba(44, 62, 80, 1) 0%, rgba(44, 62, 80, 0) 100%) !important;
    border-radius: 5px 0px 0px 5px !important;
    left: 32px !important;
    height: 45px !important;
    color: #FFF !important;
  }
  
  .VueCarousel-navigation-next {
    background: linear-gradient(270deg, rgba(44, 62, 80, 1) 0%, rgba(44, 62, 80, 0) 100%) !important;
    border-radius: 5px 0px 0px 5px !important;
    right: 32px !important;
    height: 45px !important;
    color: #FFF !important;
  }
  
  .fc-toolbar-title {
    font-weight: 800;
    background: -webkit-linear-gradient(45deg, #09009f, #13426C 80%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .dot-green { background: #28a745; }
  .dot-red { background: #dc3545; }
  .dot-dark { background: #343a40; }
  .dot-yellow { background: #ffc107; }
  
  /* Modal Styles */
  .modern-modal :deep(.modal-content) {
    border-radius: 20px;
    border: none;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
  
  .modern-modal :deep(.modal-header) {
    border-bottom: 1px solid #f1f5f9;
    padding: 1.5rem;
  }
  
  .modern-modal :deep(.modal-body) {
    padding: 1.5rem;
  }
  
  .modern-modal :deep(.modal-footer) {
    border-top: 1px solid #f1f5f9;
    padding: 1.5rem;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .container-fluid {
      padding: 0 1rem;
    }
    
    .checkin-card {
      width: calc(100% - 2rem);
      left: 1rem;
      right: 1rem;
      bottom: 1rem;
    }
    
    .stats-card {
      padding: 1rem;
    }
    
    .stats-icon {
      width: 48px;
      height: 48px;
      font-size: 1.5rem;
    }
    
    .stats-value {
      font-size: 1.5rem;
    }
  }
  </style>