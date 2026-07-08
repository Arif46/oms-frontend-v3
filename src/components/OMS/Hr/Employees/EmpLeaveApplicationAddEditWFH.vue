<template>
    <section>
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
                                    <span class="text-secondary">WFH</span>
                                </li>
                                <li class="breadcrumb-item">
                                    <router-link to="/emp/wfh-applications" class="text-secondary">
                                        Applications
                                    </router-link>
                                </li>
                                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                                    {{ isEditMode ? 'Edit' : 'New' }} Application
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <!-- Form Card -->
                <div class="row">
                    <div class="col-lg-10 mx-auto">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden leave-app-form">
                            <!-- Card Header -->
                            <div class="card-header bg-gradient-primary text-white p-4 border-0">
                                <div class="row align-items-center">
                                    <div class="col-md-6">
                                        <h4 class="mb-0 fw-bold">
                                            <i class="bx bx-home-smile me-2"></i>
                                            {{ isEditMode ? 'Edit' : 'New' }} Work From Home Application
                                        </h4>
                                        <p class="text-white-50 mb-0 mt-1 small">
                                            {{ isEditMode ? 'Update your work from home request' : 'Submit a new work from home request' }}
                                        </p>
                                    </div>
                                    <div class="col-md-6 text-md-end mt-3 mt-md-0">
                                        <router-link to="/emp/wfh-applications" class="btn btn-light btn-sm px-4 py-2 rounded-3">
                                            <i class="bx bx-arrow-back me-2"></i> Back to List
                                        </router-link>
                                    </div>
                                </div>
                            </div>

                            <!-- Form Body -->
                            <div class="card-body p-4">
                                <form @submit.prevent="submitForm">
                                    <!-- Employee Information (Read-only in edit mode) -->
                                    <div class="mb-4" v-if="isEditMode && formData.employee">
                                        <label class="form-label text-muted small fw-semibold mb-2">
                                            <i class="bx bx-user me-1"></i>Employee Information
                                        </label>
                                        <div class="bg-light rounded-3 p-3">
                                            <div class="d-flex align-items-center">
                                                <div class="avatar avatar-md me-3">
                                                    <img 
                                                        v-if="formData.employee.avatar && formData.employee.avatar.exists" 
                                                        :src="formData.employee.avatar.url" 
                                                        class="rounded-circle" 
                                                        style="width: 45px; height: 45px; object-fit: cover;"
                                                    >
                                                    <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white">
                                                        {{ getInitials(formData.employee.first_name, formData.employee.last_name) }}
                                                    </span>
                                                </div>
                                                <div>
                                                    <h6 class="mb-1">{{ formData.employee.first_name }} {{ formData.employee.last_name }}</h6>
                                                    <small class="text-muted">
                                                        {{ formData.employee.employee_code }} • 
                                                        {{ formData.employee.designation.name || 'N/A' }}
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- WFH Details -->
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <label class="form-label">
                                                <i class="bx bx-building me-1 text-primary"></i>Select Office
                                                <span class="text-danger">*</span>
                                            </label>
                                            <treeselect
                                                :options="officeList"
                                                placeholder="Choose office"
                                                v-model="formData.office_id"
                                                class="treeselect-custom"
                                                :append-to-body="true"
                                                :clearable="true"
                                            />
                                            <div v-if="errors.office_id" class="invalid-feedback d-block">
                                                {{ errors.office_id }}
                                            </div>
                                        </div>
                                        
                                        <div class="col-md-6">
                                            <label class="form-label">
                                                <i class="bx bx-user me-1 text-primary"></i>Select Employee
                                                <span class="text-danger">*</span>
                                            </label>
                                            <treeselect
                                                :options="sortedEmployeeList"
                                                placeholder="Choose employee"
                                                v-model="formData.emp_id"
                                                class="treeselect-custom"
                                                :append-to-body="true"
                                                :clearable="true"
                                                :disabled="isEditMode"
                                            />
                                            <div v-if="errors.emp_id" class="invalid-feedback d-block">
                                                {{ errors.emp_id }}
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <label class="form-label text-muted small fw-semibold mb-1">
                                                <i class="bx bx-calendar me-1"></i>From Date <span class="text-danger">*</span>
                                            </label>
                                            <flat-pickr 
                                                class="form-control rounded-3 border-0 shadow-sm" 
                                                v-model="formData.from_date"
                                                :config="{ 
                                                    dateFormat: 'Y-m-d',
                                                    altFormat: 'F j, Y',
                                                    altInput: true,
                                                    minDate: 'today'
                                                }" 
                                                placeholder="Select start date"
                                                :class="{ 'is-invalid': errors.from_date }"
                                                @on-change="calculateDays"
                                            />
                                            <div v-if="errors.from_date" class="invalid-feedback d-block">
                                                {{ errors.from_date }}
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <label class="form-label text-muted small fw-semibold mb-1">
                                                <i class="bx bx-calendar me-1"></i>To Date <span class="text-danger">*</span>
                                            </label>
                                            <flat-pickr 
                                                class="form-control rounded-3 border-0 shadow-sm" 
                                                v-model="formData.to_date"
                                                :config="{ 
                                                    dateFormat: 'Y-m-d',
                                                    altFormat: 'F j, Y',
                                                    altInput: true,
                                                    minDate: formData.from_date || 'today'
                                                }" 
                                                placeholder="Select end date"
                                                :class="{ 'is-invalid': errors.to_date }"
                                                @on-change="calculateDays"
                                            />
                                            <div v-if="errors.to_date" class="invalid-feedback d-block">
                                                {{ errors.to_date }}
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <label class="form-label text-muted small fw-semibold mb-1">
                                                <i class="bx bx-calculator me-1"></i>Total Working Days
                                            </label>
                                            <div class="input-group">
                                                <span class="input-group-text bg-light border-0">
                                                    <i class="bx bx-calendar-week"></i>
                                                </span>
                                                <input 
                                                    type="text" 
                                                    class="form-control rounded-3 border-0 shadow-sm bg-light" 
                                                    v-model="formData.days" 
                                                    readonly
                                                    disabled
                                                >
                                            </div>
                                            <small class="text-muted">
                                                Excludes weekends 
                                                <span v-if="holidayCount > 0">and {{ holidayCount }} government holiday(s)</span>
                                            </small>
                                        </div>
                                        
                                        <div class="col-md-6" v-if="excludedDates.length > 0">
                                            <label class="form-label text-muted small fw-semibold mb-1">
                                                <i class="bx bx-calendar-exclamation me-1"></i>Excluded Dates
                                            </label>
                                            <div class="bg-light rounded-3 p-2 small">
                                                <div class="d-flex flex-wrap gap-1">
                                                    <span v-for="(date, index) in excludedDates" :key="index" class="badge bg-secondary">
                                                        {{ formatDate(date) }}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Reason Section -->
                                    <div class="mt-4">
                                        <label class="form-label text-muted small fw-semibold mb-1">
                                            <i class="bx bx-message-square-detail me-1"></i>Reason / Remarks
                                        </label>
                                        <textarea 
                                            class="form-control rounded-3 border-0 shadow-sm" 
                                            rows="4"
                                            v-model="formData.remarks"
                                            placeholder="Please provide reason for work from home request..."
                                            :class="{ 'is-invalid': errors.remarks }"
                                        ></textarea>
                                        <div v-if="errors.remarks" class="invalid-feedback d-block">
                                            {{ errors.remarks }}
                                        </div>
                                        <small class="text-muted">Maximum 500 characters</small>
                                    </div>

                                    <!-- Status Information (Edit Mode Only) -->
                                    <div class="mt-4" v-if="isEditMode">
                                        <div class="card bg-light border-0 rounded-3">
                                            <div class="card-body">
                                                <h6 class="mb-3">Application Status</h6>
                                                <div class="row">
                                                    <div class="col-md-6">
                                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                                            <span class="text-muted small">Supervisor Approval:</span>
                                                            <span :class="['badge', getApprovalBadgeClass(formData.supervisor_approval)]">
                                                                {{ formData.supervisor_approval || 'Pending' }}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                                            <span class="text-muted small">HR Approval:</span>
                                                            <span :class="['badge', getApprovalBadgeClass(formData.hr_approval)]">
                                                                {{ formData.hr_approval || 'Pending' }}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="alert alert-info mt-2 mb-0 small" v-if="!canEdit">
                                                    <i class="bx bx-info-circle me-1"></i>
                                                    This application has been approved and cannot be modified.
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Form Actions - Right Side -->
                                    <div class="mt-4 pt-3 d-flex justify-content-end gap-2">
                                        <button 
                                            type="button" 
                                            class="btn btn-outline-secondary px-4 py-2 rounded-3"
                                            @click="cancelForm"
                                        >
                                            <i class="bx bx-x"></i> Cancel
                                        </button>
                                        <button 
                                            type="submit" 
                                            class="btn btn-primary px-4 py-2 rounded-3 shadow-sm"
                                            :disabled="submitting || !canEdit"
                                        >
                                            <i class="bx" :class="submitting ? 'bx-loader-alt bx-spin' : (isEditMode ? 'bx-save' : 'bx-send')"></i>
                                            {{ submitting ? 'Processing...' : (isEditMode ? 'Update Application' : 'Submit Application') }}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import Swal from 'sweetalert2';
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: 'EmpLeaveApplicationsWFHEdit',
    metaInfo: {
        titleTemplate: '%s | Employee WFH Application'
    },
    components: {
        MainLayout,
        flatPickr,
        Treeselect
    },
    data() {
        return {
            formData: {
                id: null,
                office_id: null,
                emp_id: null,
                from_date: null,
                to_date: null,
                days: 0,
                remarks: '',
                supervisor_approval: null,
                hr_approval: null,
                employee: null
            },
            officeList: [],
            employeeList: [],
            holidayList: [], // Store government holidays
            excludedDates: [], // Store excluded dates (weekends + holidays)
            errors: {},
            submitting: false,
            isEditMode: false,
            holidayCount: 0
        }
    },
    computed: {
        canEdit() {
            if (!this.isEditMode) return true;
            return (!this.formData.supervisor_approval || this.formData.supervisor_approval !== 'Approved') && 
                   (!this.formData.hr_approval || this.formData.hr_approval !== 'Approved');
        },
        sortedEmployeeList() {
            if (!this.employeeList || !this.employeeList.length) return [];
            return [...this.employeeList].sort((a, b) => {
                return a.label.localeCompare(b.label);
            });
        }
    },
    watch: {
        'formData.from_date': function(newVal, oldVal) {
            this.calculateDays();
        },
        'formData.to_date': function(newVal, oldVal) {
            this.calculateDays();
        },
        'formData.office_id': function(newVal, oldVal) {
            if (newVal && !this.isEditMode) {
                this.getEmployeesByOffice(newVal);
                this.getHolidaysByOffice(newVal);
            } else if (!newVal) {
                this.employeeList = [];
                this.formData.emp_id = null;
                this.holidayList = [];
            }
        }
    },
    created() {
        this.setup_urls();
        this.initData();
        this.checkEditMode();
    },
    methods: {
        initData: async function() {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me('.leave-app-form');
            let url = ref.apiUrl('api/v1/client/ajax/leave_app_add_edit_init_data');

            try {
                let res = await jq.get(url);
                
                // Set offices list
                if (res.data.offices && res.data.offices.length) {
                    this.officeList = res.data.offices.map(office => ({
                        id: office.id,
                        label: office.name
                    }));
                }
                
                // Set employees list if provided in init data
                // if (res.data.employees && res.data.employees.length) {
                //     this.employeeList = res.data.employees.map(emp => ({
                //         id: emp.id,
                //         label: `${emp.first_name} ${emp.last_name}${emp.employee_code ? ' (' + emp.employee_code + ')' : ''}`
                //     }));
                // }
                
                // Set user's default office if available
                if (res.data.user_office && res.data.user_office.id && !this.isEditMode) {
                    this.formData.office_id = res.data.user_office.id;
                    // Load employees for default office
                    if (res.data.user_office.id) {
                        await this.getEmployeesByOffice(res.data.user_office.id);
                        await this.getHolidaysByOffice(res.data.user_office.id);
                    }
                }
                
                // If editing, set form data
                if (res.data.wfh_app && this.isEditMode) {
                    this.formData = {
                        id: res.data.wfh_app.id,
                        office_id: res.data.wfh_app.office_id,
                        emp_id: res.data.wfh_app.emp_id,
                        from_date: res.data.wfh_app.from_date,
                        to_date: res.data.wfh_app.to_date,
                        days: res.data.wfh_app.days,
                        remarks: res.data.wfh_app.remarks,
                        supervisor_approval: res.data.wfh_app.supervisor_approval,
                        hr_approval: res.data.wfh_app.hr_approval,
                        employee: res.data.wfh_app.employee
                    };
                    
                    // Load holidays for the office in edit mode
                    if (res.data.wfh_app.office_id) {
                        await this.getHolidaysByOffice(res.data.wfh_app.office_id);
                        this.calculateDays(); // Recalculate days to show excluded dates
                    }
                }
                
            } catch(error) {
                this.alert(ref.err_msg(error), 'error');
            } finally {
                ref.wait_me('.leave-app-form', 'hide');
            }
        },
        
        getEmployeesByOffice: async function(officeId) {
            let ref = this;
            let jq = ref.jq();
            
            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_employees_by_office'), {
                    office_id: officeId
                });
                
                if (res.data && res.data.length) {
                    this.employeeList = res.data.map(emp => ({
                        id: emp.id,
                        label: `${emp.first_name} ${emp.last_name}${emp.employee_code ? ' (' + emp.employee_code + ')' : ''}`
                    }));
                } else {
                    this.employeeList = [];
                    this.formData.emp_id = null;
                }
            } catch(error) {
                ref.alert(ref.err_msg(error), 'error');
            }
        },
        
        getHolidaysByOffice: async function(officeId) {
            let ref = this;
            let jq = ref.jq();
            
            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_holidays_by_office'), {
                    office_id: officeId
                });

                console.log('res.data.holidays', res.data.holidays);
                
                if (res.data && res.data.holidays && res.data.holidays.length) {
                    this.holidayList = res.data.holidays.map(holiday => holiday.date);
                } else {
                    this.holidayList = [];
                }
            } catch(error) {
                console.error('Error fetching holidays:', error);
                this.holidayList = [];
            }
        },
        
        isWeekend: function(date) {
            const day = date.getDay();
            // 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday
            return day === 5 || day === 6; // Friday and Saturday are weekends
        },
        
        isHoliday: function(date) {
            if (!this.holidayList || !this.holidayList.length) return false;
            const dateString = this.formatDateYMD(date);
            return this.holidayList.includes(dateString);
        },
        
        calculateDays() {
            if (this.formData.from_date && this.formData.to_date) {
                const fromDate = new Date(this.formData.from_date);
                const toDate = new Date(this.formData.to_date);
                
                if (toDate >= fromDate) {
                    let workingDays = 0;
                    let excludedDates = [];
                    const currentDate = new Date(fromDate);
                    
                    while (currentDate <= toDate) {
                        const isWeekend = this.isWeekend(currentDate);
                        const isHoliday = this.isHoliday(currentDate);
                        
                        if (!isWeekend && !isHoliday) {
                            workingDays++;
                        } else {
                            // Track excluded dates for display
                            excludedDates.push(new Date(currentDate));
                        }
                        
                        currentDate.setDate(currentDate.getDate() + 1);
                    }
                    
                    this.formData.days = workingDays;
                    this.excludedDates = excludedDates;
                    this.holidayCount = excludedDates.filter(date => this.isHoliday(date)).length;
                } else {
                    this.formData.days = 0;
                    this.excludedDates = [];
                    this.holidayCount = 0;
                }
            } else {
                this.formData.days = 0;
                this.excludedDates = [];
                this.holidayCount = 0;
            }
        },
        
        formatDateYMD: function(date) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        },
        
        formatDate: function(date) {
            if (!date) return '';
            return new Date(date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
            });
        },
        
        checkEditMode() {
            const id = this.$route.params.id;
            if (id && id !== 'add-edit') {
                this.isEditMode = true;
            }
        },
        
        validateForm() {
            this.errors = {};
            
            if (!this.formData.office_id) {
                this.errors.office_id = 'Please select an office';
            }
            
            if (!this.formData.emp_id) {
                this.errors.emp_id = 'Please select an employee';
            }
            
            if (!this.formData.from_date) {
                this.errors.from_date = 'From date is required';
            }
            
            if (!this.formData.to_date) {
                this.errors.to_date = 'To date is required';
            }
            
            if (this.formData.from_date && this.formData.to_date) {
                const fromDate = new Date(this.formData.from_date);
                const toDate = new Date(this.formData.to_date);
                
                if (toDate < fromDate) {
                    this.errors.to_date = 'To date must be greater than or equal to from date';
                }
            }
            
            if (this.formData.days <= 0) {
                this.errors.to_date = 'No working days selected. Please select valid date range with working days.';
            }
            
            if (!this.formData.remarks || !this.formData.remarks.trim()) {
                this.errors.remarks = 'Please provide a reason for WFH request';
            } else if (this.formData.remarks.length > 500) {
                this.errors.remarks = 'Remarks cannot exceed 500 characters';
            }
            
            return Object.keys(this.errors).length === 0;
        },
        
        async submitForm() {
            if (!this.validateForm()) {
                this.alert('Please fix the errors before submitting', 'error');
                return;
            }
            
            if (!this.canEdit) {
                this.alert('This application cannot be modified as it has been approved', 'error');
                return;
            }
            
            const result = await Swal.fire({
                title: this.isEditMode ? 'Update Application?' : 'Submit Application?',
                text: this.isEditMode ? 'Are you sure you want to update this WFH application?' : 'Are you sure you want to submit this WFH application?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Yes, proceed',
                cancelButtonText: 'Cancel'
            });
            
            if (result.isConfirmed) {
                if (this.isEditMode) {
                    await this.updateWfhApplication();
                } else {
                    await this.createWfhApplication();
                }
            }
        },
        
        async createWfhApplication() {
            let ref = this;
            let jq = ref.jq();
            let url = ref.apiUrl('api/v1/client/ajax/create_wfh_app');
            
            let form_data = {
                office_id: this.formData.office_id,
                emp_id: this.formData.emp_id,
                from_date: this.formData.from_date,
                to_date: this.formData.to_date,
                days: this.formData.days,
                remarks: this.formData.remarks
            };
            
            try {
                this.submitting = true;
                ref.wait_me('.leave-app-form');
                let res = await jq.post(url, form_data);
                
                this.alert(res.msg, 'success');
                this.$router.push('/emp/wfh-applications');
            } catch(error) {
                if (error.response && error.response.data && error.response.data.errors) {
                    this.errors = error.response.data.errors;
                    this.alert('Please fix the validation errors', 'error');
                } else {
                    ref.alert(ref.err_msg(error), 'error');
                }
            } finally {
                this.submitting = false;
                ref.wait_me('.leave-app-form', 'hide');
            }
        },
        
        async updateWfhApplication() {
            let ref = this;
            let jq = ref.jq();
            let url = ref.apiUrl('api/v1/client/ajax/update_wfh_app');
            
            let form_data = {
                id: this.formData.id,
                office_id: this.formData.office_id,
                from_date: this.formData.from_date,
                to_date: this.formData.to_date,
                days: this.formData.days,
                remarks: this.formData.remarks
            };
            
            try {
                this.submitting = true;
                ref.wait_me('.leave-app-form');
                let res = await jq.post(url, form_data);
                
                this.alert(res.msg, 'success');
                this.$router.push('/emp/wfh-applications');
            } catch(error) {
                if (error.response && error.response.data && error.response.data.errors) {
                    this.errors = error.response.data.errors;
                    this.alert('Please fix the validation errors', 'error');
                } else {
                    ref.alert(ref.err_msg(error), 'error');
                }
            } finally {
                this.submitting = false;
                ref.wait_me('.leave-app-form', 'hide');
            }
        },
        
        cancelForm() {
            this.$router.push('/emp/wfh-applications');
        },
        
        getInitials(firstName, lastName) {
            return (firstName.charAt(0) || '') + (lastName.charAt(0) || '');
        },
        
        getApprovalBadgeClass(status) {
            const classes = {
                'Pending': 'bg-warning text-dark',
                'Approved': 'bg-success text-white',
                'Rejected': 'bg-danger text-white'
            };
            return classes[status] || 'bg-secondary text-white';
        }
    }
}
</script>

