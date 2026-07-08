<template>
    <section class="add-role-page">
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
                                    <span class="text-secondary">Settings</span>
                                </li>
                                <li class="breadcrumb-item">
                                    <router-link to="/settings/roles-and-permissions" class="text-secondary">
                                        Roles & Permissions
                                    </router-link>
                                </li>
                                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                                    <i class="bx bx-lock-alt me-1"></i>
                                    {{ role.id ? 'Edit Role' : 'Add New Role' }}
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <!-- Form Card -->
                <div class="form-card wait-me">
                    <div class="form-card-header">
                        <div class="header-info">
                            <div class="header-icon">
                                <i class="bx bx-shield-alt"></i>
                            </div>
                            <div>
                                <h5 class="mb-1 fw-bold">{{ role.id ? 'Edit Role' : 'Create New Role' }}</h5>
                                <p class="text-muted small mb-0">
                                    {{ role.id ? 'Modify role details and permissions' : 'Define a new role and assign permissions' }}
                                </p>
                            </div>
                        </div>
                        <router-link to="/settings/roles-and-permissions" class="btn btn-outline-secondary btn-sm">
                            <i class="bx bx-arrow-back me-1"></i> Back to List
                        </router-link>
                    </div>

                    <div class="form-card-body">
                        <form id="formAuthentication" @submit.prevent="add_role">
                            <!-- Role Details Section -->
                            <div class="section-wrapper mb-4">
                                <div class="section-title">
                                    <i class="bx bx-info-circle me-2"></i>
                                    <span>Role Details</span>
                                </div>
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label">
                                            Role Name <span class="text-danger">*</span>
                                        </label>
                                        <div class="input-group">
                                            <span class="input-group-text bg-transparent border-end-0">
                                                <i class="bx bx-tag"></i>
                                            </span>
                                            <input
                                                type="text"
                                                class="form-control border-start-0 ps-0"
                                                v-model="role.name"
                                                placeholder="Enter role name (e.g., Admin, Manager, Editor)"
                                                required
                                            />
                                        </div>
                                        <small class="text-muted">Choose a descriptive name for this role</small>
                                    </div>
                                </div>
                            </div>

                            <!-- Permissions Section -->
                            <div class="section-wrapper">
                                <div class="section-title">
                                    <i class="bx bx-lock-open me-2"></i>
                                    <span>Permissions Configuration</span>
                                    <span class="section-badge">Select permissions for this role</span>
                                </div>

                                <div class="permissions-container">
                                    <div v-for="(item, index) in permissions_list" :key="index" class="permission-group">
                                        <!-- Group Header -->
                                        <div class="permission-header">
                                            <div class="header-content">
                                                <div class="group-icon">
                                                    <i :class="getGroupIcon(item.name)"></i>
                                                </div>
                                                <div class="group-info">
                                                    <h6 class="group-name mb-0">{{ item.name }}</h6>
                                                    <span class="group-count" v-if="item.child_permissions.length">
                                                        {{ item.child_permissions.length }} permissions
                                                    </span>
                                                </div>
                                            </div>
                                            <div class="group-actions">
                                                <div class="form-check form-switch me-3">
                                                    <input 
                                                        type="checkbox" 
                                                        class="form-check-input" 
                                                        :id="'selectALL'+index"
                                                        @change="select_all(item.child_permissions, item.id, $event)"
                                                        :checked="isAllSelected(item.child_permissions)"
                                                    >
                                                    <label class="form-check-label" :for="'selectALL'+index">
                                                        Select All
                                                    </label>
                                                </div>
                                                <div class="form-check form-switch">
                                                    <input 
                                                        type="checkbox" 
                                                        class="form-check-input" 
                                                        :id="'select'+item.id"
                                                        @change="select_one(item, $event)"
                                                        :checked="is_selected(item)"
                                                    >
                                                    <label class="form-check-label" :for="'select'+item.id">
                                                        Group Select
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Permission Items -->
                                        <div class="permission-items" v-if="item.child_permissions.length">
                                            <div v-for="(itm, i) in item.child_permissions" :key="i" class="permission-item">
                                                <div class="form-check">
                                                    <input 
                                                        type="checkbox" 
                                                        class="form-check-input" 
                                                        :id="'exampleCheck1'+itm.id"
                                                        :checked="selected_ids.includes(itm.id)"
                                                        @change="select_one(itm, $event)"
                                                    >
                                                    <label class="form-check-label" :for="'exampleCheck1'+itm.id">
                                                        {{ itm.name }}
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div v-else class="permission-items empty-permission">
                                            <p class="text-muted small mb-0">No sub-permissions available</p>
                                        </div>
                                    </div>

                                    <!-- Empty State -->
                                    <div v-if="!permissions_list || !permissions_list.length" class="empty-permissions">
                                        <i class="bx bx-lock-open fs-1 text-muted mb-3"></i>
                                        <p class="text-muted mb-0">No permissions available</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Form Actions -->
                            <div class="form-actions">
                                <router-link to="/settings/roles-and-permissions" class="btn btn-outline-secondary">
                                    <i class="bx bx-x me-1"></i> Cancel
                                </router-link>
                                <button type="submit" class="btn btn-primary">
                                    <i class="bx bx-save me-1"></i>
                                    {{ role.id ? 'Update Role' : 'Create Role' }}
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
import MainLayout from "../../Partials/MainLayout.vue";

