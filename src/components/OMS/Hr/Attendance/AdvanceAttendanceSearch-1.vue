<template>
    <section>
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Advance Attendance Search</span>
            </div>

            <div class="card mb-3" v-show="showFilter">
                <div class="card-body">
                    <div class="form-row mt-1">
                        <div class="col-md-3 col-sm-6">
                            <flat-pickr class="form-control" v-model="search.attendance_date"
                                :config="flatPickrConfigs.attendance_date" placeholder="Select Attendance Date">
                            </flat-pickr>
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <input type="text" v-model="search.employee_code" class="form-control" placeholder="Enter Empoyee Code">
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.employee_id" :options="employeeDropdownList" placeholder="Select Employee" autocomplete="off"/>
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.entry_point" :options="entryPointList" placeholder="Select Entry Point" autocomplete="off"/>
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <div class="form-row">
                                <div class="col-md-6">
                                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()">
                                        <i class="fa fa-search"></i> Search
                                    </button>
                                </div>
                                <div class="col-md-6">
                                    <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom" @click="clearSearchData()">Clear</button>
                                </div>
                            </div>
                        </div>
                        <!-- <div class="col-md-4 col-sm-6 text-right">
                            <router-link to="/hr/attendance/import" class="btn btn-label-secondary btn-sm">Import Attendance
                            </router-link>
                        </div> -->
                    </div>
                </div>
            </div>

            <div class="card" v-if="listData && listData.length">
                <div class="row">
                    <div class="col-md-9">
                        <h5 class="card-header pb-0">Employee Attendance</h5>
                        <span @click="getAttendanceEmployees()" class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand"
                            v-html="'Total - ' + totlaRow"></span>
                    </div>
                    <div class="col-md-3 card-body text-right">
                    </div>
                </div>
                <div class="text-nowrap table-responsive">
                    <table class="table wait-me">
                        <thead class="table-light">
                            <tr>
                                <th>SL#</th>
                                <th>Employee Name</th>
                                <th>Designation</th>
                                <th>Date</th>
                                <th>Check Time</th>
                                <th>Type</th>
                                <th>Entry Point</th>
                                <!-- <th></th> -->
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0">
                            <tr v-if="listData === null">
                                <td class="text-center text-warning" colspan="7">Loading data...</td>
                            </tr>
                            <tr v-else-if="listData && !listData.length">
                                <td class="text-center text-danger" colspan="7">Found no data</td>
                            </tr>
                            <tr v-else v-for="(item, index) in listData" :key="index">
                                <td>{{index + pagination.slOffset}}</td>
                                <td>
                                    <div v-if="item.employee">
                                        <span v-html="`${item.employee.first_name} ${item.employee.last_name}`"></span><br/>
                                        <router-link :to="`/hr/employees/details/${hash_id(item.employee.id)}`" v-tooltip="'Employee Code'" class="badge rounded-pill bg-label-primary">{{item.employee.employee_code}}</router-link>
                                    </div>
                                </td>
                                <td><span v-if="item.employee && item.employee.designation" v-html="item.employee.designation.name"></span></td>
                                <td>
                                    <span  v-if="item.attendance_datetime" v-html="dDate(item.attendance_datetime)"></span>
                                </td>
                                <td>
                                    <div v-if="item.attendance_datetime">
                                        <span v-html="dTime(item.attendance_datetime)"
                                            class="mr-2"></span>
                                        <span v-if="item.attendance_status" v-html="item.attendance_status.name"
                                            :class="`badge rounded-pill bg-${item.attendance_status.color_name}`"></span>
                                        <span v-if="item.late_approve_status" v-html="item.late_approve_status"
                                            class="badge rounded-pill ml-1" :class="lateApprovalStatusColor(item.late_approve_status)" v-tooltip="'Late approval status'"></span>
                                        <i class="fa fa-info-circle text-info ml-1" v-if="item.late_reason" v-tooltip="`Reason for Late: ${item.late_reason}`"></i>
                                        <i class="fa fa-check-square ml-2 text-success hand" v-if="item.late_approve_status == 'Pending'" @click="approveLateRemovingRequest(item)" v-tooltip="'Click to approve request for removing late count'"></i>
                                        <i class="fa fa-window-close ml-2 text-danger hand" v-if="item.late_approve_status == 'Pending'" @click="rejectLateRemovingRequest(item)" v-tooltip="'Click to reject request for removing late count'"></i>
                                        <i class="fa fa-info-circle text-info ml-1" v-if="item.early_leave_reason" v-tooltip="item.early_leave_reason.reason"></i>
                                    </div>
                                </td>
                                <td>
                                    <span class="badge rounded-pill ml-1"
                                    :class="item.attendance_type === 'In' ? 'bg-label-success' : 'bg-label-danger'"
                                    v-html="item.attendance_type"></span>
                                </td>
                                <td>
                                    <span v-if="item.entry_point === 100">
                                        <i class="fa fa-desktop"></i>
                                        <small class="ml-2">Computer</small>
                                    </span>
                                    <span v-else-if="item.entry_point === 200">
                                        <i class="fa fa-mobile"></i>
                                        <small class="ml-2">Mobile</small>
                                    </span>
                                    <span v-else-if="item.entry_point === 300">
                                        <i class="fa fa-tablet"></i>
                                        <small class="ml-2">Tablet</small>
                                    </span>
                                    <span v-else v-html="item.entry_point"></span>
                                    <br>
                                    <small v-html="'IP: '+item.ip_address"></small>
                                </td>
                                <!-- <td>
                                    <i class='bx bx-chevron-right font-size-24 text-primary-link hand' @click="attendanceDetails(item.employee_attendances)" v-b-toggle.sidebar-backdrop></i>
                                </td> -->
                            </tr>
                        </tbody>
                    </table>
                    <b-pagination class="mt-1 mr-1" size="sm" align="right" v-model="pagination.currentPage" pills
                        :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                    </b-pagination>
                </div>
            </div>

            <!-- <attendance-details :employeeAttendances="employeeAttendances"/> -->

        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from 'sweetalert2'