<style scoped>
/* Previous styles remain the same */
.bg-gradient-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.text-white-50 {
    color: rgba(255, 255, 255, 0.7) !important;
}

.avatar {
    width: 45px;
    height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.avatar-md {
    width: 50px;
    height: 50px;
}

.avatar-initial {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 1rem;
}

.form-label {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-bottom: 0.5rem;
    color: #495057;
}

.form-control, .flatpickr-input {
    background-color: #f8f9fa !important;
    border: none !important;
    height: 45px !important;
    font-size: 0.9rem !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
    border-radius: 8px !important;
    transition: all 0.2s ease;
}

.form-control:focus, .flatpickr-input:focus {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
    outline: none;
}

textarea.form-control {
    height: auto !important;
}

.input-group-text {
    background-color: #f8f9fa;
    border: none;
    color: #667eea;
}

.btn {
    font-weight: 500;
    transition: all 0.2s ease;
    font-size: 0.9rem;
    border-radius: 8px !important;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
}

.btn-primary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
}

.btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.btn-outline-secondary {
    border: 1px solid #dee2e6;
    color: #6c757d;
    background: transparent;
}

.btn-outline-secondary:hover {
    background-color: #f8f9fa;
    border-color: #c1c9d0;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
}

.card {
    border-radius: 16px;
    transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}

.badge {
    padding: 0.4rem 0.8rem;
    font-weight: 500;
    border-radius: 30px;
}

.alert-info {
    background-color: #e0f2fe;
    border: none;
    color: #0369a1;
}

.is-invalid {
    border: 1px solid #dc3545 !important;
    background-color: #fff5f5 !important;
}

.invalid-feedback {
    font-size: 0.75rem;
    margin-top: 0.25rem;
}

/* Treeselect Custom Styles */
:deep(.treeselect-custom .vue-treeselect__control) {
    background-color: #f8f9fa !important;
    border: none !important;
    border-radius: 8px !important;
    min-height: 45px !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
    background-color: #f1f3f5 !important;
}

:deep(.treeselect-custom .vue-treeselect__placeholder) {
    color: #6c757d !important;
}

:deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
}

:deep(.treeselect-custom .vue-treeselect__menu) {
    border-radius: 8px !important;
    overflow: hidden !important;
}

@media (max-width: 768px) {
    .container-fluid {
        padding: 0 1rem;
    }
}
</style>