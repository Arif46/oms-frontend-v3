<template>
    <section>
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
             <span class="text-dark text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark text-bold-600">Employees </span> <i class='bx bxs-right-arrow-alt'></i>
                <span class="text-dark">Advance Attendance Search</span>
            </div>

            <div class="card mb-3" v-show="showFilter" style="background:#EFEFEF">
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
                            <treeselect v-model="search.employee_id" :options="employeeDropdownList" placeholder="Select Employee Name" autocomplete="off"/>
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.entry_point" :options="entryPointList" placeholder="Select Entry Point" autocomplete="off"/>
                        </div>

                        <!-- <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.attendance_status" :options="attendance_statuses" placeholder="Select Attendance Status" autocomplete="off"/>
                        </div> -->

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

                    </div>
                </div>
            </div>

            <div class="card" v-if="listData && listData.length" style="background:#EFEFEF;padding:10px">

                <table class="table table-borderless wait-me" v-if="employeeItemInfo">
                    <tbody class="table-border-bottom-0">
                        <tr class="text-black">
                            <td>
                                <h5 class="text-black text-gradient text-bold-800 mt-3 pb-0 mb-0">Employee Attendance</h5>
                                <span @click="getAttendanceEmployees()" class="badge rounded-pill bg-label-primary hand" v-html="`Total - ${totlaRow} Days`"></span>
                            </td>
                            <td>
                                <b v-html="`Name: ${employeeItemInfo.first_name} ${employeeItemInfo.last_name}`"></b><br/>
                                <router-link :to="`/hr/employees/details/${hash_id(employeeItemInfo.id)}`" v-tooltip="'Employee Code'" class="badge rounded-pill bg-label-primary">{{employeeItemInfo.employee_code}}</router-link><br/>
                                <b v-if="employeeItemInfo.designation" v-html="`Designation: ${employeeItemInfo.designation.name}`"></b>
                            </td>
                            <td>
                                <b>Total working days: {{ total_working_days }}</b><br/>
                                <b class="text-success">On time: {{ attendance_summery.on_time }}</b>
                                <b class="ms-2 text-warning">Late: {{ attendance_summery.late }}</b>
                                <b class="ms-2 text-danger">Absent: {{ attendance_summery.absent }}</b>
                                <b class="ms-2 text-secondary">On Leave: {{ attendance_summery.on_leave }}</b>
                            </td>
                            <td class="pb-2">
                                <a :href="download_url" download v-tooltip="'Download to excel'" class="me-1">
                                    <i class="fa fa-cloud-download text-secondary font-size-22 icon-hover" aria-hidden="true"></i>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div class="text-nowrap table-responsive mt-3">
                    <table class="table wait-me">
                        <thead class="table-light">
                            <tr>
                                <th>SL#</th>
                                <th>Date</th>
                                <th class="text-center">Status</th>
                                <th>Check In</th>
                                <th>Check Out</th>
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
                                    <span v-if="item.attendance_date" v-html="dDate(item.attendance_date)"></span>
                                </td>

                                <td class="text-center">
                                    {{ item.attendance_status }}
                                </td>

                                <td>
                                    <div v-if="item.checkIn">
                                        <span v-html="dTime(item.checkIn.attendance_datetime)"
                                            class="mr-2"></span>

                                        <span v-if="item.checkIn.attendance_status" v-html="item.checkIn.attendance_status.name"
                                            :class="`badge rounded-pill bg-${item.checkIn.attendance_status.color_name}`"></span>

                                        <span v-if="item.checkIn.late_approve_status" v-html="item.checkIn.late_approve_status"
                                            class="badge rounded-pill ml-1" :class="lateApprovalStatusColor(item.checkIn.late_approve_status)" v-tooltip="'Late approval status'"></span>

                                        <i class="fa fa-info-circle text-info ml-1" v-if="item.checkIn.late_reason" v-tooltip="`Reason for Late: ${item.checkIn.late_reason}`"></i>

                                        <i class="fa fa-check-square ml-2 text-success hand" v-if="item.checkIn.late_approve_status == 'Pending'" @click="approveLateRemovingRequest(item)" v-tooltip="'Click to approve request for removing late count'"></i>

                                        <i class="fa fa-window-close ml-2 text-danger hand" v-if="item.checkIn.late_approve_status == 'Pending'" @click="rejectLateRemovingRequest(item)" v-tooltip="'Click to reject request for removing late count'"></i>

                                        <i class="fa fa-info-circle text-info ml-1" v-if="item.checkIn.early_leave_reason" v-tooltip="item.checkIn.early_leave_reason.reason"></i>

                                    </div>
                                </td>
                                <td>
                                    <div v-if="item.checkOut">
                                        <span v-html="dTime(item.checkOut.attendance_datetime)"
                                            class="mr-2"></span>
                                        <span v-if="item.checkOut.attendance_status" v-html="item.checkOut.attendance_status.name"
                                            :class="`badge rounded-pill bg-${item.checkOut.attendance_status.color_name}`"></span>
                                        <span v-if="item.checkOut.late_approve_status" v-html="item.checkOut.late_approve_status"
                                            class="badge rounded-pill ml-1" :class="lateApprovalStatusColor(item.checkOut.late_approve_status)" v-tooltip="'Late approval status'"></span>
                                        <i class="fa fa-info-circle text-info ml-1" v-if="item.checkOut.late_reason" v-tooltip="`Reason for Late: ${item.checkOut.late_reason}`"></i>
                                        <i class="fa fa-check-square ml-2 text-success hand" v-if="item.checkOut.late_approve_status == 'Pending'" @click="approveLateRemovingRequest(item)" v-tooltip="'Click to approve request for removing late count'"></i>
                                        <i class="fa fa-window-close ml-2 text-danger hand" v-if="item.checkOut.late_approve_status == 'Pending'" @click="rejectLateRemovingRequest(item)" v-tooltip="'Click to reject request for removing late count'"></i>
                                        <i class="fa fa-info-circle text-info ml-1" v-if="item.checkOut.early_leave_reason" v-tooltip="item.checkOut.early_leave_reason.reason"></i>
                                    </div>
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

                                    <template v-if="item.ip_address">
                                        <br>
                                        <small v-html="'IP: '+item.ip_address"></small>
                                    </template>

                                </td>

                            </tr>
                        </tbody>
                    </table>

                    <b-pagination class="mt-2 mr-1" size="sm" align="right" v-model="pagination.currentPage" pills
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
import Hashids from 'hashids';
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
            total_working_days: 0,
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
                attendance_status: null
            },
            flatPickrConfigs: {
                attendance_date: {
                    maxDate: 'today',
                    mode: "range",
                    // dateFormat: "Y-m-d",
                    dateFormat: "d.m.Y",
                }
            },
            employeeItemInfo: '',
            employeeAttendances: [],
            employeeList: [],
            employeeDropdownList: [],
            attendance_summery: '',
            list:{
                attendance_statuses: [
                    'On Time', 'Late', 'Weekend', 'On Leave', 'Absent', 'Holiday' 
                ]
            }
        }
    },
    created() {
        this.setup_urls();
        // this.search.attendance_date = moment().format('YYYY-MM-DD')
        this.search.attendance_date = moment().format('DD.MM.YYYY')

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
        clearSearchData(){

            this.search = {
                attendance_date: null,
                employee_code: null,
                employee_id: null,
                entry_point: null,
                check_status: null,
                check_out: null,
                designation_id: null,
                department_id: null,
                attendance_status: null,
            }

            this.searchData();

        },
        searchData() {

            if (this.search.employee_code || this.search.employee_id) {
                this.getAttendanceEmployees();
            } else {
                this.alert('Employee code or name field is required', 'error')
                return;
            }

        },
        getAttendanceEmployees: async function () {
            let ref = this;
            let jq = ref.jq();

            try {

                ref.wait_me('.wait-me');

                let url=ref.apiUrl('api/v1/client/ajax/advance_attendance_search_employee_list_v4');

                const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: 50 });

                let res = await jq.get(url, params);

                this.employeeItemInfo = res.data.employee;
                this.total_working_days = res.data.total_working_days;
                this.attendance_summery = res.data.attendance_summery;
                this.listData = res.data.attendances.data;

                // console.log('this.listData', this.listData)

                this.totlaRow=res.data.totla_row;
                this.paginationData(res.data.attendances);
                this.gen_download_url();

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.wait-me', 'hide');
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
        gen_download_url: function () {
            var ref=this;
            var jq=this.jq();
            var hash_ids  = new Hashids('sams_pay_export_hash_salt', 30);
            var company_id = ref.auth_user.company_id;
            this.download_url = ref.apiUrl('download/download_employee_advance_attendance_search_report/'+hash_ids.encode(company_id));
            this.search.auth_id = ref.auth_user.id
            var search_query = jq.param(this.search)
            this.download_url += '?' + search_query

        },
    },
    computed:{
        attendance_statuses: function(){
            return this.list.attendance_statuses.map(i=>{
                return {
                    id: i,
                    label: i
                };
            });
        }
    }
}
</script>

<style scoped>
.bg-success{
    background-color: #13426C !important;
    color: #fff !important;
}
</style>
