<template>
  <section class="asset-page">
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
                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                  Asset Applications
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <!-- Statistics Cards -->
        <div class="row g-3 mb-4">
          <div class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                    <i class="bx bx-package fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Total Assets</span>
                    <h4 class="mb-0 fw-bold">{{ pagination.totalRows || 0 }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-warning text-white rounded-3 me-3">
                    <i class="bx bx-time fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Expired Warranty</span>
                    <h4 class="mb-0 fw-bold text-warning">{{ total_expired }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-body p-3">
                <div class="d-flex align-items-center">
                  <div class="avatar avatar-md bg-gradient-info text-white rounded-3 me-3">
                    <i class="bx bx-box fs-4"></i>
                  </div>
                  <div>
                    <span class="text-muted small">Unassigned</span>
                    <h4 class="mb-0 fw-bold text-info">{{ total_unassigned }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mb-4">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center">
                  <i class="bx bx-filter-alt text-primary me-2"></i>
                  <span class="fw-semibold">Filter Assets</span>
                </div>
              </div>
              <div class="card-body p-4">
                <div class="row g-3">
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-search me-1"></i>Asset Name
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="Enter asset name..."
                      v-model="search.asset_name"
                    >
                  </div>
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-tag me-1"></i>Type Name
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      placeholder="Enter type name..."
                      v-model="search.type"
                    >
                  </div>
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-user me-1"></i>Assigned To
                    </label>
                    <div class="treeselect-wrapper">
                      <treeselect 
                        v-model="search.employee_id" 
                        :options="sort_alphabetical_employeeList" 
                        placeholder="Select employee..."
                        :clearable="true"
                      />
                    </div>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label text-muted small fw-semibold mb-1">
                      <i class="bx bx-calendar me-1"></i>Purchase Date
                    </label>
                    <flat-pickr 
                      class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                      v-model="search.purchase_date"
                      :config="{ maxDate: 'today', dateFormat: 'Y-m-d' }" 
                      placeholder="Select date"
                    />
                  </div>
                  <div class="col-12 d-flex justify-content-end gap-2 mt-3">
                    <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm" @click="searchData()">
                      <i class="bx bx-search me-2"></i>Search
                    </button>
                    <button class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" @click="clearSearchData()">
                      <i class="bx bx-reset me-2"></i>Clear
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Asset List Card -->
        <div class="row">
          <div class="col-12">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div class="card-header bg-white py-3 border-0">
                <div class="d-flex align-items-center justify-content-between">
                  <div class="d-flex align-items-center">
                    <i class="bx bx-list-ul text-primary me-2 fs-5"></i>
                    <h5 class="mb-0 fw-semibold">Asset List</h5>
                    <!-- <span class="badge bg-primary bg-opacity-10 text-primary ms-2 rounded-pill px-3 py-1">
                      {{ pagination.totalRows || 0 }}
                    </span> -->
                  </div>
                  <button
                    class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm"
                    @click="go_to('/asset/asset-list/add-edit')"
                  >
                    <i class="bx bx-plus me-2"></i> Add New
                  </button>
                </div>
              </div>

              <div class="card-body p-0">
                <div class="table-responsive wait-me">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="bg-light">
                      <tr>
                        <th class="ps-4" width="50">SL#</th>
                        <th class="text-center">Type</th>
                        <th class="text-center">Asset Name</th>
                        <th class="text-center">Assigned For</th>
                        <th class="text-center">Purchase Date</th>
                        <!-- <th class="text-center">Warranty Expiry</th> -->
                        <th class="text-center">Amount</th>
                        <th class="text-center">Status</th>
                        <th class="text-center" width="120">Actions</th>
                      </tr>
                    </thead>
                    <tbody class="border-top-0">
                      <tr v-if="!listData || listData.length === 0">
                        <td colspan="9" class="text-center py-5">
                          <div v-if="listData === null" class="text-center">
                            <div class="spinner-border text-primary" role="status">
                              <span class="visually-hidden">Loading...</span>
                            </div>
                            <p class="text-muted mt-2">Loading assets...</p>
                          </div>
                          <div v-else class="empty-state">
                            <i class="bx bx-package fs-1 text-muted mb-3"></i>
                            <h5 class="text-muted mb-2">No Assets Found</h5>
                            <p class="text-muted small mb-3">Create your first asset using the button above.</p>
                          </div>
                        </td>
                      </tr>
                      <tr 
                        v-for="(item, index) in listData" 
                        :key="index"
                        :class="{'expired-row': isExpired(item.asset_purchase.warranty_expiry)}"
                      >
                        <td class="ps-4 fw-medium text-muted">
                          {{ index + pagination.slOffset }}
                        </td>
                        <td class="text-center">
                          <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                            {{ item.asset_type ? item.asset_type.name : '—' }}
                          </span>
                        </td>
                        <td class="text-center fw-semibold">
                          <span :title="item.asset_name">
                            {{ shortText(item.asset_name, 10) }}
                          </span>
                        </td>
                        <td class="text-center">
                          <div class="d-flex align-items-center justify-content-center gap-2">
                            <span>
                              {{ item.employee ? `${item.employee.first_name} ${item.employee.last_name}` : '—' }}
                            </span>
                            <span
                              v-tooltip="item.employee ? 'Edit User' : 'Assign User'"
                              @click="addAssetUser(item, index)"
                            >
                              <i :class="item.employee ? 'bx bx-edit' : 'bx bx-plus'"></i>
                            </span>
                          </div>
                        </td>
                        <td class="text-center">
                          <div class="d-flex align-items-center justify-content-center">
                            <i class="bx bx-calendar text-muted me-1"></i>
                            <span>{{ item.asset_purchase.purchase_date || '—' }}</span>
                          </div>
                        </td>
                        <!-- <td class="text-center">
                          <span :class="{'text-danger fw-bold': isExpired(item.asset_purchase.warranty_expiry)}">
                            {{ item.asset_purchase.warranty_expiry || '—' }}
                          </span>
                        </td> -->
                        <td class="text-center">
                          <span class="cost-badge">
                            {{ formatCurrency(item.asset_purchase.cost_amount) }} {{ item.asset_purchase.currency || 'BDT' }}
                          </span>
                        </td>
                        <td class="text-center">
                          <span :class="['status-badge', item.status === 'in_stock' ? 'status-instock' : 'status-assigned']">
                            <span :class="['status-dot', item.status === 'in_stock' ? 'dot-instock' : 'dot-assigned']"></span>
                            {{ item.status === 'in_stock' ? 'In Stock' : 'Assigned' }}
                          </span>
                        </td>
                        <td class="text-center">
                          <div class="btn-group" role="group">
                            <button 
                              class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                              @click="go_to_details(item)"
                              title="View Details"
                            >
                              <i class="bx bx-show text-info"></i>
                            </button>
                            <button 
                              class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                              @click="go_to_edit(item)"
                              title="Edit Asset"
                            >
                              <i class="bx bx-pencil text-primary"></i>
                            </button>
                            <button 
                              class="btn btn-sm btn-icon btn-light rounded-circle"
                              @click="delete_asset_app(item)"
                              title="Delete Asset"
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
                  <div class="col-md-6 col-12">
                    <p class="small text-muted mb-0">
                      Showing <span class="fw-semibold">{{ pagination.slOffset }}</span> to 
                      <span class="fw-semibold">{{ pagination.slOffset + listData.length - 1 }}</span> of 
                      <span class="fw-semibold">{{ pagination.totalRows }}</span> assets
                    </p>
                  </div>
                  <div class="col-md-6 col-12">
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
        </div>
      </div>

      <!-- Asset User Modal -->
      <b-modal
        ref="sample_modal"
        size="md"
        centered
        scrollable
        hide-footer
        @hidden="assetUserListModal = false"
        class="asset-modal"
      >
        <template #modal-title>
          <div class="d-flex align-items-center">
            <div class="avatar avatar-sm bg-gradient-primary text-white rounded-3 me-2">
              <i class="bx bx-user"></i>
            </div>
            <h5 class="mb-0 fw-semibold">Assign Asset User</h5>
          </div>
        </template>
        <asset-wise-user
          v-if="assetUserListModal"
          :asset_info_id="asset_info_id"
          @close="handleModalClose"
          @saved="onAssetUserSaved"
        />
      </b-modal>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../Partials/MainLayout.vue";
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from "sweetalert2";
import Treeselect from "@riophae/vue-treeselect";
import AssetWiseUser from "./AssetWiseUser.vue";

export default {
  name: "AssetList",
  metaInfo: {
    titleTemplate: "%s | Asset Applications",
  },
  components: {
    MainLayout,
    BPagination,
    BDropdown,
    BDropdownItem,
    Treeselect,
    AssetWiseUser
  },
  data() {
    return {
      listData: null,
      employeeItemInfo: "",
      users: [],
      form: {
        user_id: null,
      },
      assetUserListModal: false,
      asset_info_id: null,
      total_expired: 0,
      total_unassigned: 0,
      search: {
          asset_name: '',
          type: '',
          joining_date: null,
          employee_id: null,
      },
      pagination: {
        currentPage: 1,
        perPage: 10,
        totalRows: 0,
        slOffset: 1
      }
    };
  },
  computed: {
    sort_alphabetical_employeeList(){
        return this.users.sort((a,b)=>{
        return a.label.localeCompare(b.label);
      })
    }
  },
  watch: {
    "form.user_id"(newVal, oldvalue) {
       this.fetchAssetData();
    },
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    this.fetchAssetData();
    this.getEmployees();
  },
  methods: {
    shortText(text, length = 15) {
      if (!text) return '';
      return text.length > length
        ? text.substring(0, length) + ''
        : text;
    },
    // formatCurrency(value) {
    //   if (!value && value !== 0) return '0';
    //   return new Intl.NumberFormat().format(value);
    // },
    formatCurrency(value) {
      if (!value && value !== 0) return '0.00';

      return parseFloat(value).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    isExpired(expiryDate) {
      if (!expiryDate) return false;
      const today = new Date();
      const expiry = new Date(expiryDate);
      return expiry < today;
    },
    onAssetUserSaved() {
      this.fetchAssetData();
    },
    addAssetUser(item) {
      this.asset_info_id = item.id;
      this.assetUserListModal = true;
      this.$refs.sample_modal && this.$refs.sample_modal.show();
    },
    handleModalClose() {
      this.assetUserListModal = false;
      this.$refs.sample_modal && this.$refs.sample_modal.hide();
    },
    searchData() {
        this.fetchAssetData();
    },
    clearSearchData() {
        this.search = {
            asset_name: '',
            employee_id: null,
            purchase_date: null,
            type: '',
        }
        this.fetchAssetData();
    },
    map_treeselect(data) {
      if (!data || !Array.isArray(data)) return [];
      return data.map((user) => ({
        id: user.id,
        label: `${user.first_name} ${user.last_name} (${user.employee_code})`,
      }));
    },
    getEmployees: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list'));
          if (res.data.employees.length) {
              this.users = res.data.employees.map(item => {
                  return {
                      id: item.id,
                      label: `${item.first_name} ${item.last_name}`,
                  }
              })
          }

      } catch (error) {
          this.alert(ref.err_msg(error), 'error')
      }
    },
    
    fetchAssetData: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me(".wait-me");
        const params = Object.assign(this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage, user: this.form.user_id })
        let res = await jq.get(
          ref.apiUrl("api/v1/client/ajax/asset_apps_with_pagination"),
          params
        );

        this.listData = res.data.employees.data;
        this.pagination.totalRows = res.data.employees.total;
        this.pagination.slOffset = ((this.pagination.currentPage - 1) * this.pagination.perPage) + 1;

        ref.total_expired = res.data.counts.expired;
        ref.total_unassigned = res.data.counts.unassigned;

        this.paginationData(res.data.employees);
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait-me", "hide");
      }
    },
    go_to_edit: function (row) {
      let ref = this;
      let hashed_id = ref.hash_id(row.id);
      ref.$router.push(`/asset/asset-list/add-edit/${hashed_id}`);
    },
    go_to_assigned: function (row) {
      let ref = this;
      let hashed_id = ref.hash_id(row.id);
      ref.$router.push(`/asset/asset-assign/${hashed_id}`);
    },
    go_to_details: function (row) {
      let ref = this;
      let hashed_id = ref.hash_id(row.id);
      ref.$router.push(`/asset/asset-detail/${hashed_id}`);
    },
    delete_asset_app: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Are you sure to delete?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.submit_delete_asset_app(item);
          }
        });
    },
    submit_delete_asset_app: async function (item) {
      let ref = this;
      let jq = ref.jq();
      let url = ref.apiUrl("api/v1/client/ajax/delete_asset_app");

      let form_data = {
        asset_app_id: item.id,
      };

      try {
        ref.wait_me(".wait-me");
        let res = await jq.post(url, form_data);
        ref.alert(res.msg);
        ref.fetchAssetData();
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
        ref.wait_me(".wait-me", "hide");
      }
    },
  },
};
</script>

