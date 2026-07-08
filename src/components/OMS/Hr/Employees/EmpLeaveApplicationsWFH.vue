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
                                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                                    Applications
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <!-- Statistics Cards -->
                <div class="row g-3 mb-4">
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                                        <i class="bx bx-calendar-check fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Total Applications</span>
                                        <h4 class="mb-0 fw-bold">{{ listData ? listData.length : 0 }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-warning text-white rounded-3 me-3">
                                        <i class="bx bx-time fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Pending (Supervisor)</span>
                                        <h4 class="mb-0 fw-bold text-warning">{{ pendingSupervisorCount }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-info text-white rounded-3 me-3">
                                        <i class="bx bx-user-check fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Pending (HR)</span>
                                        <h4 class="mb-0 fw-bold text-info">{{ pendingHRCount }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-success text-white rounded-3 me-3">
                                        <i class="bx bx-check-circle fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Approved</span>
                                        <h4 class="mb-0 fw-bold text-success">{{ approvedCount }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Filter Card -->
                <div class="row mb-4">
                    <div class="col-12">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-header bg-white py-3 border-0">
                                <div class="d-flex align-items-center">
                                    <i class="bx bx-filter-alt text-primary me-2"></i>
                                    <span class="fw-semibold">Filter WFH Applications</span>
                                </div>
                            </div>
                            <div class="card-body p-4">
                                <div class="row g-3">
                                    <div class="col-md-3">
                                        <label class="form-label text-muted small fw-semibold mb-1">
                                            <i class="bx bx-calendar me-1"></i>From Date
                                        </label>
                                        <flat-pickr 
                                            class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                                            v-model="search.from_date"
                                            :config="{ 
                                                dateFormat: 'Y-m-d',
                                                altFormat: 'F j, Y',
                                                altInput: true
                                            }" 
                                            placeholder="Select from date"
                                        />
                                    </div>
                                    <div class="col-md-3">
                                        <label class="form-label text-muted small fw-semibold mb-1">
                                            <i class="bx bx-calendar me-1"></i>To Date
                                        </label>
                                        <flat-pickr 
                                            class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                                            v-model="search.to_date"
                                            :config="{ 
                                                dateFormat: 'Y-m-d',
                                                altFormat: 'F j, Y',
                                                altInput: true
                                            }" 
                                            placeholder="Select to date"
                                        />
                                    </div>
                                    <div class="col-md-3">
                                        <label class="form-label text-muted small fw-semibold mb-1">
                                            <i class="bx bx-check-circle me-1"></i>Supervisor Status
                                        </label>
                                        <treeselect 
                                            v-model="search.supervisor_approval" 
                                            :options="approvalStatusList"
                                            placeholder="Select status"
                                            class="treeselect-custom"
                                            :clearable="true"
                                            :append-to-body="true"
                                        />
                                    </div>
                                    <div class="col-md-3">
                                        <label class="form-label text-muted small fw-semibold mb-1">
                                            <i class="bx bx-check-shield me-1"></i>HR Status
                                        </label>
                                        <treeselect 
                                            v-model="search.hr_approval" 
                                            :options="approvalStatusList"
                                            placeholder="Select status"
                                            class="treeselect-custom"
                                            :clearable="true"
                                            :append-to-body="true"
                                        />
                                    </div>
                                    <div class="col-md-2 d-flex align-items-end gap-2">
                                        <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm flex-grow-1" @click="searchData()">
                                            <i class="bx bx-search me-2"></i>Search
                                        </button>
                                        <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="clearSearchData()">
                                            <i class="bx bx-reset"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Card -->
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <!-- Card Header -->
                    <div class="card-header bg-gradient-primary text-white p-4 border-0">
                        <div class="row align-items-center">
                            <div class="col-md-8">
                                <h4 class="mb-0 fw-bold">
                                    <i class="bx bx-home-smile me-2"></i>Work From Home Applications
                                </h4>
                                <p class="text-white-50 mb-0 mt-1 small">
                                    Manage and track employee work from home requests
                                </p>
                            </div>
                            <div class="col-md-4 text-end">
                                <button
                                    class="btn btn-light btn-sm px-4 py-2 rounded-3 fw-semibold shadow-sm"
                                    @click="go_to_add()"
                                >
                                    <i class="bx bx-plus-circle me-2"></i> New Application
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Table Section -->
                    <div class="card-body p-0">
                        <div class="table-responsive wait-me">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="bg-light">
                                    <tr>
                                        <th class="ps-4" width="50">SL#</th>
                                        <th width="250">Employee Information</th>
                                        <th class="text-center">Applied Date</th>
                                        <th>WFH Period</th>
                                        <th class="text-center">Days</th>
                                        <th class="text-center">Supervisor Status</th>
                                        <th class="text-center">HR Status</th>
                                        <th class="text-center" width="120">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="border-top-0">
                                    <tr v-if="listData === null">
                                        <td colspan="8" class="text-center py-5">
                                            <div class="spinner-border text-primary" role="status">
                                                <span class="visually-hidden">Loading...</span>
                                            </div>
                                            <p class="text-muted mt-2">Loading applications...</p>
                                        </td>
                                    </tr>
                                    <tr v-else-if="listData && !listData.length">
                                        <td colspan="8" class="text-center py-5">
                                            <div class="empty-state">
                                                <i class="bx bx-calendar-x fs-1 text-muted mb-3"></i>
                                                <h5 class="text-muted mb-2">No Applications Found</h5>
                                                <p class="text-muted small mb-3">Create your first WFH application using the button above.</p>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr v-else v-for="(item, index) in listData" :key="index" class="wfh-row">
                                        <td class="ps-4 fw-medium text-muted">{{ index + pagination.slOffset }}</td>
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <div class="avatar avatar-md me-3" @click="employeeDetails(item)" style="cursor: pointer;">
                                                    <img 
                                                        v-if="item.employee && item.employee.avatar && item.employee.avatar.exists" 
                                                        :src="item.employee.avatar.url" 
                                                        class="rounded-circle" 
                                                        :alt="item.employee.first_name"
                                                        style="width: 45px; height: 45px; object-fit: cover;"
                                                    >
                                                    <span v-else class="avatar-initial rounded-circle bg-gradient-primary text-white" 
                                                        style="width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                                                        {{ item.employee ? (item.employee.first_name ? item.employee.first_name.charAt(0) : '') + (item.employee.last_name ? item.employee.last_name.charAt(0) : '') : 'U' }}
                                                    </span>
                                                </div>
                                                <div class="employee-info" @click="employeeDetails(item)" style="cursor: pointer;">
                                                    <h6 class="mb-1 fw-semibold">
                                                        {{ item.employee ? item.employee.first_name : '' }} {{ item.employee ? item.employee.last_name : '' }}
                                                    </h6>
                                                    <div class="d-flex flex-wrap gap-2">
                                                        <span class="badge bg-light text-dark rounded-pill px-2 py-1">
                                                            <i class="bx bx-id-card me-1"></i>{{ item.employee ? item.employee.employee_code : 'N/A' }}
                                                        </span>
                                                    </div>
                                                    <small class="text-muted" v-if="item.employee && item.employee.designation">
                                                        {{ item.employee.designation.name }}
                                                        <span v-if="item.employee.designation.department"> • {{ item.employee.designation.department.name }}</span>
                                                    </small>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="text-center">
                                            <div class="d-flex align-items-center justify-content-center">
                                                <i class="bx bx-calendar text-muted me-1"></i>
                                                <span>{{ item.applied_at ? dDateTime(item.applied_at) : '—' }}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <i class="bx bx-calendar me-1 text-muted"></i>
                                                <span class="small">
                                                    {{ item.from_date ? dDate(item.from_date) : '—' }} 
                                                    <span v-if="item.from_date && item.to_date">→</span> 
                                                    {{ item.to_date ? dDate(item.to_date) : '' }}
                                                </span>
                                            </div>
                                        </td>
                                        <td class="text-center">
                                            <span class="duration-badge">
                                                <i class="bx bx-calendar-week me-1"></i>
                                                {{ item.days }} day{{ item.days > 1 ? 's' : '' }}
                                            </span>
                                        </td>
                                        <td class="text-center">
                                            <span :class="['status-badge', getStatusClass(item.supervisor_approval)]">
                                                <span :class="['status-dot', getStatusDotClass(item.supervisor_approval)]"></span>
                                                {{ item.supervisor_approval || 'Pending' }}
                                            </span>
                                        </td>
                                        <td class="text-center">
                                            <span :class="['status-badge', getStatusClass(item.hr_approval)]">
                                                <span :class="['status-dot', getStatusDotClass(item.hr_approval)]"></span>
                                                {{ item.hr_approval || 'Pending' }}
                                            </span>
                                        </td>
                                        <td class="text-center">
                                            <div class="btn-group" role="group">
                                                <button 
                                                    class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                                                    @click="go_to_edit(item)"
                                                    title="Edit Application"
                                                    v-if="canEdit(item)"
                                                >
                                                    <i class="bx bx-pencil text-primary"></i>
                                                </button>
                                                <button 
                                                    class="btn btn-sm btn-icon btn-light rounded-circle"
                                                    @click="delete_wfh_app(item)"
                                                    title="Delete Application"
                                                    v-if="canDelete(item)"
                                                >
                                                    <i class="bx bx-trash text-danger"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Pagination -->
                    <div class="card-footer bg-white border-0 py-3" v-if="listData && listData.length > 0">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <p class="small text-muted mb-0">
                                    Showing <span class="fw-semibold">{{ pagination.from || 1 }}</span> to 
                                    <span class="fw-semibold">{{ pagination.to || listData.length }}</span> of 
                                    <span class="fw-semibold">{{ pagination.total || listData.length }}</span> applications
                                </p>
                            </div>
                            <div class="col-md-6">
                                <div class="d-flex justify-content-end">
                                    <b-pagination
                                        class="custom-pagination mb-0"
                                        size="sm"
                                        v-model="pagination.currentPage"
                                        pills
                                        :per-page="pagination.perPage"
                                        :total-rows="pagination.totalRows"
                                        @input="searchData"
                                    >
                                    </b-pagination>
                                </div>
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
import { BPagination } from "bootstrap-vue";
import Swal from 'sweetalert2';
import Treeselect from "@riophae/vue-treeselect";
import flatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

export default {
    name: 'EmpLeaveApplicationsWFH',
    metaInfo: {
        titleTemplate: '%s | Employee WFH Applications'
    },
    components: {
        MainLayout,
        BPagination,
        Treeselect,
        flatPickr,
    },
    data() {
        return {
            listData: null,
            approvalStatusList: [
                { id: 'Pending', label: 'Pending' },
                { id: 'Approved', label: 'Approved' },
                { id: 'Rejected', label: 'Rejected' }
            ],
            search: {
                from_date: null,
                to_date: null,
                supervisor_approval: null,
                hr_approval: null,
            },
            pagination: {
                currentPage: 1,
                perPage: 10,
                totalRows: 0,
                from: 1,
                to: 10,
                total: 0,
                slOffset: 1
            }
        }
    },
    computed: {
        pendingSupervisorCount() {
            if (!this.listData) return 0;
            return this.listData.filter(item => !item.supervisor_approval || item.supervisor_approval === 'Pending').length;
        },
        pendingHRCount() {
            if (!this.listData) return 0;
            return this.listData.filter(item => !item.hr_approval || item.hr_approval === 'Pending').length;
        },
        approvedCount() {
            if (!this.listData) return 0;
            return this.listData.filter(item => item.hr_approval === 'Approved' && item.supervisor_approval === 'Approved').length;
        }
    },
    created() {
        this.setup_urls();
    },
    mounted() {
        this.getWfhApps();
    },
    methods: {
        searchData() {
            this.pagination.currentPage = 1;
            this.getWfhApps();
        },
        clearSearchData() {
            this.search = {
                from_date: null,
                to_date: null,
                supervisor_approval: null,
                hr_approval: null,
            };
            this.getWfhApps();
        },
        getWfhApps: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                ref.wait_me('.wait-me');
                const params = Object.assign({}, 
                    { 
                        page: this.pagination.currentPage, 
                        per_page: this.pagination.perPage 
                    },
                    this.search
                );
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/emp_wfh_apps_with_pagination'), params);

                this.listData = res.data.applications.data;
                this.paginationData(res.data.applications);
            } catch(error) {
                this.alert(ref.err_msg(error), 'error');
            } finally {
                ref.wait_me('.wait-me', 'hide');
            }
        },
        go_to_add: function() {
            this.$router.push(`/emp/wfh-applications/add-edit`);
        },
        go_to_edit: function(row) {
            let hashed_id = this.hash_id(row.id);
            this.$router.push(`/emp/wfh-applications/add-edit/${hashed_id}`);
        },
        canEdit: function(item) {
            // Can edit only if not approved by both supervisor and HR
            return (!item.supervisor_approval || item.supervisor_approval !== 'Approved') && 
                   (!item.hr_approval || item.hr_approval !== 'Approved');
        },
        canDelete: function(item) {
            // Can delete only if not approved by both supervisor and HR
            return (!item.supervisor_approval || item.supervisor_approval !== 'Approved') && 
                   (!item.hr_approval || item.hr_approval !== 'Approved');
        },
        delete_wfh_app: async function(item) {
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
            }).then((result) => {
                if (result.isConfirmed) {
                    this.submit_delete_wfh_app(item);
                }
            });
        },
        submit_delete_wfh_app: async function(item) {
            let ref = this;
            let jq = ref.jq();
            let url = ref.apiUrl('api/v1/client/ajax/delete_wfh_app');

            let form_data = {
                wfh_app_id: item.id
            };

            try {
                ref.wait_me('.wait-me');
                let res = await jq.post(url, form_data);
                ref.alert(res.msg);
                this.getWfhApps();
            } catch(error) {
                ref.alert(ref.err_msg(error), 'error');
                ref.wait_me('.wait-me', 'hide');
            }
        },
        employeeDetails: function(item) {
            if (item.employee && item.employee.id) {
                let hashed_id = this.hash_id(item.employee.id);
                this.$router.push(`/hr/employees/details/${hashed_id}`);
            }
        },
        getStatusClass(status) {
            const classes = {
                'Pending': 'status-pending',
                'Approved': 'status-approved',
                'Rejected': 'status-rejected'
            };
            return classes[status] || 'status-pending';
        },
        getStatusDotClass(status) {
            const classes = {
                'Pending': 'dot-pending',
                'Approved': 'dot-approved',
                'Rejected': 'dot-rejected'
            };
            return classes[status] || 'dot-pending';
        },
        dDate(date) {
            if (!date) return '—';
            return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        },
        dDateTime(date) {
            if (!date) return '—';
            return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        }
    }
}
</script>