import Treeselect from "@riophae/vue-treeselect";
import moment from "moment";
// import AttendanceDetails from './AttendanceDetails.vue';

export default {
    name: 'AdvanceAttendanceSearch',
    metaInfo: {
        titleTemplate: '%s | Advance Attendance Search'
    },
    components: {
    MainLayout,
    BPagination,
    BDropdown,
    BDropdownItem,
    Treeselect,
    // AttendanceDetails
},
    data() {
        return {
            showSidebar: false,
            listData: null,
            totlaRow: 0,
            showFilter: true,
            search: {
                attendance_date: null,
                employee_code: null,
                employee_id: null,
                entry_point: null,
                check_status: null,
                check_out: null,
                designation_id: null,
                department_id: null,
            },
            flatPickrConfigs: {
                attendance_date: {
                    maxDate: 'today',
                    mode: "range",
                    dateFormat: "d.m.Y",
                }
            },
            employeeItemInfo: '',
            employeeAttendances: [],
            employeeList: [],
            employeeDropdownList: [],
        }
    },
    created() {
        this.setup_urls();
        this.search.attendance_date = moment().format('YYYY-MM-DD')

    },
    mounted() {
        this.getEmployeeDropdownList()
        // this.getEmployees()
    },
    methods: {
        lateApprovalStatusColor: function (statusName) {
            if (statusName == 'Pending') {
                return 'bg-label-warning'
            } else if (statusName == 'Approved') {
                return 'bg-label-success'
            } else if (statusName == 'Rejected') {
                return 'bg-label-danger'
            }
        },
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
        clearSearchData() {
            this.search = {
                attendance_date: null,
                employee_code: null,
                employee_id: null,
                entry_point: null,
                check_status: null,
                check_out: null,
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
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/advance_attendance_search_employee_list'), params);

                this.listData = res.data.attendances.data
                this.totlaRow = res.data.totla_row
                this.paginationData(res.data.attendances)

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                ref.wait_me('.wait-me', 'hide')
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
        getEmployeeDropdownList: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_dropdown_list'));
                this.employeeDropdownList = res.data.employees

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        // getEmployees: async function () {
        //     let ref = this;
        //     let jq = ref.jq();

        //     try {
        //         let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list'));
        //         if (res.data.employees.length) {
        //             this.employeeList = res.data.employees.map(item => {
        //                 return {
        //                     id: item.id,
        //                     label: `${item.first_name} ${item.last_name}`,
        //                 }
        //             })
        //         }

        //     } catch (error) {
        //         this.alert(ref.err_msg(error), 'error')
        //     }
        // },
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
    }
}
</script>

<style>

</style>