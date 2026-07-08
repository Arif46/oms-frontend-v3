<template>
    <section class="leave-application-page">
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
                                    <span class="text-secondary">Leave</span>
                                </li>
                                <li class="breadcrumb-item">
                                    <router-link to="/emp/leave-applications" class="text-secondary">
                                        Applications
                                    </router-link>
                                </li>
                                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                                    <i class="bx bx-calendar-plus me-1"></i>
                                    {{ form.leave_app.id ? 'Edit Leave Application' : 'New Leave Application' }}
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <!-- Main Form Card -->
                <div class="form-card">
                    <!-- Card Header -->
                    <div class="form-card-header">
                        <div class="header-info">
                            <div class="header-icon">
                                <i class="bx bx-calendar-check"></i>
                            </div>
                            <div>
                                <h4 class="mb-1 fw-bold">
                                    {{ form.leave_app.id ? 'Edit Leave Application' : 'Apply for Leave' }}
                                </h4>
                                <p class="text-muted mb-0 small">
                                    <i class="bx bx-info-circle bx-xs me-1"></i>
                                    {{ form.leave_app.id ? 'Modify existing leave application details' : 'Fill in the details to submit a new leave request' }}
                                </p>
                            </div>
                        </div>
                        <router-link to="/emp/leave-applications" class="btn btn-outline-secondary btn-sm rounded-3">
                            <i class="bx bx-arrow-back me-1"></i> Back to List
                        </router-link>
                    </div>

                    <div class="form-card-body">
                        <form @submit.prevent="save_leave_app">
                            <!-- Employee Information Section (For Admin) -->
                            <div v-if="has_permission('dashboard_attendance_statistics')" class="form-section">
                                <div class="section-header">
                                    <div class="section-icon">
                                        <i class="bx bx-user-circle"></i>
                                    </div>
                                    <div>
                                        <h6 class="mb-0 fw-semibold">Employee Information</h6>
                                        <p class="text-muted small mb-0">Select office and employee details</p>
                                    </div>
                                </div>
                                <div class="section-body">
                                    <div class="row g-4">
                                        <div class="col-md-4">
                                            <label class="form-label">
                                                <i class="bx bx-building me-1 text-primary"></i>Select Office
                                                <span class="text-danger">*</span>
                                            </label>
                                            <treeselect
                                                :options="map_treeselect(list.offices)"
                                                placeholder="Choose office"
                                                v-model="form.leave_app.office_id"
                                                class="treeselect-custom"
                                                :append-to-body="true"
                                            />
                                        </div>
                                        <div class="col-md-4" v-if="officeShiftList.length">
                                            <label class="form-label">
                                                <i class="bx bx-calendar-week me-1 text-primary"></i>Office Shift
                                                <span class="text-danger">*</span>
                                            </label>
                                            <treeselect
                                                :options="officeShiftList"
                                                placeholder="Select shift"
                                                v-model="form.leave_app.office_shift_id"
                                                class="treeselect-custom"
                                                :append-to-body="true"
                                            />
                                        </div>
                                        <div class="col-md-4">
                                            <label class="form-label">
                                                <i class="bx bx-user me-1 text-primary"></i>Select Employee
                                                <span class="text-danger">*</span>
                                            </label>
                                            <treeselect
                                                :options="sort_alphabetical_officeEmployeeList"
                                                placeholder="Choose employee"
                                                v-model="form.leave_app.emp_id"
                                                class="treeselect-custom"
                                                 :append-to-body="true"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Leave Details Section -->
                            <div class="form-section">
                                <div class="section-header">
                                    <div class="section-icon">
                                        <i class="bx bx-info-circle"></i>
                                    </div>
                                    <div>
                                        <h6 class="mb-0 fw-semibold">Leave Information</h6>
                                        <p class="text-muted small mb-0">Basic leave application details</p>
                                    </div>
                                </div>
                                <div class="section-body">
                                    <div class="row g-4">
                                        <div class="col-md-6">
                                            <label class="form-label">
                                                <i class="bx bx-calendar me-1 text-primary"></i>Date of Application
                                                <span class="text-danger">*</span>
                                            </label>
                                            <div class="input-group">
                                                <span class="input-group-text bg-light border-end-0">
                                                    <i class="bx bx-calendar"></i>
                                                </span>
                                                <flat-pickr
                                                    v-model="form.leave_app.date_of_application"
                                                    :config="flatpickr_init"
                                                    class="form-control border-start-0 ps-0 bg-light"
                                                    placeholder="Select date"
                                                />
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label">
                                                <i class="bx bx-category me-1 text-primary"></i>Leave Type
                                                <span class="text-danger">*</span>
                                            </label>
                                            <!-- <treeselect
                                                :options="map_treeselect(list.leave_types)"
                                                placeholder="Select leave type"
                                                v-model="form.leave_app.leave_type_id"
                                                class="treeselect-custom"
                                                :append-to-body="true"
                                            /> -->
                                            <treeselect
                                                :options="map_treeselect(list.leave_types)"
                                                placeholder="Select leave type"
                                                v-model="form.leave_app.leave_type_id"
                                                class="treeselect-custom"
                                                :append-to-body="true"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Leave Duration Section -->
                            <div class="form-section">
                                <div class="section-header">
                                    <div class="section-icon">
                                        <i class="bx bx-time-five"></i>
                                    </div>
                                    <div>
                                        <h6 class="mb-0 fw-semibold">Leave Duration</h6>
                                        <p class="text-muted small mb-0">Specify the start and end date & time</p>
                                    </div>
                                </div>
                                <div class="section-body">
                                    <div class="row g-4">
                                        <!-- Start Date Time -->
                                        <div class="col-md-6">
                                            <label class="form-label">
                                                <i class="bx bx-calendar-event me-1 text-primary"></i>Start Date & Time
                                                <span class="text-danger">*</span>
                                            </label>
                                            <div class="row g-2">
                                                <div class="col-md-6">
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-light border-end-0">
                                                            <i class="bx bx-calendar"></i>
                                                        </span>
                                                        <flat-pickr
                                                            v-model="form.leave_app.start_date"
                                                            :config="flatpickr_init1"
                                                            class="form-control border-start-0 ps-0 bg-light"
                                                            placeholder="Select start date"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="col-md-6">
                                                    <treeselect
                                                        v-model="form.leave_app.start_time"
                                                        :options="officeWiseTimetList"
                                                        placeholder="Select start time"
                                                        class="treeselect-custom"
                                                        :append-to-body="true"
                                                    />
                                                </div>
                                            </div>
                                            <div class="form-hint" v-if="!form.leave_app.office_id">
                                                <i class="bx bx-info-circle bx-xs"></i>
                                                <span>Please select office first to see time options</span>
                                            </div>
                                        </div>

                                        <!-- End Date Time -->
                                        <div class="col-md-6">
                                            <label class="form-label">
                                                <i class="bx bx-calendar-check me-1 text-primary"></i>End Date & Time
                                                <span class="text-danger">*</span>
                                            </label>
                                            <div class="row g-2">
                                                <div class="col-md-6">
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-light border-end-0">
                                                            <i class="bx bx-calendar"></i>
                                                        </span>
                                                        <flat-pickr
                                                            v-model="form.leave_app.end_date"
                                                            :config="flatpickr_init2"
                                                            class="form-control border-start-0 ps-0 bg-light"
                                                            placeholder="Select end date"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="col-md-6">
                                                    <treeselect
                                                        v-model="form.leave_app.end_time"
                                                        :options="officeWiseEndTimetList"
                                                        placeholder="Select end time"
                                                        class="treeselect-custom"
                                                        :append-to-body="true"
                                                    />
                                                </div>
                                            </div>
                                            <div class="form-hint" v-if="!form.leave_app.office_id">
                                                <i class="bx bx-info-circle bx-xs"></i>
                                                <span>Please select office first to see time options</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Reason & Attachment Section -->
                            <div class="form-section">
                                <div class="section-header">
                                    <div class="section-icon">
                                        <i class="bx bx-file"></i>
                                    </div>
                                    <div>
                                        <h6 class="mb-0 fw-semibold">Additional Information</h6>
                                        <p class="text-muted small mb-0">Reason and supporting documents</p>
                                    </div>
                                </div>
                                <div class="section-body">
                                    <div class="row g-4">
                                        <div class="col-md-8">
                                            <label class="form-label">
                                                <i class="bx bx-message-detail me-1 text-primary"></i>Reason for Leave
                                            </label>
                                            <textarea 
                                                class="form-control reason-textarea" 
                                                rows="5" 
                                                placeholder="Please provide detailed reason for your leave request..."
                                                v-model="form.leave_app.reason_for_leave"
                                            ></textarea>
                                            <div class="form-hint">
                                                <i class="bx bx-info-circle bx-xs"></i>
                                                <span>Provide a clear reason for better understanding</span>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <label class="form-label">
                                                <i class="bx bx-paperclip me-1 text-primary"></i>Attachment
                                            </label>
                                            <div class="attachment-upload">
                                                <input 
                                                    type="file" 
                                                    class="attachment-input" 
                                                    id="attachment-file"
                                                    @change="leave_app_attachment"
                                                />
                                                <label for="attachment-file" class="attachment-label">
                                                    <i class="bx bx-cloud-upload fs-1"></i>
                                                    <span class="fw-medium">Upload Document</span>
                                                    <small class="text-muted">PDF, JPG, PNG (Max 5MB)</small>
                                                </label>
                                            </div>
                                            <div class="form-hint mt-2">
                                                <i class="bx bx-info-circle bx-xs"></i>
                                                <span>Attach supporting documents if any</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Form Actions -->
                            <div class="form-actions">
                                <button type="button" class="btn-cancel" @click="go_to('/emp/leave-applications')">
                                    <i class="bx bx-x me-1"></i> Cancel
                                </button>
                                <button type="button" class="btn-reset" @click="reset_forms()">
                                    <i class="bx bx-reset me-1"></i> Reset Form
                                </button>
                                <button type="submit" class="btn-submit">
                                    <i class="bx bx-save me-1"></i>
                                    {{ form.leave_app.id ? 'Update Application' : 'Submit Application' }}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Swal from 'sweetalert2';
