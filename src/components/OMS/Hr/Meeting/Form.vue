<template>
    <section>
        <main-layout>
            <div class="mb-4">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item">
                            <router-link to="/hr" class="text-decoration-none">HR</router-link>
                        </li>
                        <li class="breadcrumb-item">
                            <router-link to="/meeting/meetings" class="text-decoration-none">Meetings</router-link>
                        </li>
                        <li class="breadcrumb-item active" aria-current="page">New Meeting</li>
                    </ol>
                </nav>
            </div>

            <div class="card wait-me">
                <div class="card-body">
                    <h4 class="card-title mb-4">Schedule New Meeting</h4>
                    
                    <!-- Row 1: Only Meeting Agenda -->
                    <div class="row mb-4">
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">
                                Meeting Title <span class="text-danger">*</span>
                            </label>
                            <input type="text" class="form-control" 
                                   v-model="form_data.title" 
                                   placeholder="Enter meeting title" 
                                   required>
                        </div>

                         <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">
                                Host <span class="text-danger">*</span>
                            </label>
                             <treeselect 
                                    :options="employeeList" 
                                    v-model="form_data.host_id" 
                                    placeholder="Select host..."
                                    class="custom-border-treeselect"
                                    @input="onHostChange"
                                >
                                </treeselect>
                        </div>                       
                    </div>

                    
                    
                    <!-- Row 2: Date, Time, Duration, Buffer -->
                    <div class="row mb-4">
                        <div class="col-md-3 mb-3">
                            <label class="form-label fw-semibold">
                                Date <span class="text-danger">*</span>
                            </label>
                            <flat-pickr class="form-control" 
                                       v-model="form_data.meeting_date" 
                                       :config="flatPickrConfigs.meeting_date" 
                                       placeholder="Select date">
                            </flat-pickr>
                        </div>
                        
                        <div class="col-md-3 mb-3">
                            <label class="form-label fw-semibold">
                                Start Time <span class="text-danger">*</span>
                            </label>
                            <select class="form-select" v-model="form_data.start_time" required>
                                <option value="">Select start time</option>
                                <option v-for="time in timeOptions" :key="time" :value="time">
                                    {{ time }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="col-md-3 mb-3">
                            <label class="form-label fw-semibold">
                                End Time <span class="text-danger">*</span>
                            </label>
                            <select class="form-select" v-model="form_data.end_time" required>
                                <option value="">Select end time</option>
                                <option v-for="time in timeOptions" :key="time" :value="time">
                                    {{ time }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="col-md-3 mb-3">
                            <label class="form-label fw-semibold">Duration (minutes)</label>
                            <div class="form-control bg-light">
                                {{ form_data.duration_minutes || 0 }} minutes
                            </div>
                        </div>

                        <!-- DONT REMOVE THIS CODE -->

                        <!-- <div class="col-md-3 mb-3">
                            <label class="form-label fw-semibold">Buffer Time</label>
                            <select class="form-select" v-model="form_data.buffer_time">
                                <option value="15">15 minutes</option>
                                <option value="30">30 minutes</option>
                                <option value="45">45 minutes</option>
                                <option value="60">60 minutes</option>
                            </select>
                        </div> -->
                    </div>
                    
                    <!-- Row 3: Meeting Type with Conditional Fields in Same Row -->
                    <div class="row mb-4">
                        <!-- Meeting Type (First column) -->
                     <div class="col-md-3 mb-3">
                        <label class="form-label fw-semibold">
                            Meeting Type <span class="text-danger">*</span>
                        </label>
                        <select class="form-select" v-model="form_data.meeting_type_id" required>
                            <option value="">Select meeting type...</option>
                            <option v-for="type in meetingType" :key="type.id" :value="type.id">
                                {{ type.label }}
                            </option>
                        </select>
                    </div>
                        
                        <!-- Virtual Meeting Field (Second column) -->
                        <div v-if="form_data.meeting_type_id == 1" class="col-md-9 mb-3">
                            <label class="form-label fw-semibold">
                                Meeting Link <span class="text-danger">*</span>
                            </label>
                            <input type="url" class="form-control" 
                                   v-model="form_data.online_meeting_link" 
                                   placeholder="https://meet.google.com/xxx-xxxx-xxx"
                                   required>
                        </div>
                        
                        <!-- External Meeting Fields (Second, Third, and Fourth columns) -->
                        <div v-if="form_data.meeting_type_id == 3" class="col-md-9">
                            <div class="row">
                                <div class="col-md-4 mb-3">
                                    <label class="form-label fw-semibold">
                                        Company Name
                                    </label>
                                    <input type="text" class="form-control" 
                                           v-model="form_data.external_meeting_company_name" 
                                           placeholder="Enter company name"
                                           required>
                                </div>
                                <div class="col-md-4 mb-3">
                                    <label class="form-label fw-semibold">
                                        Client Name
                                    </label>
                                    <input type="text" class="form-control" 
                                           v-model="form_data.external_meeting_client_name" 
                                           placeholder="Enter client name"
                                           required>
                                </div>
                                <div class="col-md-4 mb-3">
                                    <label class="form-label fw-semibold">Address <span class="text-danger">*</span> </label>
                                    <textarea class="form-control" 
                                              v-model="form_data.external_meeting_location" 
                                              placeholder="Enter address"
                                              rows="1"
                                              style="min-height: 38px;">
                                    </textarea>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Empty space for other meeting types -->
                        <div v-if="form_data.meeting_type_id == 2" class="col-md-9 mb-3">
                             <label class="form-label fw-semibold">
                                Meeting Room <span class="text-danger">*</span>
                            </label>
                            <input type="url" class="form-control" 
                                   v-model="form_data.conference_room" 
                                   placeholder=""
                                   required>
                        </div>
                    </div>
                    
                    <!-- Row 4: Participants with Select All -->
                    <div class="row mb-4">
                        <div class="col-md-12">
                            <div class="d-flex align-items-center justify-content-between mb-2">
                                <label class="form-label fw-semibold">
                                    Participants <span class="text-danger">*</span>
                                </label>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" 
                                           v-model="selectAllEmployees" 
                                           @change="toggleSelectAll" 
                                           id="selectAll">
                                    <label class="form-check-label" for="selectAll">
                                        Select All Employees
                                    </label>
                                </div>
                            </div>
                            
                            <!-- Show participants only if "Select All" is NOT checked -->
                            <div v-if="!selectAllEmployees">
                                <treeselect :options="employeeList" 
                                           multiple
                                           v-model="form_data.emp_ids" 
                                           placeholder="Select participants..."
                                           class="custom-border-treeselect">
                                </treeselect>
                            </div>
                            
                            <!-- Show message when "Select All" is checked -->
                            <div v-else class="alert alert-info mt-2">
                                <i class="bx bx-info-circle me-2"></i>
                                All employees will be invited to this meeting.
                            </div>
                        </div>
                    </div>


                    <div class="row mb-4" v-if="!form_data.id">
                        <div class="col-md-3">
                            <div class="d-flex align-items-center justify-content-between mb-2">
                                 
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" 
                                        v-model="form_data.toggleRepeat" 
                                        @click="setToggleRepeat" 
                                        id="toggleRepeat"
                                    >
                                    <label class="form-check-label" for="toggleRepeat">
                                        Repeat Meeting?
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div class="col-md-3 mb-3" v-if="form_data.toggleRepeat">
                            <label class="form-label fw-semibold">
                                Select Days <span class="text-danger">*</span>
                            </label>
                            <select class="form-select" v-model="form_data.repeat_day" required>
                                <option value="">Select Days</option>
                                <option v-for="item in repeatedDays" :key="item.value" :value="item.value">
                                    {{ item.label }}
                                </option>
                            </select>
                        </div>
                    </div>

                   
                    
                    <!-- Action Buttons -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="d-flex justify-content-end gap-2">
                                <button class="btn btn-outline-secondary" @click="backList()">
                                    <i class="bx bx-arrow-back me-1"></i> Back
                                </button>
                                <button class="btn btn-primary" @click="saveFormData()">
                                    <i class="bx bx-save me-1"></i> Save Meeting
                                </button>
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
import Treeselect from "@riophae/vue-treeselect";
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2';

export default {
    name: 'CreateMeeting',
    components: {
        MainLayout,
        Treeselect
    },
    data() {
        return {
            form_data: {
                id: null,
                title: null,
                meeting_date: null,
                start_time: '11:00',
                end_time: '11:15',
                duration_minutes: null,
                meeting_type_id: 1,
                emp_ids: [],
                host_id: 0,
                host_name: '',
                online_meeting_link: null,
                external_meeting_company_name: null,
                external_meeting_client_name: null,
                external_meeting_location: null,
                conference_room: null,
                buffer_time: 15,
                toggleRepeat: false,
                repeat_day: 5,
                office_id: null,
                company_id: null
            },
            selectAllEmployees: false,
            meetingType: [
                { id: 1, label: 'Online Meeting' },
                { id: 2, label: 'Conference Room' },
                { id: 3, label: 'External Meeting' }
            ],
            timeOptions: this.generateTimeOptions(),
            repeatedDays: [
                { value: 5, label: '5 Days' },
                { value: 10, label: '10 Days' },
                { value: 15, label: '15 Days' },
                { value: 20, label: '20 Days' },
                { value: 25, label: '25 Days' },
                { value: 30, label: '30 Days' },
            ],
            flatPickrConfigs: {
                meeting_date: {
                    dateFormat: 'd M Y',
                    minDate: 'today',
                }
            },
            employeeList: [],
            empLoading: false
        };
    },
    methods: {
        getMeetingData: async function (id) {
            const ref = this
            const jq = ref.jq()

            try {
                ref.wait_me('.wait-me');
                const params = { id }
                const res = await jq.get(
                    ref.apiUrl("api/v1/client/meeting/get_meeting_by_id"),
                    params
                )

                const meeting = res.data.meeting
                
                meeting.meeting_date = meeting.meeting_date
                    ? new Date(meeting.meeting_date)
                    : null

                meeting.emp_ids = meeting.participants
                    ? meeting.participants.map(p => p.participant_id)
                    : []
                
                this.form_data = meeting
                
                this.selectAllEmployees = meeting.selectAllEmployees

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            } finally {
                ref.wait_me('.wait-me', 'hide')
            }
        },
        onHostChange(newHostId) {
            const host = this.employeeList.find(e => e.id === newHostId);
            this.form_data.host_name = host ? host.label : null;
        },
        generateTimeOptions() {
            const options = [];
            let start = 11; // Start at 11 AM
            let end = 19;   // End at 7 PM (19:00)
            for (let hour = start; hour <= end; hour++) {
                for (let minute = 0; minute < 60; minute += 15) {
                    let time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                    options.push(time);
                }
            }
            return options;
        },
        calculateDuration() {
            if (this.form_data.start_time && this.form_data.end_time) {
                const startTime = new Date(`1970-01-01T${this.form_data.start_time}Z`);
                const endTime = new Date(`1970-01-01T${this.form_data.end_time}Z`);
                const duration = (endTime - startTime) / (1000 * 60); // duration in minutes
                this.form_data.duration_minutes = duration;
            }
        },
        toggleSelectAll() {
            if (this.selectAllEmployees) {
                this.form_data.emp_ids = this.employeeList.map(e => e.id);
            } else {
                this.form_data.emp_ids = [];
            }
        },
        setToggleRepeat() {
            console.log('date11', this.form_data.toggleRepeat)
            this.form_data.toggleRepeat = !this.form_data.toggleRepeat
        },
        async getEmployees() {
            this.empLoading = true
            const ref = this;
            const jq = ref.jq();
            try {
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/employee_list"));
                if (res.data && res.data.employees && res.data.employees.length) {
                    this.employeeList = res.data.employees.map(e => ({
                        id: e.id,
                        label: `${e.first_name} ${e.last_name}`,
                    }));

                    if (this.form_data.host_id) {  // for seting host name
                        this.onHostChange(this.form_data.host_id)
                    }

                    // Get first employee with valid office_id and company_id
                    let validEmp = null;
                    for (const emp of res.data.employees) {
                        if (emp.office_id && emp.company_id) {
                            validEmp = emp;
                            break;
                        }
                    }

                    if (validEmp) {
                        this.form_data.office_id = validEmp.office_id;
                        this.form_data.company_id = validEmp.company_id;
                    }

                } else {
                    this.employeeList = [];
                }
            this.empLoading = false
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        backList() {
            this.$router.push('/meeting/meetings');
        },
        saveFormData: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/meeting/create_or_update_meeting');
            let jq = ref.jq();

            console.log('ss', this.form_data)

            // Validate required fields
            if (!this.form_data.title) {
                ref.alert('Please enter meeting title', 'error');
                return;
            }
            if (!this.form_data.meeting_date) {
                ref.alert('Please select meeting date', 'error');
                return;
            }
            if (!this.form_data.start_time) {
                ref.alert('Please select start time', 'error');
                return;
            }
            if (!this.form_data.host_id) {
                ref.alert('Please select Host', 'error');
                return;
            }
            if (!this.form_data.host_name) {
                ref.alert('Please select Host', 'error');
                return;
            }
            if (!this.form_data.end_time) {
                ref.alert('Please select end time', 'error');
                return;
            }
            if (!this.form_data.meeting_type_id) {
                ref.alert('Please select meeting type', 'error');
                return;
            }
            if (this.form_data.emp_ids.length === 0) {
                ref.alert('Please select at least one participant', 'error');
                return;
            }

            // Validate conditional fields based on meeting type
            if (this.form_data.meeting_type_id == 1 && !this.form_data.online_meeting_link) {
                ref.alert('Please enter meeting link for virtual meeting', 'error');
                return;
            }
            if (this.form_data.meeting_type_id == 3) {
                if (!this.form_data.external_meeting_company_name) {
                    ref.alert('Please enter company name for external meeting', 'error');
                    return;
                }
                if (!this.form_data.external_meeting_client_name) {
                    ref.alert('Please enter client name for external meeting', 'error');
                    return;
                }
            }

            // Check if this is an edit operation and has existing attendance
            if (this.hasExistingAttendance()) {
                Swal.fire({
                    title: '⚠️ Existing Attendance Records Found',
                    text: "This meeting has recorded attendance. Updating meeting details may remove all attendance data. Do you want to proceed?",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#aaa',
                    confirmButtonText: 'Yes, Update Anyway',
                    cancelButtonText: 'Cancel'
                }).then((result) => {
                    if (result.isConfirmed) {
                        ref.confirm_save_meeting();
                    }
                });
                return;
            }

            // If not edit mode or no existing attendance, save directly
            await this.confirm_save_meeting();
        },

        confirm_save_meeting: async function() {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/meeting/create_or_update_meeting');
            let jq = ref.jq();

            try {
                const res = await jq.post(url, this.form_data);
                this.alert(res.msg);
                this.$router.push('/meeting/meetings');
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },

        hasExistingAttendance: function() {
            if (this.form_data && this.form_data.participants) {
                return this.form_data.participants.some(p => 
                    p.attendance_status && p.attendance_status !== ''
                );
            }
            return false;
        }

    },
    watch: {
        'form_data.start_time'(newStartTime, oldStartTime) {
            this.calculateDuration();
        },
        'form_data.end_time'(newEndTime, oldEndTime) {
            this.calculateDuration();
        }
    },
    created: function () {
        this.setup_urls();
        this.getEmployees();

        if (this.$route.params.id) {
            const meeting_id = this.hash_id(this.$route.params.id, false)[0]
            if (!meeting_id) {
                this.$router.push(`/meeting/meetings`);
            }

            this.getMeetingData(meeting_id)
        }
    },
    mounted() {
        console.log(this.$store.state.site.company);
    }
}
</script>

<style scoped>
.breadcrumb {
    background: none;
    padding: 0;
    margin: 0;
}

.breadcrumb-item a {
    color: #6c757d;
}

.breadcrumb-item.active {
    color: #495057;
}

.card {
    border: 1px solid #dee2e6;
    border-radius: 8px;
}

.card-title {
    color: #343a40;
    font-weight: 600;
}

.form-label {
    color: #495057;
    margin-bottom: 0.5rem;
}

.form-control, .form-select {
    border: 1px solid #ced4da;
    border-radius: 6px;
    padding: 0.5rem 0.75rem;
}

.form-control:focus, .form-select:focus {
    border-color: #86b7fe;
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
}

.form-control.bg-light {
    background-color: #f8f9fa !important;
    border: 1px solid #e9ecef;
}

.treeselect-custom {
    border: 1px solid #ced4da;
    border-radius: 6px;
    min-height: 38px;
}

.btn {
    padding: 0.5rem 1.5rem;
    border-radius: 6px;
    font-weight: 500;
}

.btn-outline-secondary {
    border: 1px solid #6c757d;
    color: #6c757d;
}

.btn-outline-secondary:hover {
    background-color: #6c757d;
    color: white;
}

.btn-primary {
    background-color: #0d6efd;
    border-color: #0d6efd;
}

.btn-primary:hover {
    background-color: #0b5ed7;
    border-color: #0a58ca;
}

.alert-info {
    background-color: #e7f1ff;
    border-color: #b3d4ff;
    color: #004085;
}

/* Adjust textarea height to match other form controls */
textarea.form-control {
    resize: vertical;
    min-height: 38px;
}

.custom-border-treeselect .vue-treeselect__control {
    height: 50px;
}


</style>