<template>
  <section class="roles-page">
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
                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                  <i class="bx bx-lock me-1"></i>Roles & Permissions
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Filter Card -->
        <div class="filter-card mb-4">
          <div class="filter-card-body">
            <div class="row g-3">
              <div class="col-lg-3 col-md-6">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-tag"></i>
                  </span>
                  <input 
                    type="text" 
                    v-model="search.name" 
                    class="form-control border-start-0 ps-0" 
                    placeholder="Role name"
                  >
                </div>
              </div>
              
              <!-- <div class="col-lg-3 col-md-6">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-code"></i>
                  </span>
                  <input 
                    type="text" 
                    v-model="search.code" 
                    class="form-control border-start-0 ps-0" 
                    placeholder="Role code"
                  >
                </div>
              </div> -->
              
              <div class="col-lg-3 col-md-6">
                <treeselect 
                  v-model="search.role_type" 
                  :options="roleTypeList" 
                  placeholder="Role type"
                  autocomplete="off"
                  class="treeselect-custom"
                />
              </div>
              
              <div class="col-lg-3 col-md-6">
                <div class="d-flex gap-2">
                  <treeselect 
                    v-model="search.active" 
                    :options="activeStatusList" 
                    placeholder="Active status"
                    autocomplete="off"
                    class="treeselect-custom flex-grow-1"
                  />
                </div>
              </div>

              <div class="col-lg-3 col-md-6">
                <button class="btn btn-primary" @click="searchData()">
                  <i class="bx bx-search me-1"></i> Search Roles
                </button>
                <button class="btn btn-outline-secondary ml-3" @click="clearSearchData()" title="Clear filters">
                    <i class="bx bx-reset"></i>
                  </button>
              </div>
            </div>
            
            <!-- <div class="row mt-3">
              <div class="col-12">
                <button class="btn btn-primary" @click="searchData()">
                  <i class="bx bx-search me-1"></i> Search Roles
                </button>
              </div>
            </div> -->
          </div>
        </div>

        <!-- Roles List Card -->
        <div class="roles-card">
          <div class="roles-header">
            <div class="header-left">
              <h5 class="mb-0 fw-bold">
                <i class="bx bx-group text-primary me-2"></i>
                Roles & Permissions
              </h5>
              <span class="total-badge" v-if="rolePageData">
                <i class="bx bx-lock me-1"></i>
                Total {{ rolePageData.total || 0 }} roles
              </span>
            </div>
            
            <div class="header-actions">
              <router-link to="/settings/add-role" class="btn btn-primary btn-sm">
                <i class="bx bx-plus me-1"></i>
                Add New Role
              </router-link>
            </div>
          </div>

          <div class="table-responsive wait_me_list">
            <table class="table roles-table">
              <thead>
                <tr>
                  <th width="60">#</th>
                  <th>Role Name</th>
                  <th>Role Type</th>
                  <th>Code</th>
                  <th width="100" class="text-center">Status</th>
                  <th width="100" class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="list === null">
                  <td colspan="6" class="text-center py-5">
                    <div class="empty-state">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-2">Loading roles...</p>
                    </div>
                  </td>
                </tr>
                <tr v-else-if="list && !list.length">
                  <td colspan="6" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bx bx-lock-open fs-1 text-muted mb-3"></i>
                      <h6 class="text-muted mb-2">No roles found</h6>
                      <p class="text-muted small">Try adjusting your search filters or create a new role</p>
                    </div>
                  </td>
                </tr>
                <tr v-else v-for="(item, index) in list" :key="index" class="role-row">
                  <td>
                    <span class="row-number">{{ ((pagination.currentPage - 1) * pagination.perPage) + (index + 1) }}</span>
                  </td>
                  <td>
                    <div class="role-info">
                      <div class="role-icon" :class="getRoleIconClass(item)">
                        <i :class="getRoleIcon(item)"></i>
                      </div>
                      <div class="role-details">
                        <span class="role-name">{{ item.name }}</span>
                        <span v-if="item.code === 'super_admin'" class="super-admin-badge">Super Admin</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="role-type-badge" :class="getRoleTypeClass(item.role_type_name)">
                      {{ item.role_type_name || '—' }}
                    </span>
                  </td>
                  <td>
                    <span class="role-code">{{ item.code || '—' }}</span>
                  </td>
                  <td class="text-center">
                    <div v-if="item.code !== 'super_admin'" class="status-switch">
                      <b-form-checkbox 
                        v-model="item.active_status" 
                        @change="activeStatusChange(item)"
                        :id="'switch-'+item.id" 
                        switch
                        class="custom-switch"
                      />
                      <span class="status-label" :class="item.active_status ? 'active' : 'inactive'">
                        {{ item.active_status ? 'Active' : 'Inactive' }}
                      </span>
                    </div>
                    <span v-else class="status-badge always-active">
                      <i class="bx bx-check-circle me-1"></i>System
                    </span>
                  </td>
                  <td class="text-center">
                    <button 
                      class="action-btn btn-edit" 
                      @click="get_hash_id(item.id)" 
                      title="Edit Role"
                    >
                      <i class="bx bx-edit"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          <div class="pagination-wrapper" v-if="list && list.length > 0">
            <div class="pagination-info" v-html="pagination_str(rolePageData)"></div>
            <div class="pagination-controls">
              <b-pagination 
                v-model="pagination.currentPage" 
                :total-rows="pagination.totalRows" 
                :per-page="pagination.perPage" 
                @input="searchData"
                size="sm" 
                class="custom-pagination"
              ></b-pagination>
            </div>
          </div>
        </div>
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import Swal from 'sweetalert2';