import Treeselect from "@riophae/vue-treeselect";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
    name: 'EmpLeaveApplicationAddEdit',
    metaInfo: {
        titleTemplate: '%s | Employees Leave Applications'
    },
    components: {
        MainLayout,
        Treeselect,
        flatPickr
    },
    data() {
        return {
            listData: null,
            employeeItemInfo: '',
            info:{
                leave_app: null,
                form_data: new FormData()
            },
            form:{
                leave_app:{
                    id: null,
                    leave_type_id: null,
                    emp_id: null,
                    office_id: null,
                    office_shift_id: null,
                    reason_for_leave:'',
                    date_of_application: this.dDate(new Date()),
                    start_date:'',
                    start_time: null,
                    end_date:'',
                    end_time: null
                }
            },
            list:{
                leave_types:[],
                employees:[],
                offices:[],
                times:[],
                user_office:null
            },
            flatpickr_init:{
                dateFormat: 'd M Y',
            }
        }
    },
    computed: {
        flatpickr_init1: function () {
            if (this.form.leave_app.start_date) {
                return {
                    dateFormat: 'd M Y',
                }
            } else {
                return {
                    dateFormat: 'd M Y'
                }
            }
        },
        flatpickr_init2: function () {
            if (this.form.leave_app.start_date) {
                return {
                    dateFormat: 'd M Y',
                    minDate: this.form.leave_app.start_date
                }
            } else {
                return {
                    dateFormat: 'd M Y',
                    minDate: 'today'
                }
            }
        },
        officeShiftList: function () {
            let officeShifts = []
            if (this.form.leave_app.office_id) {
                const officeObj = this.list.offices.find(item => item.id === this.form.leave_app.office_id)
                if (officeObj && officeObj.has_shift) {
                    officeObj.office_shifts.map(item => {
                        officeShifts.push({
                            id: item.id,
                            label: item.shift_name,
                        }) 
                    })
                }
            }
            return officeShifts
        },
        officeEmployeeList: function () {
            let officeEmployees = []
            if (this.form.leave_app.office_id) {
                const officeObj = this.list.offices.find(item => item.id === this.form.leave_app.office_id)
                if (officeObj && officeObj.has_shift && officeObj.office_shifts) {
                    if (this.form.leave_app.office_shift_id) {
                        const officeShift = officeObj.office_shifts.find(item => item.id === this.form.leave_app.office_shift_id)
                        if (officeShift && officeShift.employee_shifts.length) {
                            officeShift.employee_shifts.map(item => {
                                if (item.employee) {
                                    officeEmployees.push({
                                        id: item.employee.id,
                                        label: `${item.employee.first_name} ${item.employee.last_name}`,
                                    }) 
                                }
                            })
                        }
                    } else {
                        if(officeObj.employees.length) {
                            officeObj.employees.map(item => {
                                officeEmployees.push({
                                    id: item.id,
                                    label: `${item.first_name} ${item.last_name}`,
                                }) 
                            })
                        }
                    }
                } else {
                    if(officeObj.employees.length) {
                        officeObj.employees.map(item => {
                            officeEmployees.push({
                                id: item.id,
                                label: `${item.first_name} ${item.last_name}`,
                            }) 
                        })
                    }
                }
            }
            return officeEmployees
        },
        officeWiseTimetList: function () {
            let startTimes = []
            if (this.form.leave_app.office_id) {
                const officeObj = this.list.offices.find(item => item.id === this.form.leave_app.office_id)

                if (officeObj && officeObj.has_shift && this.form.leave_app.office_shift_id) {
                    const officeShift = officeObj.office_shifts.find(item => item.id === this.form.leave_app.office_shift_id)
                    if (officeShift) {
                        const startIndex = this.list.times.findIndex(item => item.id === officeShift.start_time)
                        const endIndex = this.list.times.findIndex(item => item.id === officeShift.end_time)
                        const timesObj = this.list.times.filter((item, index) => startIndex <= index && endIndex >= index)
                        startTimes = timesObj
                    }
                } else {
                    const startIndex = this.list.times.findIndex(item => item.id === officeObj.start_time)
                    const endIndex = this.list.times.findIndex(item => item.id === officeObj.end_time)
                    const timesObj = this.list.times.filter((item, index) => startIndex <= index && endIndex >= index)
                    startTimes = timesObj
                }
            }else{
                if(this.list.user_office){
                    const officeObj = this.list.offices.find(item => item.id === this.list.user_office);
                    if (officeObj && officeObj.has_shift && this.form.leave_app.office_shift_id) {
                        const officeShift = officeObj.office_shifts.find(item => item.id === this.form.leave_app.office_shift_id)
                        if (officeShift) {
                            const startIndex = this.list.times.findIndex(item => item.id === officeShift.start_time)
                            const endIndex = this.list.times.findIndex(item => item.id === officeShift.end_time)
                            const timesObj = this.list.times.filter((item, index) => startIndex <= index && endIndex >= index)
                            startTimes = timesObj
                        }
                    } 
                    else{
                        const startIndex = this.list.times.findIndex(item => item.id === officeObj.start_time)
                        const endIndex = this.list.times.findIndex(item => item.id === officeObj.end_time)
                        const timesObj = this.list.times.filter((item, index) => startIndex <= index && endIndex >= index)
                        startTimes = timesObj
                    }
                }
            }
            return startTimes
        },
        officeWiseEndTimetList: function () {
            if (this.form.leave_app.start_time) {
                if (this.officeWiseTimetList && this.officeWiseTimetList.length) {
                    const startIndex = this.officeWiseTimetList.findIndex(item => item.id === this.form.leave_app.start_time)
                    return this.officeWiseTimetList.filter((item, index) => startIndex <= index)
                } else {
                    return this.officeWiseTimetList
                }
            } else {
                return this.officeWiseTimetList
            }
        },
        sort_alphabetical_officeEmployeeList(){
            return this.officeEmployeeList.sort((a,b)=>{
                return a.label.localeCompare(b.label);
            })
        },
    },
    methods: {
        go_to(path) {
            this.$router.push(path);
        },
        set_leave_app_id: function(){
            let ref=this;
            let hashed_id=ref.$route.params.id;
            if(hashed_id){
                this.form.leave_app.id=ref.hash_id(hashed_id, false)[0];
            }else{
                this.form.leave_app.id=null;
            }
        },
        init_data: async function(){
            let ref = this;
            let jq = ref.jq();
            ref.wait_me('.leave-app-form');
            let url=ref.apiUrl('api/v1/client/ajax/leave_app_add_edit_init_data');

            try {
                let res = await jq.get(url, {
                    leave_app_id: ref.form.leave_app.id
                });

                this.list.leave_types=res.data.leave_types;
                this.list.employees=res.data.employees;
                this.info.leave_app=res.data.leave_app;
                this.list.offices=res.data.offices;
                this.list.times=res.data.times;
                this.list.user_office=res.data.user_office;

                if(res.data.leave_app){
                    ref.reset_forms();
                }
            }catch(error) {
                this.alert(ref.err_msg(error), 'error')
            }finally{
                ref.wait_me('.leave-app-form', 'hide')
            }
        },
        leave_app_attachment: function(ev){
            if(ev.target.files[0]){
                this.info.form_data.append('attachment', ev.target.files[0]);
            }
        },
        save_leave_app: async function(){
            let ref=this;
            let jq=ref.jq();
            let form_data=ref.info.form_data;
            let url=ref.apiUrl('api/v1/client/ajax/add_edit_emp_leave_application');

            for(var property in ref.form.leave_app) {
                if(ref.form.leave_app[property]){
                    form_data.append(property, ref.form.leave_app[property]);
                }
            }

            ref.wait_me('.leave-app-form');

            jq.ajax({
                type: "POST",
                enctype: 'multipart/form-data',
                url: url,
                data: form_data,
                processData: false,
                contentType: false,
                cache: false,
                timeout: 800000,
                success: function(res){
                    ref.alert(res.msg);
                    ref.wait_me('.leave-app-form', 'hide');
                    ref.$router.push('/emp/leave-applications');
                },
                error: function(error){
                    ref.alert(ref.err_msg(error), 'error');
                    ref.wait_me('.leave-app-form', 'hide');
                }
            });
        },
        reset_forms: function(){
            let ref=this;
            let leave_app=ref.form.leave_app;
            
            this.info.form_data=new FormData();

            if(ref.info.leave_app){
                let src_data=ref.info.leave_app;
                leave_app.id=src_data.id;
                leave_app.leave_type_id=src_data.leave_type_id;
                leave_app.emp_id=src_data.emp_id;
                leave_app.office_id=src_data.office_id;
                leave_app.reason_for_leave=src_data.reason_for_leave;
                leave_app.date_of_application=ref.fDate(src_data.date_of_application);
                ref.flatpickr_init2.minDate=ref.fDate(src_data.start_date)
                leave_app.start_date=ref.fDate(src_data.start_date);
                leave_app.start_time=ref.fTime(src_data.start_date);
                leave_app.end_date=ref.fDate(src_data.end_date);
                leave_app.end_time=ref.fTime(src_data.end_date);
            }else{
                leave_app.id=null;
                leave_app.leave_type_id=null;
                leave_app.emp_id=null;
                leave_app.office_id=null;
                leave_app.reason_for_leave='';
                leave_app.date_of_application='';
                leave_app.start_date='';
                leave_app.start_time=null;
                leave_app.end_date='';
                leave_app.end_time=null;
            }
        }
    },
    created() {
        this.setup_urls();
        this.set_leave_app_id();
    },
    mounted() {
        this.init_data();
    }
}
</script>

