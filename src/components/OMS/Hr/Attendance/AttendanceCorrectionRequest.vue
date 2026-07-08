<template>
    <section>
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
                 <span class="text-dark text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark text-bold-600">Employees </span> <i class='bx bxs-right-arrow-alt'></i>
                <span class="text-dark">Attendance Correction Request</span>
            </div>

            <div class="card" style="background:#EFEFEF;padding:20px">

                <div class="text-nowrap table-responsive mt-3">
                    <table class="table wait-me table-hover">
                        <thead class="table-light">
                            <tr>
                                <th>SL#</th>
                                <th>Employee</th>
                                <th>Reuqest Date</th>
                                <th class="text-center">Attendance Date</th>
                                <th>Check In / Check Out</th>
                                <th>Correction Reason</th>
                                <th>Approval Status</th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0">
                            <tr v-if="at_corrections === null">
                                <td class="text-center text-warning" colspan="9">Loading data...</td>
                            </tr>
                            <tr v-else-if="at_corrections && !at_corrections.length">
                                <td class="text-center text-danger" colspan="9">Found no data</td>
                            </tr>
                            <tr v-else v-for="(item, index) in at_corrections" :key="index">

                                <td class="align-middle text-center">
                                    {{ page_sl(at_corrections_pagination, index) }}
                                </td>
                                <td>
                                    <div class="d-flex justify-content-start align-items-center">

                                        <div class="avatar-wrapper">
                                            <div class="avatar avatar-sm me-2">

                                                <img v-if="item.employee.avatar_url" :src="item.employee.avatar_url" alt="Avatar" class="rounded-circle"/>

                                                <span v-else class="avatar-initial rounded-circle bg-label-info">EM</span>

                                            </div>
                                        </div>

                                        <div class="d-flex flex-column">

                                            <div class="hand text-truncate fw-semibold emp-detail-link">

                                                <span>
                                                    {{ item.employee.first_name }}
                                                </span>

                                                <span class="ms-1" v-if="item.employee.last_name">
                                                    {{ item.employee.last_name }}
                                                </span>

                                                <span class="ms-1" v-if="item.employee.nickname">
                                                    ({{ item.employee.nickname }})
                                                </span>
                                            </div>

                                        </div>

                                    </div>
                                </td>
                                <td>
                                    {{ dDate(item.correction_request.created_at) }}
                                </td>

                                <td class="text-center">
                                    <span v-if="item.attendance_date">
                                        {{ dDate(item.attendance_date) }}
                                    </span>
                                    <span class="mx-1 text-secondary">&bull;</span>
                                    <span class="rounded-pill px-2"     :class="attendance_status_color(item.attendance_status)">
                                        {{ item.attendance_status }}
                                    </span>                                 
                                </td>

                                <td class="text-center">
                                    <small>
                                        <span v-tooltip="'Checked in at'" v-if="item.attend_at">
                                            {{ dTime(item.attend_at) }}
                                        </span>
                                        <span v-if="item.attend_at && item.left_at">/</span>
                                        <span v-tooltip="'Checked out at'" v-if="item.left_at">
                                            {{ dTime(item.left_at) }}
                                        </span>
                                    </small>
                                </td>

                                <td>
                                    {{ item.correction_request.reason }}
                                </td>

                                <td class="align-middle text-center">
                                    <span
                                        class="rounded-pill px-2 hand"        :class="attendance_correction_status_color(item.correction_request.status)"
                                        v-tooltip="'Update Request'"
                                        v-on:click="open_attendance_correction_modal(item)"
                                    >
                                        {{ item.correction_request.status }}
                                    </span>
                                </td>

                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="row mt-2">
                    <div class="col">
                        {{ pagination_str(at_corrections_pagination) }}
                    </div>
                    <div class="col">
                        <b-pagination
                            class="mt-2 mr-1"
                            size="sm"
                            align="right"
                            v-model="at_corrections_pagination.current_page"
                            pills
                            :per-page="at_corrections_pagination.per_page" :total-rows="at_corrections_pagination.total" @input="get_at_corrections"
                        >
                        </b-pagination>
                    </div>
                </div>

            </div>

            <b-modal ref="modal_attendance_correction_request" hide-footer>
                <template #modal-title>
                    Attendance Correction Form
                </template>
                <div class="attendance-correction-form">
                    <div class="form-row">
                        <div class="col">
                            <label class="form-label">Approval Status</label>
                            <treeselect
                                v-model="form.at_correction.correction_status" :options="list.correction_statuses"
                                placeholder="Approval Status"
                            />
                        </div>
                    </div>

                    <div v-if="form.at_correction.correction_status=='Approved'">

                        <div class="form-row mt-2">
                            <div class="col">
                                <label class="form-label">Attendance Status</label>
                                <treeselect
                                    v-model="form.at_correction.attendance_status" :options="treeselect_attendance_statuses"
                                    placeholder="Attendance Status"
                                />
                            </div>
                            <div class="col">
                                <label class="form-label">Check In Time</label>
                                <flat-pickr class="form-control" v-model="form.at_correction.attend_at"
                                :config="flatpicker_time_config" placeholder="Select check in time">
                                </flat-pickr>
                            </div>
                            <div class="col">
                                <label class="form-label">Check Out Time</label>
                                <flat-pickr class="form-control" v-model="form.at_correction.left_at"
                                :config="flatpicker_time_config" placeholder="Select check out time">
                                </flat-pickr>
                            </div>
                        </div>

                    </div>

                    <div class="form-row mt-3">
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
                                v-on:click="submit_attendance_correction()"
                            >
                                <i class="fa fa-paper-plane"></i>
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </b-modal>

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

