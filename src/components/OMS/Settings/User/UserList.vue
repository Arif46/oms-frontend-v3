<template>
  <section class="user-list-page">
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
                  <i class="bx bx-user me-1"></i>User Management
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Filter Card -->
        <div class="filter-card mb-4">
          <div class="filter-card-body">
            <div class="row g-3">
              <div class="col-lg-2 col-md-4 col-sm-6">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-user"></i>
                  </span>
                  <input 
                    type="text" 
                    v-model="searchItems.first_name" 
                    class="form-control border-start-0 ps-0" 
                    placeholder="First name"
                  >
                </div>
              </div>
              
              <div class="col-lg-2 col-md-4 col-sm-6">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-user"></i>
                  </span>
                  <input 
                    type="text" 
                    v-model="searchItems.last_name" 
                    class="form-control border-start-0 ps-0" 
                    placeholder="Last name"
                  >
                </div>
              </div>
              
              <div class="col-lg-2 col-md-4 col-sm-6">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-envelope"></i>
                  </span>
                  <input 
                    type="text" 
                    v-model="searchItems.email" 
                    class="form-control border-start-0 ps-0" 
                    placeholder="Email"
                  >
                </div>
              </div>
              
              <div class="col-lg-2 col-md-4 col-sm-6">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0">
                    <i class="bx bx-barcode"></i>
                  </span>
                  <input 
                    type="text" 
                    v-model="searchItems.employee_code" 
                    class="form-control border-start-0 ps-0" 
                    placeholder="Employee code"
                  >
                </div>
              </div>
              
              <div class="col-lg-2 col-md-4 col-sm-6">
                <treeselect 
                  v-model="searchItems.employee_id" 
                  :options="sort_alphabetical_taggedEmployeesList" 
                  placeholder="Select Employee"
                  autocomplete="off"
                  class="treeselect-custom"
                />
              </div>
              
              <div class="col-lg-2 col-md-4 col-sm-6">
                <div class="d-flex gap-2">
                  <button class="btn btn-primary flex-grow-1" @click="searchData()">
                    <i class="bx bx-search me-1"></i> Search
                  </button>
                  <button class="btn btn-outline-secondary" @click="clearSearchData()">
                    <i class="bx bx-reset"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- User List Card -->
        <div class="user-list-card">
          <div class="user-list-header">
            <div class="header-left">
              <h5 class="mb-0 fw-bold">
                <i class="bx bx-group text-primary me-2"></i>
                User List
              </h5>
              <span class="total-badge" v-if="listPagination">
                <i class="bx bx-user me-1"></i>
                Total {{ listPagination.total || 0 }} users
              </span>
            </div>
            
            <div class="header-actions">
              <button class="btn btn-primary btn-sm" @click="openAddUserModal()" v-b-toggle.sidebar-backdrop>
                <i class="bx bx-plus me-1"></i>
                Add New User
              </button>
            </div>
          </div>

          <div class="table-responsive wait_me_list">
            <table class="table user-table">
              <thead>
                <tr>
                  <th width="60">#</th>
                  <th>Employee</th>
                  <th>Username</th>
                  <th>Contact</th>
                  <th width="120">Role</th>
                  <th width="120" class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="listData === null">
                  <td colspan="6" class="text-center py-5">
                    <div class="empty-state">
                      <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                      </div>
                      <p class="text-muted mt-2">Loading users...</p>
                    </div>
                  </td>
                </tr>
                <tr v-else-if="listData && !listData.length">
                  <td colspan="6" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bx bx-user-x fs-1 text-muted mb-3"></i>
                      <h6 class="text-muted mb-2">No users found</h6>
                      <p class="text-muted small">Try adjusting your search filters</p>
                    </div>
                  </td>
                </tr>
                <tr v-else v-for="(item, index) in listData" :key="index" class="user-row">
                  <td>
                    <span class="row-number">{{ ((pagination.currentPage - 1) * pagination.perPage) + (index + 1) }}</span>
                  </td>
                  
                  <td>
                    <div v-if="item.employee" class="employee-info">
                      <div class="employee-avatar">
                        <div class="avatar">
                          <img v-if="item.avatar && item.avatar.exists" :src="item.avatar.url" alt="Avatar" class="rounded-circle"/>
                          <span v-else class="avatar-initial rounded-circle" :style="{ background: getAvatarColor(item.employee.first_name) }">
                            {{ getInitials(item.employee.first_name, item.employee.last_name) }}
                          </span>
                        </div>
                      </div>
                      <div class="employee-details">
                        <router-link 
                          :to="`/hr/employees/details/${hash_id(item.employee.id)}`" 
                          target="_blank" 
                          class="employee-name"
                        >
                          <span v-html="`${item.employee.first_name} ${item.employee.last_name}`"></span>
                        </router-link>
                        <div class="employee-meta">
                          <!-- <span v-if="item.role" class="role-name" v-html="item.role.name"></span> -->
                          <span 
                              v-if="item.role" 
                              class="badge role-badge"
                              v-html="item.role.name">
                            </span>
                                                    <router-link 
                            v-if="item.employee" 
                            :to="`/hr/employees/details/${hash_id(item.employee.id)}`" 
                            target="_blank" 
                            class="code-badge"
                            v-html="item.employee.employee_code"
                          ></router-link>
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td>
                    <span class="username" v-html="cn(item, 'username', '—')"></span>
                  </td>
                  
                  <td>
                    <div class="contact-info">
                      <span v-if="item.email" class="contact-item">
                        <i class='bx bx-envelope'></i>
                        <span v-html="item.email"></span>
                      </span>
                      <span v-if="cn(item, 'employee.primary_phone')" class="contact-item">
                        <i class='bx bx-phone'></i>
                        <span>{{ item.employee.primary_phone }}</span>
                      </span>
                    </div>
                  </td>
                  
                  <td>
                    <span 
                      v-if="item.user_type_name" 
                      class="role-badge"
                      :class="getRoleBadgeClass(item.user_type_name)"
                      v-html="item.user_type_name"
                    ></span>
                    <span v-else class="role-badge role-default">No Role</span>
                  </td>
                  
                  <td class="text-center">
                    <div class="action-buttons">
                      <button class="action-btn btn-edit" @click="editData(item)" v-b-toggle.sidebar-backdrop title="Edit User">
                        <i class="bx bx-edit"></i>
                      </button>
                      <button class="action-btn btn-delete" @click="deleteData(item)" title="Delete User">
                        <i class="bx bx-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          <div class="pagination-wrapper" v-if="listData && listData.length > 0">
            <div class="pagination-info" v-html="pagination_str(listPagination)"></div>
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

      <!-- Add/Edit User Modal -->
      <add-user-modal ref="addUserModal" :employeeList="employeeList" v-on:getListData="getListData" />

    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination } from "bootstrap-vue";
