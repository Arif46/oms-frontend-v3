<template>
    <section>
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
                <span class="text-dark text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark text-bold-600">Employees </span> <i class='bx bxs-right-arrow-alt'></i>
                <span class="text-dark">Attendance</span>
            </div>

            <div class="card mb-3" v-show="showFilter" style="background:#EFEFEF">
                <div class="card-body">
                    <!-- <div class="row">
                        <div class="col">
                            <h5>Search Filter</h5>
                        </div>
                    </div> -->
                    <div class="form-row mt-1">
                        <div class="col-md-2 col-sm-6">
                            <flat-pickr class="form-control" v-model="search.attendance_date"
                                :config="flatPickrConfigs.attendance_date" placeholder="Select Attendance Date">
                            </flat-pickr>
                            <!-- <flat-pickr class="form-control" v-model="search.attendance_date"
                                :config="{}" placeholder="Select Attendance Date">
                            </flat-pickr> -->
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <input type="text" v-model="search.employee_code" class="form-control" id="employee_code" placeholder="Enter Empoyee Code">
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <treeselect v-model="search.employee_id" :options="sort_alphabetical_employeeList" id="employee_id" placeholder="Select Employee" autocomplete="off"/>
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <div class="form-row">
                                <div class="col-md-6">
                                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()">
                                        <i class="fa fa-search"></i> Search </button>

                                </div>

                                <div class="col-md-6">
                                    <!-- <button class="btn btn-outline-danger btn-block btn-sm" @click="clearSearchData()">Clear</button> -->
                                    <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                                        @click="clearSearchData()">Clear</button>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-2 col-sm-6 text-right">
                            <router-link to="/hr/attendance/import" class="btn btn-label-secondary btn-sm btn-sm-custom btn-block"> <i class="fa fa-cloud-upload"></i> Import Attendance
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>

            <div id="attendance-list-wrapper" class="card" v-if="listData && listData.length" style="background:#EFEFEF;padding:20px">
                <div>
                    <h5 class="card-header text-dark text-bold-800 pb-0 pl-0">
                        Employee Attendance
                        <span
                            class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2"
                            v-html="'Total - ' + totlaEmployees"
                            @click="getAttendanceEmployees()"
                        >
                        </span>
                    </h5>
                </div>

                <div v-if="toggle_attendance_approval" class="border rounded p-3 mt-2 mb-3">
                    <h6 class="mb-0 pb-1 border-bottom">Approve Employee Attendance</h6>
                    <div class="form-row mt-2">
                        <div class="col-3">
                            <label for="">Update Attendance Status To (Optional)</label>
                            <treeselect
                                id="approve_attendance_status" 
                                v-model="form.attendance_approval.attendance_status"
                                :options="map_treeselect(list.attendance_statuses)"
                                v-on:input="toggle_attendance_time_picker()"
                                placeholder="Select Status"
                                autocomplete="off"
                            />

                            <div class="mt-1" v-if="form.attendance_approval.show_attendance_time">
                                <label for="">Select Time</label>
                                <flat-pickr class="form-control" v-model="form.attendance_approval.attendance_time"
                                    :config="flatPickrConfigs.attendance_time" placeholder="Select Attendance Date">
                                </flat-pickr>
                            </div>

                        </div>
                        <div class="col-3">

                            <label for="">
                                Approval Status
                                <span class="text-danger">*</span>
                            </label>

                            <treeselect v-model="form.attendance_approval.approval_status" :options="map_treeselect(list.attendance_approval_statuses)" id="approve_attendance_status" placeholder="Select Status" autocomplete="off"/>

                            <div style="margin-top: 32px;" v-if="form.attendance_approval.show_attendance_time">
                                <button
                                    class="btn btn-primary btn-sm"
                                    v-on:click="submit_emp_attendance_approval()"
                                >
                                    Update Attendance
                                </button>
                            </div>

                        </div>
                        <div class="col">
                            <label for="">Approval Comments (Optional)</label>
                            <textarea
                                rows="1"
                                class="form-control"
                                placeholder="Comments here..."
                                v-model="form.attendance_approval.approval_comments"
                            ></textarea>
                        </div>
                    </div>
                    <div class="mt-2" v-if="!form.attendance_approval.show_attendance_time">
                        <button
                            class="btn btn-primary btn-sm"
                            v-on:click="submit_emp_attendance_approval()"
                        >
                            Update Attendance
                        </button>
                    </div>
                </div>

                <div class="text-nowrap table-responsive">
                    <table class="table wait-me table-sm table-hover">
                        <thead class="table-light">
                            <tr>
                                <th class="text-center">
                                    <div class="ml-3">
                                        <input
                                            class="form-check-input"
                                            type="checkbox"
                                            id="check-all-employee"
                                            v-model="form.attendance_approval.select_all"
                                            v-on:change="toggle_select_all()"
                                        >
                                        <label class="form-check-label text-white" for="check-all-employee">All</label>
                                    </div>
                                </th>
                                <th class="px-3">SL</th>
                                <th>Employee</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Hours</th>
                                <th class="text-center">Approval Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0">
                            <tr v-if="listData === null">
                                <td class="text-center text-warning" colspan="6">Loading data...</td>
                            </tr>

                            <tr v-else-if="listData && !listData.length">
                                <td class="text-center text-danger" colspan="6">Found no data</td>
                            </tr>

                            <template v-else>
                            <tr v-for="(item, index) in listData" :key="index">

                                <td class="text-center td-checkbox">
                                    <div class="ml-1 mt-2">
                                        <input
                                            class="form-check-input hand"
                                            type="checkbox"
                                            v-model="form.attendance_approval.emp_ids"
                                            :value="item.id"
                                            v-on:change="toggle_check_all()"
                                        />
                                    </div>
                                </td>

                                <td class="align-middle td-serial" style="padding: 10px 15px !important; width: 0px;">
                                    <span class="d-font-size">
                                        {{index + pagination.slOffset}}
                                    </span>                                    
                                </td>
                                <td>
                                    <div class="d-flex justify-content-start align-items-center">
                                        <div @click="employeeDetails(item)" class="avatar-wrapper">
                                            <div class="avatar avatar-sm me-2">                                            
                                            <img v-if="item.avatar.exists" :src="item.avatar.url" alt="Avatar" class="rounded-circle"/>
                                            <span v-else class="avatar-initial rounded-circle bg-label-info">{{ item.avatar.ni }}</span>
                                            </div>
                                        </div>

                                        <div class="d-flex flex-column">

                                            <div @click="employeeDetails(item)" class="hand text-truncate fw-semibold emp-detail-link">
                                                <span v-html="item.first_name"></span>
                                                <span class="ms-1" v-if="item.last_name" v-html="item.last_name"></span>
                                                <span class="ms-1" v-if="item.nickname">
                                                    ({{ item.nickname }})
                                                </span>
                                                 <router-link :to="`/hr/employees/details/${hash_id(item.id)}`"
                                                        v-tooltip="'Employee Code'"
                                            class="badge rounded-pill bg-blue ml-1"> {{item.employee_code}}
                                            </router-link>
                                            </div>
                                            
                                            <small class="text-truncate text-muted">
                                                <span
                                                    v-if="item.designation"
                                                    v-html="item.designation.name"
                                                    :class="item.designation.level === 1 ? 'badge rounded-pill bg-label-danger mr-1': ''"></span>

                                           

                                            <span v-if="item.designation && item.designation.department" v-html="item.designation.department.name"
                                        class="badge rounded-pill bg-label-secondary ml-1"></span>
                                            
                                        </small>

                                        <small class="text-muted" v-if="item.joining_date">
                                            Joining Date: {{ dDate(item.joining_date) }}
                                        </small>


                                        </div>

                                    </div>

                                </td>
                                <td class="align-middle td-check-in">
                                    <div v-if="item.weekend">
                                        <span class="badge rounded-pill bg-warning" v-html="item.weekend"></span>
                                    </div>

                                    <div v-else-if="item.holiday">
                                        <span class="badge rounded-pill bg-warning" v-html="item.holiday"></span>
                                    </div>

                                    <div v-else-if="item.employee_attendances && item.employee_attendances.length">

                                        <span v-if="getCheckInTime(item.employee_attendances)"
                                            v-html="dTime(getCheckInTime(item.employee_attendances))"
                                            class="mr-2 d-font-size"></span>

                                        <span v-if="getCheckInStatus(item.employee_attendances)"
                                            v-html="getCheckInStatus(item.employee_attendances).name"
                                            :class="`badge rounded-pill bg-${getCheckInStatus(item.employee_attendances).color_name}`"></span>
                                        <!-- <br/> -->
                                        <span v-if="getLateApproveStatus(item.employee_attendances)" v-html="getLateApproveStatus(item.employee_attendances)"
                                            class="badge rounded-pill ml-1" :class="lateApprovalStatusColor(getLateApproveStatus(item.employee_attendances))" v-tooltip="'Late approval status'"></span>
                                        <i class="fa fa-info-circle text-info ml-1" v-if="getLateReason(item.employee_attendances)" v-tooltip="`Reason for Late: ${getLateReason(item.employee_attendances)}`"></i>
                                        <i class="fa fa-check-square ml-2 text-success hand" v-if="getLateApproveStatus(item.employee_attendances) == 'Pending'" @click="approveLateRemovingRequest(item.employee_attendances[0])" v-tooltip="'Click to approve request for removing late count'"></i>
                                        <i class="fa fa-window-close ml-2 text-danger hand" v-if="getLateApproveStatus(item.employee_attendances) == 'Pending'" @click="rejectLateRemovingRequest(item.employee_attendances[0])" v-tooltip="'Click to reject request for removing late count'"></i>

                                        <div class="d-font-size" v-if="getCheckInIp(item.employee_attendances)">
                                        
                                            <span v-html="getCheckInIp(item.employee_attendances)"></span>
                                        </div>

                                    </div>

                                    <span v-else v-html="'Absent'" class="badge rounded-pill bg-dark"></span>

                                </td>

                                <td class="align-middle td-check-out">
                                    <div v-if="item.employee_attendances && item.employee_attendances.length">
                                        <span v-if="getCheckOutTime(item.employee_attendances)"
                                            v-html="dTime(getCheckOutTime(item.employee_attendances))"
                                            class="mr-2 d-font-size"></span>
                                        <span v-if="getCheckOutStatus(item.employee_attendances)"
                                            v-html="getCheckOutStatus(item.employee_attendances).name"
                                            :class="`badge rounded-pill bg-${getCheckOutStatus(item.employee_attendances).color_name}`"></span>
                                        <i class="fa fa-info-circle text-info ml-1" v-if="getCheckOutEarlyLeaVeReason(item.employee_attendances)" v-tooltip="getCheckOutEarlyLeaVeReason(item.employee_attendances)"></i>
                                        <div class="d-font-size" v-if="getCheckOutIp(item.employee_attendances)">
                                            IP: <span v-html="getCheckOutIp(item.employee_attendances)"></span>
                                        </div>

                                    </div>
                                </td>

                                <td class="align-middle td-hours">
                                    <div v-if="item.employee_attendances">
                                        <span v-if="getCheckInTime(item.employee_attendances) && getCheckOutTime(item.employee_attendances)"
                                            v-html="getBetweenHour(getCheckInTime(item.employee_attendances), getCheckOutTime(item.employee_attendances))"
                                            class="mr-2 d-font-size"></span>
                                    </div>
                                </td>

                                <td class="align-middle text-center">

                                    <span v-if="get_att_approval_status(item.employee_attendances).name=='Pending'" class="badge badge-light text-dark">Pending</span>
                                    
                                    <span v-else-if="get_att_approval_status(item.employee_attendances).name=='Accepted'" class="badge badge-success">Accepted</span>
                                    
                                    <span v-else-if="get_att_approval_status(item.employee_attendances).name=='Rejected'" class="badge badge-danger">Rejected</span>

                                </td>

                                <td class="align-middle td-actions">
                                    <i class='bx bx-chevron-right font-size-24 text-primary-link hand' @click="attendanceDetails(item.employee_attendances)" v-b-toggle.sidebar-backdrop></i>
                                </td>

                            </tr>
                            </template>

                        </tbody>
                    </table>
                    <b-pagination class="mt-2 mb-3" size="sm" align="right" v-model="pagination.currentPage" pills
                        :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                    </b-pagination>
                </div>
            </div>

            <attendance-details :employeeAttendances="employeeAttendances"/>

        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from 'sweetalert2'