export default {
  name: 'Roles',
  components: {
    MainLayout,
    BPagination,
    BDropdown,
    BDropdownItem,
    Treeselect
  },
  data() {
    return {
      totalRowCount: 0,
      list: null,
      options: [],
      search: {
        name: '',
        parent_id: null,
        role_type: null,
        code: null,
        level: null,
        active: null,
      },
      rolePageData: null,
      pagination: {
        currentPage: 1,
        perPage: 10,
        totalRows: 0
      }
    }
  },
  methods: {
    getRoleIcon(role) {
      const name = (role.name || '').toLowerCase();
      if (name.includes('admin')) return 'bx bx-shield-alt';
      if (name.includes('manager')) return 'bx bx-user-check';
      if (name.includes('supervisor')) return 'bx bx-user-voice';
      if (name.includes('user')) return 'bx bx-user';
      return 'bx bx-lock';
    },
    
    getRoleIconClass(role) {
      const name = (role.name || '').toLowerCase();
      if (name.includes('admin')) return 'icon-admin';
      if (name.includes('manager')) return 'icon-manager';
      if (name.includes('supervisor')) return 'icon-supervisor';
      return 'icon-default';
    },
    
    getRoleTypeClass(roleType) {
      if (!roleType) return '';
      const type = roleType.toLowerCase();
      if (type.includes('admin')) return 'type-admin';
      if (type.includes('user')) return 'type-user';
      if (type.includes('guest')) return 'type-guest';
      return 'type-default';
    },
    
    searchData() {
      this.getListData();
    },
    
    clearSearchData() {
      this.search = {
        name: '',
        parent_id: null,
        role_type: null,
        code: null,
        level: null,
        active: null,
      };
      this.pagination.currentPage = 1;
      this.getListData();
    },
    
    paginationData(data) {
      if (data) {
        this.pagination.currentPage = data.current_page || 1;
        this.pagination.perPage = data.per_page || 10;
        this.pagination.totalRows = data.total || 0;
      }
    },
    
    getListData: async function() {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/role_list');
      let jq = ref.jq();
      try {
        ref.wait_me('.wait_me_list');
        let res = await jq.get(url, this.search);
        this.totalRowCount = res.data.totalRowCount;
        this.rolePageData = res.data.roles;
        
        if (res.data.roles.data && res.data.roles.data.length) {
          this.options = [];
          this.list = res.data.roles.data.map((item) => {
            let obj = {
              id: item.id,
              label: item.name
            };
            this.options.push(obj);
            
            const roleTypeObj = this.roleTypeList.find(data => data.id === item.role_type);
            item.role_type_name = roleTypeObj ? roleTypeObj.label : '';
            item.active_status = item.active ? true : false;
            return Object.assign(item);
          });
        } else {
          this.list = [];
        }
        this.paginationData(res.data.roles);
        
      } catch (error) {
        this.alert(this.err_msg(error), 'error');
      } finally {
        ref.wait_me('.wait_me_list', 'hide');
      }
    },
    
    get_hash_id(id) {
      this.$router.push({
        name: 'SettingsAddRole',
        params: { id: this.hash_id(id) }
      });
    },
    
    activeStatusChange: async function(item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/role_active_status_change');
      let jq = ref.jq();
      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        });
        this.getCommonDropdownList();
        this.getListData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
  },
  created: function() {
    this.setup_urls();
    this.getListData();
  }
}
</script>

<style scoped>
.roles-page {
  background-color: #f8fafc;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Filter Card */
.filter-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
}

.filter-card-body {
  padding: 1.25rem;
}