<style scoped>
.leave-application-page {
    background: linear-gradient(135deg, #f5f7fa 0%, #f8fafc 100%);
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Form Card */
.form-card {
    background: white;
    border-radius: 28px;
    box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.02);
    border: none;
    overflow: hidden;
}

.form-card-header {
    padding: 1.75rem 2rem;
    background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
}

.header-info {
    display: flex;
    align-items: center;
    gap: 1.25rem;
}

.header-icon {
    width: 56px;
    height: 56px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.75rem;
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
}

.form-card-body {
    padding: 2rem;
}

/* Form Section */
.form-section {
    margin-bottom: 2rem;
    background: #ffffff;
    border-radius: 20px;
    border: 1px solid #eef2f6;
    overflow: hidden;
    transition: all 0.2s ease;
}

.form-section:hover {
    border-color: #e2e8f0;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.section-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.25rem 1.5rem;
    background: #fafcff;
    border-bottom: 1px solid #eef2f6;
}

.section-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #667eea;
    font-size: 1.25rem;
}

.section-header h6 {
    font-size: 0.95rem;
    color: #1e293b;
}

.section-body {
    padding: 1.5rem;
}

/* Form Elements */
.form-label {
    font-size: 0.8rem;
    font-weight: 600;
    color: #334155;
    margin-bottom: 0.5rem;
    display: block;
}

