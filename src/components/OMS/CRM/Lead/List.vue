<template>
    <section class="lead-list-page">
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
                                    <span class="text-secondary">CRM</span>
                                </li>
                                <li class="breadcrumb-item active text-primary fw-semibold" aria-current="page">
                                    <i class="bx bx-user-plus me-1"></i>Lead Management
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <!-- Status Filter Tabs -->
                <div class="status-tabs-wrapper mb-4">
                    <div class="d-flex flex-wrap align-items-center gap-2">
                        <!-- All button -->
                        <button
                            class="status-tab"
                            :class="search.client_status_id == null ? 'active' : ''"
                            @click="setClientStatus(null)"
                        >
                            <span class="tab-label">All Leads</span>
                            <span class="tab-count">{{ totalRowCount }}</span>
                        </button>

                        <!-- Status buttons -->
                        <button
                            v-for="st in clientStatusList"
                            :key="st.id"
                            class="status-tab"
                            :class="search.client_status_id === st.id ? 'active' : ''"
                            @click="setClientStatus(st.id)"
                        >
                            <span class="tab-label">{{ st.label || st.name }}</span>
                            <span class="tab-count">{{ statusCounts[st.id] || 0 }}</span>
                        </button>

                        <!-- Employee button -->
                        <button
                            class="status-tab"
                            :class="search.source === 'emp' ? 'active' : ''"
                            @click="searchDataByEmp()"
                        >
                            <span class="tab-label">Employee</span>
                            <span class="tab-count">{{ tot_emp }}</span>
                        </button>
                    </div>
                </div>

                <!-- Filter Card -->
                <div class="filter-card mb-4">
                    <div class="filter-card-body">
                        <div class="row g-3">
                            <div class="col-lg-2 col-md-4 col-sm-6">
                                <div class="input-group">
                                    <span class="input-group-text bg-transparent border-end-0">
                                        <i class="bx bx-search"></i>
                                    </span>
                                    <input 
                                        type="text" 
                                        v-model="search.name" 
                                        class="form-control border-start-0 ps-0" 
                                        placeholder="Company name"
                                    >
                                </div>
                            </div>
                            
                            <div class="col-lg-2 col-md-4 col-sm-6">
                                <treeselect 
                                    v-model="search.company_type_id" 
                                    :options="companyTypes"
                                    placeholder="Company Type" 
                                    autocomplete="off"
                                    class="treeselect-custom"
                                />
                            </div>
                            
                            <div class="col-lg-2 col-md-4 col-sm-6">
                                <treeselect 
                                    v-model="search.priority_status_id" 
                                    :options="priorityStatusList"
                                    placeholder="Priority Status" 
                                    autocomplete="off"
                                    class="treeselect-custom"
                                />
                            </div>
                            
                            <div class="col-lg-2 col-md-4 col-sm-6">
                                <treeselect 
                                    v-model="search.client_status_id" 
                                    :options="clientStatusList"
                                    placeholder="Client Status" 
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
                            
                            <div class="col-lg-2 col-md-4 col-sm-6">
                                <div class="d-flex gap-2">
                                    <router-link to="/crm/lead/import" class="btn btn-outline-primary flex-grow-1">
                                        <i class="bx bx-upload me-1"></i> Import
                                    </router-link>
                                    <button class="btn btn-success flex-grow-1" @click="addLeadAddOrUpdateModal()">
                                        <i class="bx bx-plus me-1"></i> Add
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Lead List Card -->
                <div class="lead-list-card">
                    <div class="lead-list-header">
                        <div class="header-left">
                            <h5 class="mb-0 fw-bold">
                                <i class="bx bx-list-ul text-primary me-2"></i>
                                Lead List
                            </h5>
                            <span class="total-badge">
                                <i class="bx bx-user me-1"></i>
                                Total {{ totalRowCount }} leads
                            </span>
                        </div>
                    </div>

                    <div class="table-responsive wait_me_list_data">
                        <table class="table lead-table">
                            <thead>
                                <tr>
                                    <th width="60">#</th>
                                    <th>Company Name</th>
                                    <th width="100">Source</th>
                                    <th width="130">Company Type</th>
                                    <th>Interests</th>
                                    <th width="130">Priority Status</th>
                                    <th width="130">Client Status</th>
                                    <th width="150" class="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody v-if="listData && listData.length > 0">
                                <tr v-for="(item, index) in listData" :key="index" class="lead-row">
                                    <td>
                                        <span class="row-number">
                                            {{ ((pagination.currentPage - 1) * pagination.perPage) + (index + 1) }}
                                        </span>
                                    </td>
                                    
                                    <td>
                                        <div class="company-info">
                                            <div class="company-name" v-html="item.company_name"></div>
                                            <div class="company-meta" v-if="item.email || item.phone">
                                                <span v-if="item.email" class="meta-item">
                                                    <i class="bx bx-envelope"></i> {{ item.email }}
                                                </span>
                                                <span v-if="item.phone" class="meta-item">
                                                    <i class="bx bx-phone"></i> {{ item.phone }}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    
                                    <td>
                                        <span class="source-badge" :class="getSourceClass(item.source)">
                                            {{ getSourceLabel(item.source) }}
                                        </span>
                                    </td>
                                    
                                    <td>
                                        <span v-if="item.company_type" class="company-type" v-html="item.company_type.name"></span>
                                        <span v-else class="text-muted">—</span>
                                    </td>
                                    
                                    <td>
                                        <div class="interests-list">
                                            <span v-if="item.lead_products && item.lead_products.length" 
                                                  class="interests-text" 
                                                  :title="getServiceNames(item.lead_products)">
                                                {{ truncateText(getServiceNames(item.lead_products), 30) }}
                                            </span>
                                            <span v-else class="text-muted">—</span>
                                        </div>
                                    </td>
                                    
                                    <td>
                                        <span v-if="item.priority_status" 
                                              class="status-badge" 
                                              :class="`priority-${item.priority_status.color_name || 'secondary'}`"
                                              v-html="item.priority_status.name">
                                        </span>
                                        <span v-else class="text-muted">—</span>
                                    </td>
                                    
                                    <td>
                                        <span v-if="item.client_status" 
                                              class="status-badge" 
                                              :class="`client-${item.client_status.color_name || 'secondary'}`"
                                              v-html="item.client_status.name">
                                        </span>
                                        <span v-else class="text-muted">—</span>
                                    </td>
                                    
                                    <td>
                                        <div class="action-buttons">
                                            <button class="action-btn btn-remark" @click="viewLeadRemarks(item)" title="Add Remark">
                                                <i class="bx bx-message-add"></i>
                                            </button>
                                            
                                            <router-link 
                                                :to="`/crm/lead/details/${hash_id(item.id)}`"
                                                target="_blank"
                                                class="action-btn btn-view"
                                                title="View Details"
                                            >
                                                <i class="bx bx-show"></i>
                                            </router-link>
                                            
                                            <button class="action-btn btn-edit" @click="editData(item)" title="Edit">
                                                <i class="bx bx-edit"></i>
                                            </button>
                                            
                                            <button class="action-btn btn-delete" @click="deleteData(item)" title="Delete">
                                                <i class="bx bx-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <td colspan="8" class="text-center py-5">
                                        <div class="empty-state">
                                            <i class="bx bx-folder-open fs-1 text-muted mb-3"></i>
                                            <h6 class="text-muted mb-2">No leads found</h6>
                                            <p class="text-muted small mb-0" v-if="listData === null">Loading leads...</p>
                                            <p class="text-muted small mb-0" v-else>Try adjusting your search filters</p>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <div class="pagination-wrapper" v-if="listData && listData.length > 0">
                        <div class="pagination-info">
                            Showing {{ ((pagination.currentPage - 1) * pagination.perPage) + 1 }} to 
                            {{ Math.min(pagination.currentPage * pagination.perPage, pagination.totalRows) }} 
                            of {{ pagination.totalRows }} entries
                        </div>
                        
                        <div class="pagination-controls">
                            <div class="page-size-selector">
                                <select 
                                    class="form-select form-select-sm"
                                    v-model="pagination.perPage"
                                    @change="searchData"
                                >
                                    <option :value="10">10 / page</option>
                                    <option :value="25">25 / page</option>
                                    <option :value="50">50 / page</option>
                                    <option :value="100">100 / page</option>
                                </select>
                            </div>
                            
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

            <!-- Modals/Components -->
            <cab-update-lead ref="CABUpdateLeadComponent" v-on:getListData="getListData"/>
            <add-or-update-lead ref="addOrUpdateLeadComponent" v-on:getListData="getListData"/>
            <lead-details ref="leadDetailsComponent"/>
            <lead-remarks-in-list ref="leadRemarksComponent" :lead_id="leadItem ? leadItem.id : null"/>

        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import Swal from 'sweetalert2';