.input-group-text {
  border: 1px solid #e2e8f0;
  color: #94a3b8;
  background: white;
}

.form-control {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Treeselect Customization */
:deep(.treeselect-custom .vue-treeselect__control) {
  border-radius: 8px;
  border-color: #e2e8f0;
  min-height: 38px;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
  border-color: #cbd5e0;
}

:deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

:deep(.vue-treeselect__option--highlight) {
  background: #667eea !important;
}

:deep(.vue-treeselect--single .vue-treeselect__option--selected) {
  background: #667eea !important;
}

/* Buttons */
.btn {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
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

/* Roles Card */
.roles-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
  overflow: hidden;
}

.roles-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #edf2f7;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.total-badge {
  background: #f1f5f9;
  padding: 0.35rem 1rem;
  border-radius: 30px;
  font-size: 0.85rem;
  color: #475569;
  font-weight: 500;
}

.header-actions {
  display: flex;
  gap: 0.5rem;
}

/* Roles Table */
.roles-table {
  margin-bottom: 0;
}

.roles-table thead th {
  background: #f8fafc;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #64748b;
  border-bottom: 2px solid #e2e8f0;
  padding: 1rem;
  white-space: nowrap;
}

.roles-table tbody td {
  padding: 1rem;
  vertical-align: middle;
  border-bottom: 1px solid #edf2f7;
}

.role-row {
  transition: background-color 0.2s;
}

.role-row:hover {
  background-color: #f8fafc;
}

.row-number {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #f1f5f9;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #475569;
}

/* Role Info */
.role-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.role-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: white;
}

.icon-admin {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.icon-manager {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.icon-supervisor {
  background: linear-gradient(135deg, #10b981, #059669);
}

.icon-default {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.role-details {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.role-name {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.95rem;
}

.super-admin-badge {
  background: #fef2f2;
  color: #991b1b;
  padding: 0.15rem 0.5rem;
  border-radius: 30px;
  font-size: 0.65rem;
  font-weight: 500;
  display: inline-block;
  width: fit-content;
}

/* Role Type Badge */
.role-type-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 500;
}

.type-admin {
  background: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.type-user {
  background: #e6f7e6;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.type-guest {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.type-default {
  background: #e6f0ff;
  color: #1e40af;
  border: 1px solid #bfdbfe;
}

/* Role Code */
.role-code {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.85rem;
  color: #64748b;
  background: #f1f5f9;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  display: inline-block;
}

/* Status Switch */
.status-switch {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.custom-switch :deep(.custom-control-label) {
  cursor: pointer;
}

.custom-switch :deep(.custom-control-input:checked ~ .custom-control-label::before) {
  background-color: #10b981;
  border-color: #10b981;
}

.status-label {
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.2rem 0.5rem;
  border-radius: 30px;
}

.status-label.active {
  background: #e6f7e6;
  color: #166534;
}

.status-label.inactive {
  background: #f1f5f9;
  color: #64748b;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 500;
  background: #f1f5f9;
  color: #64748b;
}

.always-active {
  background: #e6f7e6;
  color: #166534;
}

/* Action Buttons */
.action-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.action-btn:hover {
  transform: translateY(-2px);
  background: #fff3e0;
  color: #f59e0b;
}

/* Pagination */
.pagination-wrapper {
  padding: 1rem 1.5rem;
  border-top: 1px solid #edf2f7;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.pagination-info {
  font-size: 0.85rem;
  color: #64748b;
}

.custom-pagination :deep(.pagination) {
  margin-bottom: 0;
  gap: 0.25rem;
}

.custom-pagination :deep(.page-link) {
  border: 1px solid #e2e8f0;
  color: #64748b;
  border-radius: 6px;
  padding: 0.25rem 0.75rem;
  font-size: 0.8rem;
}

.custom-pagination :deep(.page-item.active .page-link) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.custom-pagination :deep(.page-item.disabled .page-link) {
  background: #f1f5f9;
  color: #cbd5e1;
}

/* Empty State */
.empty-state {
  padding: 2rem;
  text-align: center;
}

.empty-state i {
  font-size: 3rem;
  color: #cbd5e1;
}

/* Gap Utility */
.gap-2 {
  gap: 0.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }
  
  .roles-table {
    min-width: 800px;
  }
  
  .pagination-wrapper {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .pagination-info {
    margin-bottom: 0.5rem;
  }
  
  .filter-card-body .row .col-lg-3 {
    margin-bottom: 0.5rem;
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

.filter-card,
.roles-card {
  animation: fadeIn 0.3s ease-out;
}

/* Tooltip Styles */
[title] {
  cursor: help;
}
</style>