.form-label i {
    font-size: 0.9rem;
}

.input-group {
    border-radius: 12px;
    overflow: hidden;
}

.input-group-text {
    border: 1px solid #e2e8f0;
    color: #94a3b8;
    background: #f8fafc;
    border-radius: 12px 0 0 12px;
    font-size: 1rem;
}

.form-control {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 0.7rem 1rem;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    background: #ffffff;
}

.form-control.bg-light {
    background: #f8fafc !important;
}

.form-control:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.08);
    outline: none;
}

.reason-textarea {
    border-radius: 12px;
    resize: vertical;
    min-height: 120px;
}

/* Treeselect Customization */
:deep(.treeselect-custom .vue-treeselect__control) {
    border-radius: 12px;
    border-color: #e2e8f0;
    min-height: 46px;
    background: #ffffff;
    transition: all 0.2s ease;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
    border-color: #cbd5e0;
}

:deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
    border-color: #667eea;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.08);
}

:deep(.vue-treeselect__option--highlight) {
    background: #667eea !important;
}

:deep(.vue-treeselect--single .vue-treeselect__option--selected) {
    background: #667eea !important;
}

/* Attachment Upload */
.attachment-upload {
    position: relative;
}

.attachment-input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
}

.attachment-label {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 1.75rem;
    border: 2px dashed #e2e8f0;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.2s ease;
    background: #fafcff;
    text-align: center;
}