<style scoped>
/* Same styles as EmpLeaveApplications.vue */
.bg-gradient-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
.bg-gradient-success {
    background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
}
.bg-gradient-info {
    background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}
.bg-gradient-warning {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
.bg-gradient-danger {
    background: linear-gradient(135deg, #f5515f 0%, #9f041b 100%);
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
.form-label {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-bottom: 0.5rem;
    color: #495057;
}
.btn {
    font-weight: 500;
    transition: all 0.2s ease;
    font-size: 0.875rem;
    border-radius: 8px !important;
}
.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
}
.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3) !important;
}
.table th {
    font-weight: 600;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #6c757d;
    padding: 1rem 0.75rem;
    background-color: #f8f9fa;
}
.table td {
    padding: 1rem 0.75rem;
    vertical-align: middle;
    font-size: 0.95rem;
}
.duration-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.3rem 0.7rem;
    background-color: #f8f9fa;
    border-radius: 30px;
    font-size: 0.8rem;
    font-weight: 500;
    color: #495057;
}
.status-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.3rem 0.7rem;
    border-radius: 30px;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.3px;
}
.status-dot {
    width: 6px;
    height: 6px;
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
.btn-icon {
    width: 32px;
    height: 32px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px !important;
    background: #f8f9fa;
    border: none;
}
.btn-icon:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}
.card {
    border-radius: 16px;
    transition: transform 0.2s, box-shadow 0.2s;
}
.card:hover {
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}
</style>