export default {
    name: "AddRole",
    components: {
        MainLayout,
    },
    data() {
        return {
            loading: false,
            selected: false,
            list: [],
            flag: {
                show_new_role_form: false,
            },
            role: {
                id: null,
                parent_id: null,
                name: "",
                level: "",
                role_type: "general",
                child_permissions: []
            },
            options: [],
            permissions_list: [],
            parent_id: [],
            test: [],
            selected_ids: []
        };
    },
    methods: {
        getGroupIcon(groupName) {
            const name = groupName.toLowerCase();
            if (name.includes('user') || name.includes('employee')) return 'bx bx-user';
            if (name.includes('role')) return 'bx bx-shield';
            if (name.includes('permission')) return 'bx bx-key';
            if (name.includes('setting')) return 'bx bx-cog';
            if (name.includes('report')) return 'bx bx-chart';
            if (name.includes('dashboard')) return 'bx bx-grid-alt';
            if (name.includes('lead')) return 'bx bx-user-plus';
            if (name.includes('newsletter')) return 'bx bx-envelope';
            return 'bx bx-folder';
        },
        
        get_auth_user_roles: async function() {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/role_list');
            let jq = ref.jq();

            try {
                let res = await jq.get(url);
                this.options = [];
                if (res.data.roles.data) {
                    res.data.roles.data.map((item) => {
                        let obj = {
                            id: item.id,
                            label: item.name
                        };
                        this.options.push(obj);
                    });
                }
                this.permissions_list = res.data.permissions || [];
            } catch (error) {
                console.error(error);
            }
        },
        
        get_role_by_id: async function() {
            let ref = this;
            let qstr = {
                id: this.$route.params.id
            };
            let url = ref.apiUrl('api/v1/client/ajax/role_by_id');
            let jq = ref.jq();

            try {
                this.loading = true;
                let res = await jq.get(url, qstr);
                this.loading = false;
                this.role.id = res.data.role.id;
                this.role.parent_id = res.data.role.parent_id;
                this.role.name = res.data.role.name;
                this.role.level = res.data.role.level;
                
                // Set selected permissions
                this.selected_ids = [];
                res.data.role.permissions.forEach((val) => {
                    this.selected_ids.push(val.id);
                });
            } catch (error) {
                console.error(error);
            } finally {
                ref.wait_me('.wait-me', 'hide');
            }
        },

        add_role: async function() {
            if (!this.role.name) {
                this.alert('Please enter a role name', 'warning');
                return;
            }

            let f = {
                role: this.role,
                permission_ids: this.selected_ids
            };

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_role_with_permission");
            let jq = ref.jq();

            try {
                let res = await jq.post(url, f);
                this.flag.show_new_role_form = false;
                this.role.id = null;
                this.role.parent_id = null;
                this.role.name = "";
                this.role.level = "";
                ref.alert(res.msg, 'success');
                this.get_auth_user_roles();
                ref.$router.push('/settings/roles-and-permissions');
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        
        select_all(child_permissions, id, event) {
            if (event.target.checked) {
                child_permissions.forEach(permission => {
                    if (!this.selected_ids.includes(permission.id)) {
                        this.selected_ids.push(permission.id);
                    }
                });
                if (!this.selected_ids.includes(id)) {
                    this.selected_ids.push(id);
                }
            } else {
                child_permissions.forEach(permission => {
                    if (this.selected_ids.includes(permission.id)) {
                        this.selected_ids = this.selected_ids.filter(selected_id => selected_id !== permission.id);
                    }
                });
                this.selected_ids = this.selected_ids.filter(selected_id => selected_id !== id);
            }
        },
        
        select_one(item, event) {
            if (this.selected_ids.includes(item.id)) {
                this.selected_ids = this.selected_ids.filter(selected_id => selected_id !== item.id);
            } else {
                this.selected_ids.push(item.id);
            }
        },
        
        is_selected(item) {
            let result = false;
            if (this.selected_ids.includes(item.id)) {
                result = true;
            } else if (item.child_permissions && item.child_permissions.some(child => this.selected_ids.includes(child.id))) {
                if (!this.selected_ids.includes(item.id)) {
                    this.selected_ids.push(item.id);
                }
                result = true;
            } else {
                result = false;
            }
            return result;
        },
        
        isAllSelected(items) {
            if (items && items.length) {
                return items.every(item => this.selected_ids.includes(item.id));
            }
            return false;
        },
    },
    created: function() {
        this.setup_urls();
    },
    mounted: async function() {
        await this.get_auth_user_roles();
        if (this.$route.params.id != undefined) {
            this.get_role_by_id();
        }
    }
};
</script>

<style scoped>
.add-role-page {
    background-color: #f8fafc;
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Form Card */
.form-card {
    background: white;
    border-radius: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
    border: 1px solid #edf2f7;
    overflow: hidden;
}

.form-card-header {
    padding: 1.5rem 2rem;
    border-bottom: 1px solid #edf2f7;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
}

.header-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.header-icon {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
}

.form-card-body {
    padding: 2rem;
}

/* Section Wrapper */
.section-wrapper {
    background: #f8fafc;
    border-radius: 16px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    border: 1px solid #edf2f7;
}

.section-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    padding-bottom: 0.75rem;
    border-bottom: 2px solid #e2e8f0;
    font-weight: 600;
    font-size: 1rem;
    color: #1e293b;
}

.section-title i {
    font-size: 1.2rem;
    color: #667eea;
}

.section-badge {
    margin-left: auto;
    font-size: 0.7rem;
    font-weight: 500;
    padding: 0.25rem 0.75rem;
    background: #e2e8f0;
    color: #475569;
    border-radius: 30px;
}

/* Form Elements */
.form-label {
    font-size: 0.85rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.5rem;
}

.input-group-text {
    border: 1px solid #e2e8f0;
    color: #94a3b8;
    background: white;
}

.form-control {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 0.6rem 0.75rem;
    font-size: 0.9rem;
}

.form-control:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Permissions Container */
.permissions-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.permission-group {
    background: white;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    overflow: hidden;
    transition: all 0.2s ease;
}

.permission-group:hover {
    border-color: #cbd5e0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.permission-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 1rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
}

.header-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.group-icon {
    width: 36px;
    height: 36px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.1rem;
}

.group-info {
    color: white;
}

.group-name {
    font-weight: 600;
    font-size: 0.95rem;
    color: white;
}

.group-count {
    font-size: 0.7rem;
    opacity: 0.8;
}

.group-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.group-actions .form-check {
    margin-bottom: 0;
}

.group-actions .form-check-label {
    color: white;
    font-size: 0.8rem;
    cursor: pointer;
    margin-left: 0.25rem;
}

.group-actions .form-switch .form-check-input {
    cursor: pointer;
    background-color: rgba(255, 255, 255, 0.5);
    border-color: transparent;
}

.group-actions .form-switch .form-check-input:checked {
    background-color: #10b981;
}

/* Permission Items */
.permission-items {
    padding: 1rem 1.25rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    background: white;
}

.permission-item {
    flex: 0 0 auto;
    min-width: 150px;
}

.permission-item .form-check {
    margin-bottom: 0;
}

.permission-item .form-check-input {
    cursor: pointer;
    border-color: #cbd5e0;
}

.permission-item .form-check-input:checked {
    background-color: #667eea;
    border-color: #667eea;
}

.permission-item .form-check-label {
    font-size: 0.85rem;
    color: #334155;
    cursor: pointer;
    margin-left: 0.5rem;
}

.permission-item .form-check-label:hover {
    color: #667eea;
}

.empty-permission {
    padding: 1rem 1.25rem;
    background: #f8fafc;
    text-align: center;
}

.empty-permissions {
    padding: 3rem;
    text-align: center;
    background: #f8fafc;
    border-radius: 12px;
}

/* Form Actions */
.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #edf2f7;
}

/* Buttons */
.btn {
    padding: 0.6rem 1.25rem;
    font-size: 0.9rem;
    font-weight: 500;
    border-radius: 10px;
    transition: all 0.2s ease;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
}

.btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
}

.btn-outline-secondary {
    border: 1px solid #e2e8f0;
    color: #64748b;
    background: white;
}

.btn-outline-secondary:hover {
    background: #f8fafc;
    border-color: #cbd5e0;
    color: #1e293b;
}

.btn-sm {
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
}

/* Form Check Customization */
:deep(.form-check-input) {
    width: 1.1rem;
    height: 1.1rem;
    cursor: pointer;
}

:deep(.form-check-input:focus) {
    box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.25);
}

:deep(.form-switch .form-check-input) {
    width: 2rem;
    height: 1rem;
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
    
    .permission-header {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .group-actions {
        width: 100%;
        justify-content: flex-start;
    }
    
    .permission-item {
        flex: 0 0 100%;
    }
    
    .form-actions {
        flex-direction: column-reverse;
    }
    
    .form-actions .btn {
        width: 100%;
    }
}

/* Animation */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.form-card {
    animation: fadeIn 0.3s ease-out;
}

/* Loading State */
.loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

/* Scrollbar */
.permissions-container::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}

.permissions-container::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 10px;
}

.permissions-container::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 10px;
}

.permissions-container::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}
</style>