.attachment-label:hover {
    border-color: #667eea;
    background: #f8faff;
    transform: translateY(-2px);
}

.attachment-label i {
    color: #667eea;
    font-size: 2rem;
}

.attachment-label span {
    font-size: 0.85rem;
    font-weight: 500;
    color: #1e293b;
}

.attachment-label small {
    font-size: 0.7rem;
    color: #94a3b8;
}

/* Form Hint */
.form-hint {
    font-size: 0.7rem;
    color: #94a3b8;
    margin-top: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.35rem;
}

.form-hint i {
    font-size: 0.8rem;
}

/* Form Actions */
.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #eef2f6;
}

.btn-cancel, .btn-reset, .btn-submit {
    padding: 0.7rem 1.5rem;
    font-size: 0.85rem;
    font-weight: 500;
    border-radius: 12px;
    transition: all 0.2s ease;
    cursor: pointer;
    border: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
}

.btn-cancel {
    background: white;
    border: 1px solid #e2e8f0;
    color: #64748b;
}

.btn-cancel:hover {
    background: #f8fafc;
    border-color: #cbd5e0;
    color: #1e293b;
    transform: translateY(-1px);
}

.btn-reset {
    background: white;
    border: 1px solid #e2e8f0;
    color: #f59e0b;
}

.btn-reset:hover {
    background: #fffbeb;
    border-color: #fed7aa;
    color: #d97706;
    transform: translateY(-1px);
}