export default {
    name: 'AttendanceCorrectionRequest',
    metaInfo: {
        titleTemplate: '%s | Attendance Correction Request'
    },
    components: {
        MainLayout,
        BPagination,
        BDropdown,
        BDropdownItem,
        Treeselect
    },
    data() {
        return {
            at_corrections: null,
            flatPickrConfigs: {
                attendance_date: {
                    maxDate: 'today',
                    mode: "range",
                    // dateFormat: "Y-m-d",
                    dateFormat: "d.m.Y",
                }
            },
            flatpicker_time_config:{
                enableTime: true,
                noCalendar: true,
                dateFormat: "h:i K"
            },
            employeeDropdownList: [],
            at_corrections_pagination: {
                current_page: 1,
                per_page: 25,
                total:0
            },
            form:{
                at_correction:{
                    correction_status: 'Pending',
                    id: null,
                    attendance_status: null,
                    attend_at:'',
                    left_at:'',
                }
            },
            list:{
                correction_statuses:[
                    {
                        id:'Pending',
                        label:'Pending'
                    },
                    {
                        id:'Approved',
                        label:'Approved'
                    },
                    {
                        id:'Rejected',
                        label:'Rejected'
                    }
                ],
                attendance_statuses:[
                    'On Time','Late','Weekend','On Leave','Absent','Holiday'
                ]
            }
        }
    },
    created() {
        this.setup_urls();
        // this.search.attendance_date = moment().format('YYYY-MM-DD')
        //this.search.attendance_date = moment().format('DD.MM.YYYY')

    },
    mounted(){

        this.getEmployeeDropdownList();
        this.get_at_corrections();

    },
    methods: {
        lateApprovalStatusColor: function (statusName) {

            if(statusName=='Pending'){
                return 'bg-label-warning';
            }else if(statusName=='Approved'){
                return 'bg-label-success';
            }else if(statusName=='Rejected'){
                return 'bg-label-danger';
            }

        },
        get_at_corrections: async function (page) {

            let ref = this;
            let jq = ref.jq();

            try {

                ref.wait_me('.wait-me');

                let url=ref.apiUrl('api/v1/client/ajax/get_emp_attendance_correction_requests');

                let res = await jq.get(url, { page: page});

                ref.at_corrections = res.data.at_corrections.data;
                ref.at_corrections_pagination=res.data.at_corrections;

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.wait-me', 'hide');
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
        employeeDetails: async function (item) {
            this.$router.push(`/hr/employees/details/${this.hash_id(item.id)}`);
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
        attendance_correction_status_color: function(status){

            if(status=='Approved'){
                return 'bg-label-success';
            }else if(status=='Pending'){
                return 'bg-label-warning';
            }else if(status=='Rejected'){
                return 'bg-label-danger';
            }

        },
        open_attendance_correction_modal: function(item){

            let ref=this;
            let f=ref.form.at_correction;

            f.id=item.id;
            f.correction_status=item.correction_request.status;
            f.attendance_status=item.attendance_status;
            f.attend_at=item.attend_at?ref.dTime(item.attend_at):'';
            f.left_at=item.left_at?ref.dTime(item.left_at):'';

            ref.$refs.modal_attendance_correction_request.show();

        },
        reset_correction_form: function(){

            let f=this.form.at_correction;

            f.correction_status='Pending';
            f.id=null;
            f.attendance_status=null;
            f.attend_at='';
            f.left_at='';

        },
        submit_attendance_correction: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/submit_attendance_correction');

            ref.wait_me('.attendance-correction-form');
            let f=ref.form.at_correction;

            try{

                let res=await jq.post(url, f);
                ref.alert(res.msg);
                ref.$refs.modal_attendance_correction_request.hide();
                ref.get_at_corrections(ref.at_corrections_pagination.current_page);
                
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.attendance-correction-form', 'hide');
            }

        }
    },
    computed: {
        treeselect_attendance_statuses: function(){
            return this.list.attendance_statuses.map(i=>{
                return {
                    id: i,
                    label: i
                };
            })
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