<style scoped>
.asset-page {
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Gradient Backgrounds */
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

/* Avatar Styles */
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

.avatar-sm {
  width: 36px;
  height: 36px;
}

/* Form Styling */
.form-floating > .form-control {
  border-radius: 10px;
  height: 58px;
  background-color: #f8f9fa;
  border: none;
}

.form-floating > .form-control:focus {
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  background-color: #fff;
}

.form-floating > label {
  padding: 1rem 0.75rem;
  color: #6c757d;
  font-size: 0.9rem;
}

/* Treeselect Customization */
.treeselect-wrapper {
  background-color: #f8f9fa;
  border-radius: 10px;
  display: flex;
  align-items: center;
}

:deep(.treeselect-custom .vue-treeselect__control) {
  border: none;
  background-color: transparent;
  min-height: 54px;
  border-radius: 8px;
}

:deep(.treeselect-custom .vue-treeselect__placeholder) {
  color: #6c757d;
  font-size: 0.9rem;
}

/* Button Styles */
.btn {
  font-weight: 500;
  transition: all 0.2s;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

.btn-outline-secondary {
  border: 1px solid #dee2e6;
  color: #6c757d;
}

.btn-outline-secondary:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px !important;
}

/* Table Styles */
.table th {
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6c757d;
  border-bottom-width: 1px;
  padding: 1rem 0.75rem;
  white-space: nowrap;
}

.table td {
  padding: 1rem 0.75rem;
  vertical-align: middle;
  font-size: 0.95rem;
}

.expired-row {
  background-color: rgba(220, 53, 69, 0.05);
}

.expired-row:hover {
  background-color: rgba(220, 53, 69, 0.08) !important;
}

/* Assign Button */
.assign-btn {
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1rem;
}

.assign-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Cost Badge */
.cost-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  background: linear-gradient(135deg, #667eea 10%, #764ba2 100%);
  color: white;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.85rem;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

/* Status Badge */
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.3rem 0.7rem;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.3px;
  white-space: nowrap;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-right: 0.5rem;
}

.status-instock {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
}
.dot-instock {
  background-color: #10b981;
}

.status-assigned {
  background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
  color: #1e40af;
}
.dot-assigned {
  background-color: #3b82f6;
}

/* Empty State */
.empty-state {
  padding: 3rem;
  text-align: center;
}

.empty-state i {
  font-size: 4rem;
  color: #dee2e6;
}

/* Pagination */
.custom-pagination {
  margin-bottom: 0;
}

:deep(.custom-pagination .page-link) {
  border: none;
  padding: 0.4rem 0.7rem;
  color: #6c757d;
  font-weight: 500;
  border-radius: 8px;
  margin: 0 2px;
}

:deep(.custom-pagination .active .page-link) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Modal Styles */
.asset-modal :deep(.modal-content) {
  border: none;
  border-radius: 16px;
  overflow: hidden;
}

.asset-modal :deep(.modal-header) {
  border-bottom: 1px solid #e9ecef;
  padding: 1.25rem 1.5rem;
}

.asset-modal :deep(.modal-body) {
  padding: 1.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .table {
    min-width: 1200px;
  }
}

.treeselect-wrapper {
  width: 100%;
}

:deep(.treeselect-custom .vue-treeselect__control) {
  border: none !important;
  background-color: #f8f9fa !important;
  border-radius: 8px !important;
  min-height: 36px !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
  background-color: #f1f3f5 !important;
}

:deep(.treeselect-custom .vue-treeselect__placeholder) {
  color: #6c757d !important;
  font-size: 0.875rem !important;
  line-height: 36px !important;
}

:deep(.treeselect-custom .vue-treeselect__single-value) {
  font-size: 0.875rem !important;
  line-height: 36px !important;
}

/* Flatpickr styling */
.flatpickr-input {
  background-color: #f8f9fa !important;
  border: none !important;
  height: 36px !important;
  font-size: 0.875rem !important;
}

.flatpickr-input:focus {
  background-color: #fff !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
}
</style>