import Treeselect from "@riophae/vue-treeselect";
import moment from "moment";
import AttendanceDetails from './AttendanceDetails.vue';

export default {
    name: 'AttendanceList',
    metaInfo: {
        titleTemplate: '%s | Attendance List'
    },
    components: {
    MainLayout,
    BPagination,
    BDropdown,
    BDropdownItem,
    Treeselect,
    AttendanceDetails
},
    data() {
        return {
            showSidebar: false,
            listData: null,
            totlaEmployees: 0,
            showFilter: true,
            search: {
                attendance_date: null,
                employee_code: null,
                employee_id: null,
                check_status: null,
                check_out: null,
                designation_id: null,
                department_id: null,
            },
            flatPickrConfigs: {
                attendance_date: {
                    maxDate: 'today',
                    // mode: "range"
                    // dateFormat: "Y-m-d",
                },
                attendance_time: {
                    enableTime: true,
                    noCalendar: true,
                    dateFormat: "h:i K", // 12-hour + AM/PM
                    //minuteIncrement: 30
                }
            },
            employeeItemInfo: '',
            employeeAttendances: [],
            employeeList: [],
            form:{
                attendance_approval:{
                    attendance_status:null,
                    approval_status:null,
                    attendance_date: null,
                    show_attendance_time: false,
                    attendance_time: null,
                    select_all: false,
                    emp_ids:[],
                    approval_comments:''
                }
            },
            list:{
                attendance_statuses:[],
                attendance_approval_statuses:[]
            }
        }
    },
    created() {
        this.setup_urls();
        this.search.attendance_date = moment().format('YYYY-MM-DD')

    },
    computed:{
        sort_alphabetical_employeeList(){
            return this.employeeList.sort((a,b)=>{
                return a.label.localeCompare(b.label);
            });
        },
        toggle_attendance_approval: function(){

            return this.form.attendance_approval.emp_ids.length?true:false;

        }
    },
    methods: {
        toggleSidebar: function () {
            this.showSidebar = !this.showSidebar
        },
        attendanceDetails: function (attendances) {
            this.employeeAttendances = attendances
        },
        getCheckInStatus: function (attendances) {
            if (attendances && attendances.length) {
                const atttendance = attendances[0]
                return atttendance.attendance_status
            } else {
                return ''
            }
        },
        getLateReason: function (attendances) {
            if (attendances && attendances.length) {
                const atttendance = attendances[0]
                return atttendance.late_reason
            } else {
                return ''
            }
        },
        getLateApproveStatus: function (attendances) {
            if (attendances && attendances.length) {
                const atttendance = attendances[0]
                return atttendance.late_approve_status
            } else {
                return ''
            }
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
        approveLateRemovingRequest: function (item) {
        
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to approve late removing request?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.approveLateRemovingRequestConfirmed(item)
                }
            })
        },
        approveLateRemovingRequestConfirmed: async function (item) {

            let ref = this;
            let jq = ref.jq();

            try {
                const params = Object.assign({ id: item.id })
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/approve_request_for_removing_late_count'), params);
                this.alert(res.msg)
                this.getAttendanceEmployees();
                
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }

        },
        rejectLateRemovingRequest: function (item) {
        
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to reject late removing request?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.rejectLateRemovingRequestConfirmed(item)
                }
            })
        },
        rejectLateRemovingRequestConfirmed: async function (item) {

            let ref = this;
            let jq = ref.jq();

            try {
                const params = Object.assign({ id: item.id })
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/reject_request_for_removing_late_count'), params);
                this.alert(res.msg)
                this.getAttendanceEmployees();
                
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }

        },
        getCheckOutStatus: function (attendances) {
            if (attendances && attendances.length) {
                const atttendancesArray = attendances.filter(item => item.attendance_type === 'Out')
                const atttendance = atttendancesArray[atttendancesArray.length - 1]
                if (atttendance) {
                    return atttendance.attendance_status
                } else {
                    return ''
                }
            } else {
                return ''
            }
        },
        getCheckOutEarlyLeaVeReason: function (attendances) {
            if (attendances && attendances.length) {
                const atttendancesArray = attendances.filter(item => item.attendance_type === 'Out')
                const atttendance = atttendancesArray[atttendancesArray.length - 1]
                if (atttendance) {
                    return atttendance.early_leave_reason ? atttendance.early_leave_reason.reason : ''
                } else {
                    return ''
                }
            } else {
                return ''
            }
        },
        getCheckInTime: function (attendances) {
            if (attendances && attendances.length) {
                const atttendance = attendances[0]
                return atttendance.attendance_datetime
            } else {
                return ''
            }
        },
        getCheckOutTime: function (attendances) {
            if (attendances && attendances.length) {
                const atttendancesArray = attendances.filter(item => item.attendance_type === 'Out')
                const atttendance = atttendancesArray[atttendancesArray.length - 1]
                if (atttendance) {
                    return atttendance.attendance_datetime
                } else {
                    return ''
                }
            } else {
                return ''
            }
        },
        getCheckInIp: function(attendances){

            if (attendances.length > 0) {
            try {
                let agentData = JSON.parse(attendances[0].agent_data);
                return `IP: ${agentData.ip}, Latitude: ${agentData.lat}, Longitude: ${agentData.long}`;
            } catch (e) {
                console.error('Error parsing agent data:', e);
                return 'No attendance data';
            }
            }
            return 'No attendance data';

        },
        getCheckOutIp: function(attendances){

            if (attendances && attendances.length) {
                const atttendancesArray = attendances.filter(item => item.attendance_type === 'Out')
                const atttendance = atttendancesArray[atttendancesArray.length - 1]
                if (atttendance) {
                    return atttendance.ip_address
                } else {
                    return ''
                }
            } else {
                return ''
            }

        },
        clearSearchData() {
            this.search.search = {
                attendance_date: null,
                check_status: null,
                designation_id: null,
                department_id: null,
            }

            this.searchData()
        },
        searchData() {
            this.getAttendanceEmployees();
        },
        getAttendanceEmployees: async function () {
            let ref = this;
            let jq = ref.jq();

            try {

                ref.wait_me('.wait-me')
                const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/attendance_employee_list'), params);

                this.listData = res.data.employees.data
                this.totlaEmployees = res.data.totla_employees
                this.paginationData(res.data.employees)

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            } finally {
                ref.wait_me('.wait-me', 'hide')
            }
        },
        getEmployees: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list'));
                if (res.data.employees.length) {
                    this.employeeList = res.data.employees.map(item => {
                        return {
                            id: item.id,
                            label: `${item.first_name} ${item.last_name}`,
                        }
                    })
                }

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        deleteData: async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteDataConfirmed(item)
                }
            })
        },
        deleteDataConfirmed: async function (item) {
            let ref = this;
            let jq = ref.jq();
            try {
                let qstr = { id: item.id }
                let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_employee"), qstr);
                ref.alert(res.msg);
                this.getAttendanceEmployees();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        employeeDetails: async function (item) {
            this.$router.push(`/hr/employees/details/${this.hash_id(item.id)}`);
        },
        onProgress(event) {
            console.log(`Processed: ${event} / 100`);
        },
        hasGenerated() {
            alert("PDF generated successfully!");
        },
        downloadAppointmentLetter: function (item) {
            console.log('item', item)
            this.employeeItemInfo = item
            this.$refs.employeeAppointmentLetterPdf.generatePdf();
        },
        toggle_select_all: function(){

            let ref=this;

            if(ref.form.attendance_approval.select_all){

                ref.listData.forEach(i=>{
                    ref.form.attendance_approval.emp_ids.push(i.id);
                });
                
            }else{
                ref.form.attendance_approval.emp_ids=[];
            }

        },
        toggle_check_all: function(){

            let ref=this;

            if(ref.listData.length==ref.form.attendance_approval.emp_ids.length){
                ref.form.attendance_approval.select_all=true;
            }else{
                ref.form.attendance_approval.select_all=false;
            }

        },
        init_data: async function(){

            let ref = this;
            let jq = ref.jq();

            try {

                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/attendance_list_init_data'));
                ref.list.attendance_statuses=res.data.attendance_statuses;
                ref.list.attendance_approval_statuses=res.data.attendance_approval_statuses;

            } catch (error) {
                this.alert(ref.err_msg(error), 'error');
            }

        },
        toggle_attendance_time_picker: function(){

            let ref=this;

            ref.form.attendance_approval.attendance_time=null;

            let att_status=ref.form.attendance_approval.attendance_status;

            console.log(att_status);

            if([51, 52].includes(att_status)){
                ref.form.attendance_approval.show_attendance_time=false;
            }else if(att_status){
                ref.form.attendance_approval.show_attendance_time=true;
            }else{
                ref.form.attendance_approval.show_attendance_time=false;
            }

        },
        submit_emp_attendance_approval: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/approve_employee_attendance');

            let f=ref.form.attendance_approval;
            f.attendance_date=ref.search.attendance_date;

            ref.wait_me('#attendance-list-wrapper');

            try {

                let res = await jq.post(url, f);
                ref.alert(res.msg);
                ref.reset_attendance_approval_form();
                ref.searchData();                

            } catch (error) {
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('#attendance-list-wrapper', 'hide');
            }


        },
        reset_attendance_approval_form: async function(){

            let f=this.form.attendance_approval;

            f.attendance_status=null;
            f.approval_status=null;
            f.attendance_date=null;
            f.show_attendance_time=false;
            f.attendance_time=null;
            f.select_all=false;
            f.emp_ids=[];
            f.approval_comments='';

        },
        get_att_approval_status: function(attendances){

            let approval_status={
                id: 0,
                name: 'Pending'
            }

            if(attendances && attendances[0] && attendances[0].approval_status){
                approval_status=attendances[0].approval_status; 
            }

            return approval_status;

        }
    },
    mounted(){
        this.init_data();
        this.getEmployees();
        this.searchData();
    }
}
</script>

<style>
span.avatar{
    height: 28px;
    width: 28px;
    background-color: transparent;
    border: 0.5px solid blueviolet;
    border-radius: 50%;
    font-size: 10px;
    padding: 5px 6px;
}

img.avatar{
    height: 28px;
    width: 28px;
    background-color: transparent;
    border: 0.5px solid blueviolet;
    border-radius: 50%;
}
</style>