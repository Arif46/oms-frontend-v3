<template>
<main-layout>

    <div class="breadcrumb-wrapper mb-3">
        <span class="text-secondary text-bold-600">
            HR
           <i class='bx bxs-right-arrow-alt'></i>
        </span>
        <span class="text-dark">
            User
           <i class='bx bxs-right-arrow-alt'></i>
        </span>
        <span class="text-dark">
            Account
        </span>
    </div>

    <div v-if="flag.is_employee===null" class="text-center mt-5">
        <h3 class="text-primary">Loading user information...</h3>
    </div>

    <template  v-else-if="flag.is_employee">

        <div class="form-row leave-app-details">

            <!--Start Personal Information -->
            <div class="col-xs-12 col-sm-6 col-md-3" id="emp-details">
                <div class="card mb-4" style="height: 100%;">
                    <div class="card-body">
                        <h4 class="text-center text-primary">Personal Information</h4>

                        <div class="card-action-element btn-pinned"></div>

                        <span v-if="info.employee=='uninitiated'">Loading...</span>
                        <span class="d-block text-danger text-center" v-else-if="info.employee===null">
                            Found no personal / employment information.
                        </span>

                        <div class="personal-info-wrapper" v-if="info.employee && info.employee!='uninitiated'">

                            <div class="d-flex justify-content-center">
                                <div class="profile_pic" v-if="cn(info, 'employee.avatar_url', null)">
                                    <img :src="info.employee.avatar_url" alt="Avatar Image" class="img-fluid rounded-circle">
                                </div>
                            </div>

                            <small class="text-muted text-uppercase">About</small>

                            <ul class="list-unstyled mb-0 mt-3">
                                <li class="d-flex align-items-center mb-3 text-primary">
                                    <i class="bx bx-user"></i>
                                    <span class="fw-semibold mx-2">Full Name:</span>
                                    <span v-html="cn(info.employee, 'first_name', 'Loading...')"></span>
                                    <span class="ms-1" v-html="cn(info.employee, 'last_name', '')"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="cn(info.employee,'email', null)">
                                    <i class="bx bx-envelope"></i>
                                    <span class="fw-semibold mx-2">Email:</span>
                                    <span v-html="info.employee.email"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="cn(info.employee,'gender', null)">
                                    <i class="fa fa-genderless" aria-hidden="true"></i>
                                    <span class="fw-semibold mx-2">Gender:</span> <span v-html="info.employee.gender"></span>
                                </li>
                                <li class="d-flex align-items-center mb-3" v-if="cn(info.employee, 'religion', null)">
                                    <i class='bx bx-moon'></i>
                                    <span class="fw-semibold mx-2">Religion:</span> <span v-html="info.employee.religion"></span>
                                </li>

                                <li class="d-flex align-items-center mb-0" v-if="cn(info.employee, 'nationality', null)">
                                    <i class="bx bx-flag"></i>
                                    <span class="fw-semibold mx-2">Nationality: </span>
                                    <img :src="info.employee.nationality.flag_url" width="35" height="35" class="rounded-circle"/>
                                    <span class="ms-2" v-html="info.employee.nationality.name"></span>
                                </li>

                            </ul>

                        </div>

                        <!-- /class='personal-info-wrapper' -->

                    </div>
                </div>
            </div>
            <!--End Personal Information -->

            <!--Start Account Information -->
            <div class="col" id="leave-app-details">

                <div class="card p-2" style="height: 100%;">
                    <!-- <strong class="text-primary">Leave Applications:</strong> -->
                    <!-- <h4 class="text-center text-primary">Leave Applications</h4> -->
                  

                       <!--Start Leave Applications -->
                    <div class="leave-apps-wrapper mt-4">

                        <div class="d-flex justify-content-between">
                            <strong class="text-primary">Leave Applications:</strong>
                            <!-- <button class="btn btn-sm btn-outline-info">Add New</button> -->
                            <button class="btn btn-secondary btn-sm" @click="showLeaveApplicationAddOrUpdateModal()">
                                <i class="fa fa-plus"></i>
                                Add New
                            </button>
                        </div>
                        
                        <table class="table table-sm table-light mt-2">
                            <thead class="table-light">
                                <tr>
                                    <th>Leave Type</th>
                                    <!-- <th>Reason</th>
                                    <th>Leave Dates</th> -->
                                    <th>Approved</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(leaveApp, index) in empLeaveApplications" :key="index">
                                    <td>
                                        <span class="text-bold-500" v-if="leaveApp.leave_type" v-html="leaveApp.leave_type.name"></span><br/>
                                        <small v-if="leaveApp.date_of_application" v-tooltip="'Application Date'" v-html="dDate(leaveApp.date_of_application)"></small>
                                    </td>
                                    <!-- <td>
                                        <small v-html="leaveApp.reason_for_leave"></small>
                                    </td>
                                    <td>
                                        <span v-if="leaveApp.start_date">
                                            <small v-html="dDate(leaveApp.start_date)"></small>
                                        </span> - 
                                        <span v-if="leaveApp.end_date">
                                            <small v-html="dDate(leaveApp.end_date)"></small>
                                        </span>
                                    </td> -->
                                    <!-- <td>
                                        <span v-if="leaveApp.supervisor_approval_status === 'Approved' && leaveApp.hr_approval_status === 'Approved'" class="badge rounded-pill bg-label-success">Approved</span>
                                        <span v-else class="badge rounded-pill bg-label-warning">Pending</span>
                                    </td> -->
                                    <td class="align-middle">
                                        <i v-if="leaveApp.supervisor_approval_status === 'Approved'" v-tooltip="'Approved by Supervisor'" class='bx bx-check text-warning'></i>
                                        <i v-if="leaveApp.hr_approval_status === 'Approved'" v-tooltip="'Approved by HR'" class='bx bx-check text-success'></i>
                                    </td>
                                    <td class="align-middle">
                                        <b-dropdown size="sm" variant="link" class="text-dark"
                                            toggle-class="text-decoration-none" no-caret>

                                            <template #button-content>
                                                <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                            </template>

                                            <b-dropdown-item title="Details" href="javascript:void(0)"
                                                @click="goToDetails(leaveApp)">
                                                <i class="fa fa-eye mr-50 text-primary"></i> Details
                                            </b-dropdown-item>

                                            <b-dropdown-item 
                                                v-if="leaveApp.hr_approval_status !== 'Approved' || (auth_user.user_type === 'super_admin' || auth_user.user_type === 'system_admin')"
                                                title="Details" 
                                                href="javascript:void(0)"
                                                @click="editData(leaveApp)"
                                                >
                                                <i class="fa fa-edit mr-50 text-primary"></i> Edit
                                                </b-dropdown-item>

                                                <b-dropdown-item 
                                                v-if="leaveApp.hr_approval_status !== 'Approved' || (auth_user.user_type === 'super_admin' || auth_user.user_type === 'system_admin')"
                                                title="Delete" 
                                                href="javascript:void(0)"
                                                @click="deleteData(leaveApp)"
                                                >
                                                <i class="fa fa-trash text-danger mr-50"></i> Delete
                                            </b-dropdown-item>
                                        </b-dropdown>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <!--End Leave Applications -->

                    <b-modal ref="leaveApplicationAddOrUpdateModal" class="leave-app-form" centered hide-footer>
                        <template #modal-title>
                            <span class="text-primary">{{ leave_app.id ? 'Update' : 'Add New' }} Leave Application</span>
                        </template>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label class="form-label" for="level">Date of Application <span class="text-danger">*</span></label>
                                    <flat-pickr
                                        id="edit_end_date"
                                        v-model="leave_app.date_of_application"
                                        :config="flatpickr_init"
                                        class="form-control"
                                        placeholder="Date of Application"
                                    />
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                <label class="form-label">Leave Type</label>
                                <treeselect v-model="leave_app.leave_type_id" :options="leaveTypesDropdownList"
                                    placeholder="Select Leave Type" />
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label class="form-label" for="level">Start Date Time <span class="text-danger">*</span></label>
                                    <div class="form-row">
                                        <div class="col mb-1">
                                            <flat-pickr
                                                id="start_date"
                                                v-model="leave_app.start_date"
                                                :config="flatpickr_init1"
                                                class="form-control"
                                                placeholder="Select Start Date"
                                            />
                                        </div>
                                        <div class="col mb-1">
                                            <treeselect
                                                :options="officeWiseTimetList"
                                                placeholder="Select Start Time"
                                                v-model="leave_app.start_time"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label class="form-label" for="level">End Date Time <span class="text-danger">*</span></label>
                                    <div class="form-row">
                                        <div class="col mb-1">
                                            <flat-pickr
                                                id="end_date"
                                                v-model="leave_app.end_date"
                                                :config="flatpickr_init2"
                                                class="form-control"
                                                placeholder="Select End Date"
                                            />
                                        </div>
                                        <div class="col mb-1">
                                            <treeselect
                                                :options="officeWiseEndTimetList"
                                                placeholder="Select End Time"
                                                v-model="leave_app.end_time"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label class="form-label">Attachment</label>
                                    <input type="file" class="form-control form-control-sm" placeholder="Add application attachment" v-on:change="leaveAttachment"/>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label class="form-label">Reason for Leave</label>
                                    <textarea v-model="leave_app.reason_for_leave" class="form-control" rows="3" placeholder="Enter reason for leave here..."></textarea>
                                </div>
                            </div>
                        </div>
                        <div class="row mt-1">
                            <div class="col text-right">
                                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                                v-on:click="$refs.leaveApplicationAddOrUpdateModal.hide()">Cancel</button>
                                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light"
                                v-if="leave_app.id" v-on:click="saveData()">Update</button>
                                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-else
                                v-on:click="saveData()">Save</button>
                            </div>
                        </div>
                    </b-modal>

                </div>

                

            </div>
            <!--End Account Information -->

            <!--Start Office Details -->
            <div class="col-4" id="office-details">

                <div class="card p-4">

                    <div class="row">
                        <div class="col">
                            <h4 class="text-primary text-center">Account Information</h4>
                        </div>
                    </div>

                    <div class="row">
                        <div class="col">
                            <strong>Email: </strong>
                            <span v-html="cn(info, 'user.email', 'Loading...')"></span>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col">
                            <strong>Username: </strong>
                            <span v-html="cn(info, 'user.username', 'Loading...')"></span>
                        </div>
                    </div>

                </div>

                <div class="card p-4 mt-2">

                    <div class="row">
                        <div class="col">
                            <h4 class="text-primary text-center">Office Details</h4>
                        </div>
                    </div>

                    <span v-if="info.employee=='uninitiated'">Loading...</span>
                    <span class="d-block text-danger text-center" v-else-if="info.employee===null">
                        Found no office information.
                    </span>

                    <div v-else class="office-details-wrapper">

                        <div class="row">
                            <div class="col">
                                <strong>Assigned Office: </strong>
                                <span v-html="cn(info, 'employee.office.name', 'Loading...')"></span>
                            </div>
                        </div>

                        <div class="row" v-if="cn(info, 'employee.office.start_time', null)">
                            <div class="col">
                                <strong>Start Time: </strong>
                                <span v-html="parse_only_time(info.employee.office.start_time)"></span>
                            </div>
                        </div>

                        <div class="row" v-if="cn(info, 'employee.office.end_time', null)">
                            <div class="col">
                                <strong>End Time: </strong>
                                <span v-html="parse_only_time(info.employee.office.end_time)"></span>
                            </div>
                        </div>

                        <div class="mt-2" v-if="info.office_shift">
                            <div>
                                <strong>Start Time: </strong>
                                <span v-html="parse_only_time(info.office_shift.start_time)"></span>
                            </div>
                            <div>
                                <strong>End Time: </strong>
                                <span v-html="parse_only_time(info.office_shift.end_time)"></span>
                            </div>
                        </div>

                    </div>

                 

                </div>

                <div class="card p-4 mt-2 emp-bank-list">
                    <div class="card-header p-0 d-flex justify-content-between">
                        <h4 class="text-primary text-center mb-0">
                            Bank Details                        
                        </h4>
                        <div>
                        <button class="btn btn-secondary btn-sm" @click="show_add_edit_bank_form()">
                            <i class="fa fa-plus"></i>
                            Add New
                        </button>
                        </div>
                    </div>
                    <div class="card-body" style="padding: unset !important;">
                        <div class="text-right mb-2">

                        </div>
                        <table class="table table-sm table-hover">
                            <thead>
                                <tr class="table-light">
                                    <th>SL</th>
                                    <th>Account Details</th>
                                    <th class="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-if="list.emp_bank_details===null">
                                    <td colspan="3" class="text-center text-primary">
                                        Loading...
                                    </td>
                                </tr>
                                <!-- <tr v-else-if="list.emp_bank_details && !list.emp_bank_details.length">
                                    <td colspan="3" class="text-center text-danger">
                                        Found no data
                                    </td>
                                </tr> -->
                                <template v-else-if="cn(list, 'emp_bank_details.length', null)">
                                <tr v-for="(bd, bd_index) in list.emp_bank_details">
                                    <td class="align-middle p-0">
                                        <span class="d-font-size">{{ bd_index+1 }}</span>
                                    </td>
                                    <td class="align-middle">
                                        <span class="d-font-size d-block lh-1">
                                            Acc Name: {{ bd.account_name }} ({{ bd.bank_name }})
                                        </span>
                                         
                                        <span class="d-font-size">
                                            Acc No: {{ bd.account_number }}
                                        </span>
                                    </td>
                                    <td class="align-middle text-center">
                                        <div class="icon-hover" v-on:click="edit_emp_bank_details(bd)">
                                            <i class="fa fa-edit text-primary"></i>
                                        </div>
                                        <div class="icon-hover" v-on:click="delete_emp_bank_details(bd)">
                                            <i class="fa fa-trash-o text-danger"></i>
                                        </div>
                                    </td>
                                </tr>
                                </template>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

            
            <!--End Personal Information -->

        </div>

        <div class="form-row">
            <div class="col">
                <div class="card p-4 mt-2 emp-attendances">
                    <div class="card-header p-0 d-flex justify-content-between">
                        <h4 class="text-primary text-center mb-0">
                            Attendance                        
                        </h4>
                    </div>
                    <div class="card-body" style="padding: unset !important;">
                        <div class="text-right mb-2">

                        </div>
                        <table class="table table-sm table-hover table-bordered">
                            <thead>
                                <tr class="table-light">
                                    <th>Date</th>
                                    <th class="text-center">Attendance Status</th>
                                    <th class="align-middle text-center">Attend At</th>
                                    <th class="align-middle text-center">Left At</th>
                                    <th>Correction Request</th>
                                    <th class="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-if="list.attendances===null">
                                    <td colspan="6" class="text-center text-primary">
                                        <h6 class="text-center my-0 text-secondary">
                                            Loading...
                                        </h6>
                                    </td>
                                </tr>

                                <tr v-else-if="!cn(list.attendances, 'length', null)">
                                    <td colspan="6" class="text-center">
                                        <h6 class="text-danger text-center my-0">
                                            Found no data
                                        </h6>                                        
                                    </td>
                                </tr>

                                <template v-else>
                                    <tr v-for="(row) in list.attendances">

                                        <td class="align-middle">
                                            <span v-if="row.attendance_date">
                                                {{ dDate(row.attendance_date) }}
                                            </span>
                                        </td>
                                        <td class="align-middle text-center">
                                            <span class="rounded-pill px-2" :class="attendance_status_color(row.attendance_status)">
                                                {{ row.attendance_status }}
                                            </span>                                           
                                        </td>
                                        <td class="align-middle text-center">
                                            <span v-if="row.attend_at">
                                                {{ dTime(row.attend_at) }}
                                            </span>                                           
                                        </td>
                                        <td class="align-middle text-center">
                                            <span v-if="row.left_at">
                                                {{ dTime(row.left_at) }}
                                            </span>
                                        </td>
                                        <td>
                                            <div v-if="cn(row, 'correction_request.reason', null)">
                                                <strong>Correction Reason:</strong>
                                                <p>
                                                    {{ row.correction_request.reason }}
                                                </p>
                                                <strong>Approval Status:</strong>
                                                <div>
                                                    <span class="rounded-pill px-2" :class="attendance_correction_status_color(row.correction_request.status)">
                                                        {{ row.correction_request.status }}
                                                    </span>
                                                    <span v-if="row.correction_request.status=='Pending'" class="rounded-pill px-2 bg-white hand ms-1" v-tooltip="'Delete Correction Request'" v-on:click="delete_attendance_correction_request(row)">
                                                        <i class="fa fa-trash-o text-danger"></i>
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="text-center align-middle">
                                            <div class="icon-hover" v-tooltip="'Send Correction Request'" v-on:click="open_attendance_correction_modal(row)">
                                                <i class="fa text-primary" :class="row.correction_request?'fa-paper-plane':'fa-paper-plane-o'" aria-hidden="true"></i>
                                            </div>
                                        </td>
                                    </tr>
                                </template>

                            </tbody>
                        </table>

                        <div class="row mt-2">
                            <div class="col-md-6 col-12 oms-mc">
                                <div class="dataTables_info table-number-of-row">
                                    {{ pagination_str(info.attendance_pagination) }}
                                </div>
                            </div>
                            <div class="col-md-6 col-12 oms-mc oms-mt-2 oms-md-2">
                                <b-pagination v-if="info.attendance_pagination" size="sm oms-pagination" v-model="info.attendance_pagination.current_page" pills
                                :per-page="info.attendance_pagination.per_page" :total-rows="info.attendance_pagination.total" @input="get_attendances">
                                </b-pagination>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>

    </template>

    <div v-else-if="flag.is_employee===false" class="text-center mt-5">
        <h3 class="text-primary">Found no user information.</h3>
    </div>

    <b-modal ref="add_edit_bank_details_modal" centered hide-footer>

        <template #modal-title>
            Add / Edit Bank Details
        </template>

        <div class="add-edit-bank-details">

            <div class="row g-3 mb-1">
                <div class="col">
                    <label class="form-label">
                        Account Name <span class="text-danger">*</span>
                    </label>
                    <input type="text" class="form-control form-control-sm" v-model="form.bank_details.account_name" placeholder="Account Name"/>
                </div>
                <div class="col">
                    <label class="form-label">
                        Account Number <span class="text-danger">*</span>
                    </label>
                    <input type="text" class="form-control form-control-sm" v-model="form.bank_details.account_number" placeholder="Account Number"/>
                </div>
            </div>

            <div class="row g-3 mb-1">
                <div class="col">
                    <label class="form-label">
                        Bank Name
                        <span class="text-danger">*</span>
                    </label>
                    <input type="text" class="form-control form-control-sm" v-model="form.bank_details.bank_name" placeholder="Bank Name"/>
                </div>
                <div class="col">
                    <label class="form-label">
                        Branch Name
                        <span class="text-danger">*</span>
                    </label>
                    <input type="text" class="form-control form-control-sm" v-model="form.bank_details.branch_name" placeholder="Branch Name"/>
                </div>
            </div>

            <div class="row mb-3">
                <div class="col">
                    <label class="form-label">
                        Other Details (Optional)
                    </label>
                    <input type="text" class="form-control form-control-sm" v-model="form.bank_details.other_details" placeholder="Other details here..."/>
                </div>
            </div>
            <div class="row">
                <div class="col text-right">
                    <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.add_edit_bank_details_modal.hide()">Cancel</button>
                    <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light"
                    v-on:click="add_edit_bank_details()">Save</button>
                </div>
            </div>

        </div>

    </b-modal>

    <b-modal ref="modal_attendance_correction_request" hide-footer>
        <template #modal-title>
            Attendance Correction Request
        </template>
        <div class="attendance-correction-form">
            <div class="form-row">
                <div class="col">
                    <textarea class="form-control" rows="3" placeholder="Enter correction reason..." v-model="form.attendance_correction.reason"></textarea>
                </div>
            </div>
            <div class="form-row mt-2">
                <div class="col text-right">
                    <button
                        type="button"
                        class="btn btn-secondary btn-sm waves-effect waves-float waves-light mr-2"
                        v-on:click="$refs.modal_attendance_correction_request.hide()"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        class="btn btn-success btn-sm waves-effect waves-float waves-light"
                        v-on:click="send_attendance_correction_request()"
                    >
                        <i class="fa fa-paper-plane"></i>
                        Send
                    </button>
                </div>
            </div>
        </div>
    </b-modal>