import { BFormCheckbox } from 'bootstrap-vue';
import LeadDetails from './LeadDetails.vue';
import LeadRemarksInList from './LeadRemarksInList.vue';
import AddOrUpdateLead from './AddOrUpdateLead.vue';
import CabUpdateLead from './CABUpdateLead.vue';

export default {
    name: 'LeadList',
    metaInfo: {
        titleTemplate: '%s | Leads'
    },
    components: {
        MainLayout,
        Treeselect,
        BFormCheckbox,
        LeadDetails,
        LeadRemarksInList,
        AddOrUpdateLead,
        CabUpdateLead
    },
    data() {
        return {
            statusCounts: {},
            cab_datas: null,
            leadItem: null,
            listData: null,
            showFilter: true,
            totalRowCount: '',
            leadDetails: '',
            search: {
                name: '',
                active: null,
                company_type_id: null,
                website: '',
                status_id: null,
                source: null,
                priority_status_id: null,
                client_status_id: null,
            },
            tot_emp: 0,
            pagination: {
                currentPage: 1,
                perPage: 10,
                totalRows: 0
            }
        }
    },
    computed: {
        totalPages() {
            if (!this.pagination.totalRows || !this.pagination.perPage) return 1;
            return Math.ceil(this.pagination.totalRows / this.pagination.perPage);
        },
        companyTypes: function () {
            return this.dropdownList.companyTypes || [];
        },
        priorityStatusList: function () {
            const priorityStatuses = this.getStatuseByGroupCode('priority_statuses');
            if (priorityStatuses && priorityStatuses.length) {
                return priorityStatuses.map(item => ({
                    id: item.id,
                    label: item.name,
                }));
            }
            return [];
        },
        clientStatusList: function () {
            const clientStatuses = this.getStatuseByGroupCode('client_statuses');
            if (clientStatuses && clientStatuses.length) {
                return clientStatuses.map(item => ({
                    id: item.id,
                    label: item.name,
                }));
            }
            return [];
        }
    },
    methods: {
        getSourceLabel(source) {
            const sources = {
                'facdcab': 'FACD-CAB',
                'scrapper': 'E-CAB',
                'emp': 'Employee',
                'null': 'System'
            };
            return sources[source] || 'System';
        },
        
        getSourceClass(source) {
            const classes = {
                'facdcab': 'source-facdcab',
                'scrapper': 'source-scrapper',
                'emp': 'source-emp',
                'null': 'source-system'
            };
            return classes[source] || 'source-system';
        },
        
        getServiceNames(products) {
            if (!Array.isArray(products)) return '';
            return products
                .map(p => p.service && p.service.name)
                .filter(Boolean)
                .join(', ');
        },
        
        truncateText(text, length) {
            if (!text) return '';
            return text.length > length ? text.substring(0, length) + '...' : text;
        },
        
        setClientStatus(id) {
            this.search.client_status_id = id;
            this.pagination.currentPage = 1;
            this.searchData();
        },
        
        searchDataByEmp() {
            this.search.source = 'emp';
            this.pagination.currentPage = 1;
            this.searchData();
        },
        
        searchData() {
            this.getListData();
        },
        
        clearSearchData() {
            this.search = {
                name: '',
                active: null,
                company_type_id: null,
                website: '',
                priority_status_id: null,
                client_status_id: null,
                source: null,
            };
            this.pagination.currentPage = 1;
            this.getListData();
        },
        
        addLeadAddOrUpdateModal() {
            this.$refs.addOrUpdateLeadComponent.addLeadAddOrUpdateModal();
        },
        
        CABLeadAddOrUpdateModal() {
            this.$refs.CABUpdateLeadComponent.CABLeadAddOrUpdateModal();
        },
        
        hideAddOrUpdateModal() {
            this.resetData();
            this.$refs.leadAddOrUpdateModal.hide();
        },
        
        editData(item) {
            this.$refs.addOrUpdateLeadComponent.editData(item);
        },
        
        viewDetails(item) {
            this.$router.push(`/crm/lead/details/${this.hash_id(item.id)}`);
        },
        
        viewLeadRemarks(item) {
            this.$refs.leadRemarksComponent.showModal(item);
        },
        
        paginationData(data) {
            if (data) {
                this.pagination.currentPage = data.current_page || 1;
                this.pagination.perPage = data.per_page || 10;
                this.pagination.totalRows = data.total || 0;
            }
        },
        
        async getListData() {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/get_lead_list_with_pagination");
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_list_data');
                const params = Object.assign(this.search, { 
                    page: this.pagination.currentPage, 
                    per_page: this.pagination.perPage 
                });
                
                let res = await jq.get(url, params);
                this.totalRowCount = res.data.totalRowCount;
                this.statusCounts = res.data.statusCounts || {};
                this.tot_emp = res.data.empSourceCount || 0;

                if (res.data.data.data.length) {
                    this.listData = res.data.data.data.map(item => {
                        if (item.address_book && item.address_book.contact_person_social_links) {
                            item.address_book.contact_person_social_links = JSON.parse(item.address_book.contact_person_social_links);
                        }
                        return Object.assign(item);
                    });
                } else {
                    this.listData = [];
                }
                this.paginationData(res.data.data);

            } catch (error) {
                this.alert(ref.err_msg(error), 'error');
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },
        
        deleteData: async function(item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-primary', // me-2 = margin-end (রাইটে স্পেস)
                    cancelButton: 'btn btn-danger ms-2'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: 'Delete Confirmation',
                html: `Are you sure you want to delete <b>${item.company_name}</b>?`,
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
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_data');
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
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
    },
    created: function() {
        this.setup_urls();
    },
    mounted: function() {
        this.getListData();
    }
}
</script>

<style scoped>
.lead-list-page {
    background-color: #f8fafc;
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Status Tabs */
.status-tabs-wrapper {
    background: white;
    border-radius: 16px;
    padding: 1rem;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
    border: 1px solid #edf2f7;
}

.status-tab {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border: 1px solid #e2e8f0;
    background: white;
    border-radius: 30px;
    font-size: 0.9rem;
    font-weight: 500;
    color: #64748b;
    cursor: pointer;
    transition: all 0.2s ease;
}

.status-tab:hover {
    background: #f8fafc;
    border-color: #cbd5e0;
    transform: translateY(-1px);
}

.status-tab.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-color: transparent;
    color: white;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.status-tab .tab-count {
    background: rgba(0, 0, 0, 0.05);
    padding: 0.15rem 0.5rem;
    border-radius: 30px;
    font-size: 0.75rem;
    font-weight: 600;
}

.status-tab.active .tab-count {
    background: rgba(255, 255, 255, 0.2);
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
}

.btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-outline-primary {
    border: 1px solid #667eea;
    color: #667eea;
}

.btn-outline-primary:hover {
    background: #667eea;
    color: white;
    transform: translateY(-1px);
}

.btn-outline-secondary {
    border: 1px solid #e2e8f0;
    color: #64748b;
}

.btn-outline-secondary:hover {
    background: #f8fafc;
    border-color: #cbd5e0;
    color: #1e293b;
}

.btn-success {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    border: none;
}

.btn-success:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

/* Lead List Card */
.lead-list-card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
    border: 1px solid #edf2f7;
    overflow: hidden;
}

.lead-list-header {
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

/* Table Styles */
.lead-table {
    margin-bottom: 0;
}

.lead-table thead th {
    background: #f8fafc;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #64748b;
    border-bottom: 2px solid #e2e8f0;
    padding: 1rem 1rem;
    white-space: nowrap;
}

.lead-table tbody td {
    padding: 1rem;
    vertical-align: middle;
    border-bottom: 1px solid #edf2f7;
}

.lead-row {
    transition: background-color 0.2s;
}

.lead-row:hover {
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

/* Company Info */
.company-info .company-name {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
}

.company-meta {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.75rem;
    color: #64748b;
}

.meta-item {
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.meta-item i {
    font-size: 0.7rem;
}

/* Source Badges */
.source-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 30px;
    font-size: 0.75rem;
    font-weight: 500;
}

.source-facdcab {
    background: #e6f7e6;
    color: #10b981;
    border: 1px solid #a7f3d0;
}

.source-scrapper {
    background: #fff3e0;
    color: #f59e0b;
    border: 1px solid #fed7aa;
}

.source-emp {
    background: #e6f0ff;
    color: #3b82f6;
    border: 1px solid #bfdbfe;
}

.source-system {
    background: #f1f5f9;
    color: #64748b;
    border: 1px solid #e2e8f0;
}

/* Company Type */
.company-type {
    background: #f1f5f9;
    padding: 0.25rem 0.75rem;
    border-radius: 30px;
    font-size: 0.8rem;
    color: #475569;
    display: inline-block;
}

/* Interests */
.interests-list {
    max-width: 200px;
}

.interests-text {
    font-size: 0.85rem;
    color: #475569;
    cursor: help;
}

/* Status Badges */
.status-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 30px;
    font-size: 0.75rem;
    font-weight: 500;
    white-space: nowrap;
}

.priority-high {
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
}

.priority-medium {
    background: #fff3e0;
    color: #92400e;
    border: 1px solid #fed7aa;
}

.priority-low {
    background: #e6f7e6;
    color: #166534;
    border: 1px solid #bbf7d0;
}

.client-hot {
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
}

.client-warm {
    background: #fff3e0;
    color: #92400e;
    border: 1px solid #fed7aa;
}

.client-cold {
    background: #e6f0ff;
    color: #1e40af;
    border: 1px solid #bfdbfe;
}

/* Action Buttons */
.action-buttons {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

.action-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    color: #64748b;
    cursor: pointer;
    transition: all 0.2s ease;
}

.action-btn:hover {
    transform: translateY(-2px);
}

.btn-remark:hover {
    background: #e6f0ff;
    color: #3b82f6;
}

.btn-view:hover {
    background: #e6f7e6;
    color: #10b981;
}

.btn-edit:hover {
    background: #fff3e0;
    color: #f59e0b;
}

.btn-delete:hover {
    background: #fef2f2;
    color: #ef4444;
}

/* Empty State */
.empty-state {
    padding: 3rem;
    text-align: center;
}

.empty-state i {
    font-size: 3rem;
    color: #cbd5e1;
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

.pagination-controls {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.page-size-selector {
    width: 100px;
}

.form-select-sm {
    padding: 0.25rem 1.5rem 0.25rem 0.5rem;
    font-size: 0.8rem;
    border-radius: 6px;
    border-color: #e2e8f0;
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

/* Gap Utility */
.gap-2 {
    gap: 0.5rem;
}

/* Responsive */
@media (max-width: 768px) {
    .container-fluid {
        padding: 0 1rem;
    }
    
    .status-tab {
        padding: 0.4rem 0.8rem;
        font-size: 0.8rem;
    }
    
    .lead-table {
        min-width: 1200px;
    }
    
    .pagination-wrapper {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .pagination-controls {
        width: 100%;
        justify-content: space-between;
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

.status-tab, .filter-card, .lead-list-card {
    animation: fadeIn 0.3s ease-out;
}
</style>