.btn-submit {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 2px 6px rgba(102, 126, 234, 0.3);
}

.btn-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.35);
}

/* Responsive */
@media (max-width: 768px) {
    .container-fluid {
        padding: 0 1rem;
    }
    
    .form-card-header {
        padding: 1.25rem;
    }
    
    .form-card-body {
        padding: 1.25rem;
    }
    
    .form-actions {
        flex-direction: column-reverse;
    }
    
    .btn-cancel, .btn-reset, .btn-submit {
        width: 100%;
        justify-content: center;
    }
    
    .section-header {
        padding: 1rem;
    }
    
    .section-body {
        padding: 1rem;
    }
}

/* Animation */
@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.form-card {
    animation: slideInUp 0.4s ease-out;
}

.form-section {
    animation: slideInUp 0.4s ease-out;
    animation-fill-mode: both;
}

.form-section:nth-child(1) { animation-delay: 0.05s; }
.form-section:nth-child(2) { animation-delay: 0.1s; }
.form-section:nth-child(3) { animation-delay: 0.15s; }
.form-section:nth-child(4) { animation-delay: 0.2s; }

/* Flatpickr Customization */
:deep(.flatpickr-calendar) {
    border-radius: 16px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
    border: none;
    font-family: 'Inter', sans-serif;
}

:deep(.flatpickr-day.selected) {
    background: #667eea;
    border-color: #667eea;
}

:deep(.flatpickr-day.today) {
    border-color: #667eea;
}

:deep(.flatpickr-day:hover) {
    background: #eef2ff;
}
</style>