import AddUserModal from './AddUserModal.vue';
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import Swal from 'sweetalert2';

export default {
  name: 'UserList',
  metaInfo: {
    titleTemplate: '%s | User List'
  },
  components: {
    MainLayout,
    BPagination,
    AddUserModal,
    Treeselect
  },
  data() {
    return {
      listPagination: null,
      listData: null,
      showFilter: true,
      showModal: false,
      taggedEmployeesList: [],
      employeeList: [],
      editItem: '',
      searchItems: {
        first_name: '',
        last_name: '',
        email: '',
        employee_code: null,
        employee_id: null,
      },
      pagination: {
        currentPage: 1,
        perPage: 10,
        totalRows: 0
      }
    }
  },
  computed: {
    sort_alphabetical_taggedEmployeesList() {
      return this.taggedEmployeesList.sort((a, b) => {
        return a.label.localeCompare(b.label);
      });
    }
  },
  methods: {
    getInitials(firstName, lastName) {
      if (!firstName && !lastName) return 'U';
      const first = firstName ? firstName.charAt(0).toUpperCase() : '';
      const last = lastName ? lastName.charAt(0).toUpperCase() : '';
      return first + last || 'U';
    },
    
    getAvatarColor(name) {
      if (!name) return '#667eea';
      const colors = [
        '#667eea', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6',
        '#ec4899', '#14b8a6', '#f97316', '#6b7280', '#3b82f6'
      ];
      const index = name.length % colors.length;
      return colors[index];
    },
    
    getRoleBadgeClass(roleName) {
      if (!roleName) return 'role-default';
      const name = roleName.toLowerCase();
      if (name.includes('admin')) return 'role-admin';
      if (name.includes('manager')) return 'role-manager';
      if (name.includes('supervisor')) return 'role-supervisor';
      if (name.includes('user')) return 'role-user';
      if (name.includes('guest')) return 'role-guest';
      return 'role-default';
    },
    
    clearSearchData() {
      this.searchItems = {
        first_name: '',
        last_name: '',
        email: '',
        employee_code: null,
        employee_id: null,
      };
      this.pagination.currentPage = 1;
      this.searchData();
    },
    
    searchData() {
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
      let jq = ref.jq();
      try {
        ref.wait_me('.wait_me_list');
        const params = Object.assign({}, this.searchItems, { 
          page: this.pagination.currentPage, 
          per_page: this.pagination.perPage 
        });
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_user_list_data'), params);
        ref.listPagination = res.data.users;
        
        if (res.data.users.data && res.data.users.data.length) {
          this.listData = res.data.users.data.map(item => {
            const userTypeObj = this.userTypeList.find(data => data.id === item.user_type);
            const userTypeData = {
              user_type_name: userTypeObj ? userTypeObj.label : '',
              user_type_color: userTypeObj ? userTypeObj.color : ''
            };
            return Object.assign(item, userTypeData);
          });
        } else {
          this.listData = [];
        }
        this.paginationData(res.data.users);
      } catch (error) {
        this.alert(ref.res_msg(error), 'error');
      } finally {
        ref.wait_me('.wait_me_list', 'hide');
      }
    },
    
    getEmployeeList: async function() {
      let ref = this;
      let jq = ref.jq();
      try {
        const params = Object.assign({}, { 
          page: this.pagination.currentPage, 
          per_page: this.pagination.perPage 
        });
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/not_tagged_employee_list'), params);
        
        if (res.data.employees.length) {
          this.employeeList = res.data.employees.map(item => {
            item.label = `${item.first_name} ${item.last_name}`;
            return Object.assign(item);
          });
        }
        
        if (res.data.taggedEmployees.length) {
          this.taggedEmployeesList = res.data.taggedEmployees.map(item => {
            item.label = `${item.first_name} ${item.last_name}`;
            return Object.assign(item);
          });
        }
      } catch (error) {
        this.alert(ref.res_msg(error), 'error');
      }
    },
    
    editData: function(item) {
      if (this.$refs.addUserModal) {
        this.$refs.addUserModal.setData(item);
      }
    },
    
    openAddUserModal: function() {
      if (this.$refs.addUserModal) {
        this.$refs.addUserModal.setData();
      }
    },
    
    deleteData: async function(item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success me-2',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      });

      swalWithBootstrapButtons.fire({
        title: 'Delete User?',
        html: `Are you sure you want to delete <b>${item.username || 'this user'}</b>?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
        reverseButtons: true,
      }).then((result) => {
        if (result.isConfirmed) {
          this.deleteDataConfirmed(item);
        }
      });
    },
    
    deleteDataConfirmed: async function(item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/delete_user_data');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        });
        this.getListData();
        this.getEmployeeList();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
  },
  created: function() {
    this.setup_urls();
    this.getListData();
    this.getEmployeeList();
  }
}
</script>

<style scoped>
.user-list-page {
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

/* User List Card */
.user-list-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
  border: 1px solid #edf2f7;
  overflow: hidden;
}

.user-list-header {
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

.role-badge {
  background: #e3f2fd;
  color: #506b5e;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  display: inline-block;
  margin-right: 6px;
}

.header-actions {
  display: flex;
  gap: 0.5rem;
}

/* User Table */
.user-table {
  margin-bottom: 0;
}

.user-table thead th {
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

.user-table tbody td {
  padding: 1rem;
  vertical-align: middle;
  border-bottom: 1px solid #edf2f7;
}

.user-row {
  transition: background-color 0.2s;
}

.user-row:hover {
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

/* Employee Info */
.employee-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-initial {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1rem;
  color: white;
}

.employee-details {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.employee-name {
  font-weight: 600;
  color: #1e293b;
  text-decoration: none;
  font-size: 0.95rem;
}

.employee-name:hover {
  color: #667eea;
  text-decoration: underline;
}

.employee-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.role-name {
  font-size: 0.7rem;
  color: #64748b;
}

.code-badge {
  background: #f1f5f9;
  padding: 0.15rem 0.5rem;
  border-radius: 30px;
  font-size: 0.7rem;
  color: #475569;
  text-decoration: none;
  font-weight: 500;
}

.code-badge:hover {
  background: #e2e8f0;
  color: #1e293b;
}

/* Username */
.username {
  font-weight: 500;
  color: #1e293b;
  font-size: 0.9rem;
}

/* Contact Info */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
  color: #475569;
}

.contact-item i {
  font-size: 0.9rem;
  color: #94a3b8;
}

/* Role Badges */
.role-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
}

.role-admin {
  background: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.role-manager {
  background: #fff3e0;
  color: #92400e;
  border: 1px solid #fed7aa;
}

.role-supervisor {
  background: #e6f0ff;
  color: #1e40af;
  border: 1px solid #bfdbfe;
}

.role-user {
  background: #e6f7e6;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.role-guest {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.role-default {
  background: #f1f5f9;
  color: #64748b;
  border: 1px solid #e2e8f0;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
}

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
}

.btn-edit:hover {
  background: #fff3e0;
  color: #f59e0b;
}

.btn-delete:hover {
  background: #fef2f2;
  color: #ef4444;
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
  
  .user-table {
    min-width: 900px;
  }
  
  .pagination-wrapper {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .pagination-info {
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
.user-list-card {
  animation: fadeIn 0.3s ease-out;
}
</style>