</main-layout>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';

import { BDropdown, BDropdownItem, BPagination } from "bootstrap-vue";
import Swal from 'sweetalert2';
import moment from 'moment';
import Treeselect from "@riophae/vue-treeselect";
import { ref } from 'vue';

export default {
    name: 'LeaveApplicationDetails',
    components:{
        MainLayout,
        BDropdown, BDropdownItem, BPagination,
        Treeselect
    },
    data(){
        return {
            info: {
                employee: 'uninitiated',
                user: null,
                office_shift: null,
                attendance_pagination: {
                    current_page: 1,
                    per_page: 7,
                    total:0
                }
            },
            flag:{
                show_act_logs: true
            },
            list:{
                act_logs: null,
                emp_bank_details: null,
                attendances: null
            },
            leave_app:{
                id: null,
                leave_type_id: null,
                reason_for_leave:'',
                date_of_application: this.dDate(new Date()),
                start_date:'',
                start_time: null,
                end_date:'',
                end_time: null,
                attachment: null,
            },
            flatpickr_init:{
                dateFormat: 'd M Y',
            },
            empLeaveApplications: [],
            flag:{
                is_employee: null
            },
            form:{
                bank_details:{
                    id:'',
                    account_name:'',
                    account_number: '',
                    bank_name:'',
                    branch_name:'',
                    other_details:''
                },
                attendance_correction:{
                    id:'',
                    reason:''
                }
            }
        }
    },
    computed: {
        flatpickr_init1: function () {
            if (this.leave_app.start_date) {
                return {
                    dateFormat: 'd M Y',
                    minDate: this.leave_app.start_date
                }
            } else {
                return {
                    dateFormat: 'd M Y',
                    // minDate: 'today'
                }
            }
        },
        flatpickr_init2: function () {
            if (this.leave_app.start_date) {
                console.log('this.leave_app.start_date', this.leave_app.start_date)
                return {
                    dateFormat: 'd M Y',
                    minDate: this.leave_app.start_date
                }
            } else {
                return {
                    dateFormat: 'd M Y',
                    // minDate: 'today'
                }
            }
        },
        officeWiseTimetList: function () {
            let startTimes = []
            if (this.info.employee && this.info.employee.office) {
                const officeObj = this.info.employee.office

                if (officeObj && officeObj.has_shift) {
                    const officeShift = this.info.employee.office_shift
                    if (officeShift) {
                        const startIndex = this.dropdownList.times.findIndex(item => item.id === officeShift.start_time)
                        const endIndex = this.dropdownList.times.findIndex(item => item.id === officeShift.end_time)
                        const timesObj = this.dropdownList.times.filter((item, index) => startIndex <= index && endIndex >= index)
                        startTimes = timesObj
                    }
                } else {
                    const startIndex = this.dropdownList.times.findIndex(item => item.id === officeObj.start_time)
                    const endIndex = this.dropdownList.times.findIndex(item => item.id === officeObj.end_time)
                    const timesObj = this.dropdownList.times.filter((item, index) => startIndex <= index && endIndex >= index)
                    startTimes = timesObj
                }
            }
            return startTimes
        },
        officeWiseEndTimetList: function () {
            if (this.leave_app.start_time) {
                if (this.officeWiseTimetList && this.officeWiseTimetList.length) {
                    const startIndex = this.officeWiseTimetList.findIndex(item => item.id === this.leave_app.start_time)
                    return this.officeWiseTimetList.filter((item, index) => startIndex <= index)
                } else {
                    return this.officeWiseTimetList
                }
            } else {
                return this.officeWiseTimetList
            }
        }
    },
    methods:{
        leaveAttachment: function(e){
            this.leave_app.attachment = e.target.files[0];
        },
        resetDeparment() {
            this.leave_app = {
                id: null,
                leave_type_id: null,
                reason_for_leave:'',
                date_of_application: this.dDate(new Date()),
                start_date:'',
                start_time: null,
                end_date:'',
                end_time: null,
                attachment: null,
            }
        },
        showLeaveApplicationAddOrUpdateModal() {
            this.resetDeparment()
            this.$refs.leaveApplicationAddOrUpdateModal.show()
        },
        hideAddOrUpdateModal() {
            this.resetDeparment()
            this.$refs.leaveApplicationAddOrUpdateModal.hide()
        },
        goToDetails: function(row){

            let ref=this;            
            let hashed_id=ref.hash_id(row.id);
            ref.$router.push(`/hr/emp/leave-applications/${hashed_id}`);
        },
        editData(item) {
            this.showLeaveApplicationAddOrUpdateModal()
            const leaveAppItem = JSON.parse(JSON.stringify(item))
            this.leave_app = leaveAppItem

            const startTimeObj = this.dropdownList.times.find(data => data.id === this.fTime(leaveAppItem.start_date))
            const endTimeObj = this.dropdownList.times.find(data => data.id === this.fTime(leaveAppItem.end_date))
            
            this.leave_app.start_date = this.dDate(leaveAppItem.start_date)
            this.leave_app.start_time = startTimeObj ? startTimeObj.id : null
            this.leave_app.end_date = this.dDate(leaveAppItem.end_date)
            this.leave_app.end_time = endTimeObj ? endTimeObj.id : null
        },
        saveData: function(){

            let ref=this;
            let jq=ref.jq();
            let form_data = new FormData();

            for(var property in ref.leave_app) {
                if(ref.leave_app[property]){
                    form_data.append(property, ref.leave_app[property]);
                }
            }

            ref.wait_me('.leave-app-form');

            jq.ajax({
                type: "POST",
                enctype: 'multipart/form-data',
                url: ref.apiUrl('api/v1/client/ajax/store_or_update_self_leave_application'),
                data: form_data,
                processData: false,
                contentType: false,
                cache: false,
                timeout: 800000,
                success: function(res){

                    ref.alert(res.msg);
                    ref.wait_me('.leave-app-form', 'hide');
                    ref.$refs.leaveApplicationAddOrUpdateModal.hide()
                    ref.getLeaveApplications()

                },
                error: function(error){
                    ref.alert(ref.err_msg(error), 'error');
                    ref.wait_me('.leave-app-form', 'hide');
                }
            });

        },
        init_data: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/user_account_init_data');

            ref.wait_me("#emp-details, #leave-app-details");

            try{

                let res=await jq.get(url);

                ref.info.employee=res.data.emp;
                ref.info.user=res.data.user;
                ref.info.office_shift=res.data.office_shift;
                ref.flag.is_employee=true;

            }catch(error){
                //ref.alert(ref.err_msg(error), 'error');
                console.log(error);
                ref.flag.is_employee=false;
            }finally{
                ref.wait_me("#emp-details, #leave-app-details", 'hide');
            }

        },
        getLeaveApplications: async function(){

            let ref=this;
            let jq=ref.jq();

            try{
                let res=await jq.get(ref.apiUrl('api/v1/client/ajax/auth_user_leave_applications'));
                this.empLeaveApplications = res.data.empLeaveApplications;

            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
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
            let url = ref.apiUrl('api/v1/client/ajax/delete_leave_app');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { leave_app_id: item.id });
                Swal.fire({
                    position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getLeaveApplications()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        approval_dd_variant: function(status){

            if(status=='Pending'){
                return 'outline-warning';
            }else if(status=='Approved'){
                return 'outline-success';
            }else if(status=='Rejected'){
                return 'outline-danger';
            }else if(status=='Withdrawn'){
                return 'outline-secondary';
            }

        },
        parse_only_time: function(time_str){
            return moment('1990-01-01 '+time_str).format('LT');
        },
        reset_bank_details_form: function(){

            let bd=this.form.bank_details;
            bd.id='';
            bd.account_name='';
            bd.account_number='';
            bd.bank_name='';
            bd.branch_name='';
            bd.other_details='';

        },  
        show_add_edit_bank_form: function() {
            this.reset_bank_details_form();
            this.$refs.add_edit_bank_details_modal.show();
        },
        add_edit_bank_details: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/add_edit_user_bank_details');

            let form_data=ref.form.bank_details;

            ref.wait_me('.add-edit-bank-details');

            try{
                
                let res=await jq.post(url, form_data);
                ref.alert(res.msg);
                ref.$refs.add_edit_bank_details_modal.hide();
                ref.fetch_emp_bank_details();

            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('.add-edit-bank-details', 'hide');
            }

        },
        fetch_emp_bank_details: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/emp_bank_details');

            //ref.wait_me('.emp-bank-list');

            try{
                
                let res=await jq.get(url);
                ref.list.emp_bank_details=res.data.emp_bank_details;

            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                //ref.wait_me('.emp-bank-lists', 'hide');
            }

        },
        edit_emp_bank_details: function(bd){

            let bd_form=this.form.bank_details;

            bd_form.id=bd.id;
            bd_form.account_name=bd.account_name;
            bd_form.account_number=bd.account_number;
            bd_form.account_number=bd.account_number;
            bd_form.bank_name=bd.bank_name;
            bd_form.branch_name=bd.branch_name;
            bd_form.other_details=bd.other_details;

            this.$refs.add_edit_bank_details_modal.show();

        },
        delete_emp_bank_details: async function (item) {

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
                    this.confirm_delete_emp_bank_details(item)
                }
            })
        },
        confirm_delete_emp_bank_details: async function (item) {

            let ref = this;
            let jq = ref.jq();

            try {
                let qstr = { id: item.id }
                let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_emp_bank_details"), qstr);
                ref.alert(res.msg);
                this.fetch_emp_bank_details();                
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }

        },
        get_attendances: async function(page=1){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/user_profile_attendance_list');

            ref.wait_me('.emp-attendances');

            try{
                
                let res=await jq.get(url, {
                    page: page
                });

                ref.list.attendances=res.data.attendances.data;
                ref.info.attendance_pagination=res.data.attendances;

            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('.emp-attendances', 'hide');
            }

        },
        attendance_status_color: function (status) {

            if(status=='On Time'){
                return 'bg-label-success';
            }else if(status=='Late'){
                return 'bg-label-warning';
            }else if(status=='Weekend'){
                return 'bg-label-info';
            }else if(status=='On Leave'){
                return 'bg-label-warning';
            }else if(status=='Absent'){
                return 'bg-label-danger';
            }else if(status=='Holiday'){
                return 'bg-label-info';
            }

        },
        open_attendance_correction_modal: function(item){

            let ref=this;
            let f=ref.form.attendance_correction;

            f.id=item.id;
            f.reason=ref.cn(item, 'correction_request.reason', '');

            ref.$refs.modal_attendance_correction_request.show();

        },
        send_attendance_correction_request: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/attendance_correction_request');

            ref.wait_me('.attendance-correction-form');
            let f=ref.form.attendance_correction;

            try{

                let res=await jq.post(url, f);
                ref.alert(res.msg);
                ref.$refs.modal_attendance_correction_request.hide();

                ref.get_attendances(ref.info.attendance_pagination.current_page);
                
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.attendance-correction-form', 'hide');
            }

        },
        attendance_correction_status_color: function(status){

            if(status=='Approved'){
                return 'bg-label-success';
            }else if(status=='Pending'){
                return 'bg-label-warning';
            }else if(status=='Rejected'){
                return 'bg-label-danger';
            }

        },
        delete_attendance_correction_request: function(item){

            let ref=this;

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            });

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
            }).then((result)=>{
                if(result.isConfirmed){
                    ref.confirmed_delete_attendance_correction_request(item);
                }
            });

        },
        confirmed_delete_attendance_correction_request: async function(item){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/delete_attendance_correction_request');

            let f={
                id: item.id
            };

            try{

                let res=await jq.post(url, f);
                ref.alert(res.msg);
                ref.get_attendances(ref.info.attendance_pagination.current_page);
                
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        }
    },
    created: function(){
        this.setup_urls();
        //this.set_leave_app_id();        
    },
    mounted: function(){
        this.init_data();
        this.getLeaveApplications();
        this.fetch_emp_bank_details();
        this.get_attendances();
    }
}
</script>

<style scoped>
    .profile_pic{
        width: 100px;
    }

</style>