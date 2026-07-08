<template>
    <section class="bank-list-page">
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
                                    <span class="text-secondary">Accounts</span>
                                </li>
                                <li class="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                                    Employee Bank List
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <!-- Statistics Cards -->
                <div class="row g-3 mb-4">
                    <!-- Total Banks Card -->
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                                        <i class="bx bx-building fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Total Banks</span>
                                        <h4 class="mb-0 fw-bold">{{ bank_list ? bank_list.length : 0 }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Brac Bank Count Card -->
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                                        <i class="bx bx-building-house fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">BRAC Banks</span>
                                        <h4 class="mb-0 fw-bold">{{ bracBankCount }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Pubali Bank Count Card -->
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                                        <i class="bx bx-building-house fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Pubali Banks</span>
                                        <h4 class="mb-0 fw-bold">{{ pubaliBankCount }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Other Banks Count Card -->
                    <div class="col-md-3">
                        <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="card-body p-3">
                                <div class="d-flex align-items-center">
                                    <div class="avatar avatar-md bg-gradient-primary text-white rounded-3 me-3">
                                        <i class="bx bx-building-house fs-4"></i>
                                    </div>
                                    <div>
                                        <span class="text-muted small">Other Banks</span>
                                        <h4 class="mb-0 fw-bold">{{ otherBankCount }}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Card -->
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <!-- Card Header with Gradient -->
                    <div class="card-header bg-gradient-primary text-white p-4 border-0">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <h4 class="mb-0 fw-bold">
                                    <i class="bx bx-credit-card me-2"></i>Employee Bank Accounts
                                </h4>
                                <p class="text-white-50 mb-0 mt-1 small">
                                    Manage employee bank information
                                </p>
                            </div>
                            <div class="col-md-6">
                                <div class="d-flex justify-content-end">
                                    <button class="btn btn-light btn-sm px-4 py-2 rounded-3 fw-semibold shadow-sm" @click="addBankModal()">
                                        <i class="bx bx-plus-circle me-2"></i>Add Bank Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Filter Section -->
                    <div class="card-body p-4 border-bottom bg-light">
                        <div class="row g-3">
                            <div class="col-md-4">
                                <label class="form-label text-muted small fw-semibold mb-1">
                                    <i class="bx bx-search me-1"></i>Search Account Name
                                </label>
                                <input 
                                    type="text" 
                                    class="form-control form-control-sm rounded-3 border-0 shadow-sm" 
                                    placeholder="Type to filter by account name..."
                                    v-model="searchAccountName"
                                    @input="filterBankList"
                                >
                            </div>
                            <div class="col-md-4">
                                <label class="form-label text-muted small fw-semibold mb-1">
                                    <i class="bx bx-filter-alt me-1"></i>Filter by Bank
                                </label>
                                <select 
                                    class="form-select form-select-sm rounded-3 border-0 shadow-sm" 
                                    v-model="selectedBank"
                                    @change="filterBankList"
                                >
                                    <option value="">All Banks</option>
                                    <option v-for="bank in uniqueBanks" :key="bank" :value="bank">
                                        {{ bank }}
                                    </option>
                                </select>
                            </div>
                            <div class="col-md-4 d-flex align-items-end">
                                <div class="d-flex gap-2 w-100">
                                    <button class="btn btn-primary btn-sm px-4 py-2 rounded-3 shadow-sm flex-grow-1" @click="applyFilters">
                                        <i class="bx bx-filter-alt me-2"></i>Apply Filters
                                    </button>
                                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3" @click="resetFilters">
                                        <i class="bx bx-reset"></i>
                                    </button>
                                    <button class="btn btn-outline-primary btn-sm px-3 py-2 rounded-3" @click="refreshData">
                                        <i class="bx bx-refresh"></i>
                                    </button>
                                    <button class="btn btn-success btn-sm px-3 py-2 rounded-3 dropdown-toggle" @click="downloadPdf">
                                        <i class="bx bx-download"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Table Section -->
                    <div class="card-body p-0">
                        <div class="table-responsive wait_me_bank_list">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="bg-light">
                                    <tr>
                                        <th class="ps-4" width="60">SL.</th>
                                        <th>Account Name</th>
                                        <th>Bank Name</th>
                                        <th>Branch Name</th>
                                        <th>Account Number</th>
                                        <!-- <th>Status</th> -->
                                        <th class="text-center" width="100">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="border-top-0">
                                    <tr v-if="filteredBankList && filteredBankList.length > 0" 
                                        v-for="(item, index) in filteredBankList" 
                                        :key="index"
                                        class="bank-row">
                                        <td class="ps-4 fw-medium text-muted">{{ index + 1 }}</td>
                                        <td>
                                            <span class="fw-semibold" v-html="item.account_name"></span>
                                        </td>
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <div class="bank-icon me-2">
                                                    <i class="bx bx-building"></i>
                                                </div>
                                                <span class="fw-medium" v-html="item.bank_name"></span>
                                            </div>
                                        </td>
                                        <td>
                                            <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                                                {{ item.branch_name || '—' }}
                                            </span>
                                        </td>
                                        <td>
                                            <span class="account-number"
                                                @click="copyAccountNumber(item.account_number)"
                                                style="cursor: pointer;">
                                                <i class="bx bx-credit-card me-1 text-muted"></i>
                                                <span v-html="item.account_number"></span>
                                            </span>
                                        </td>
                                        <!-- <td>
                                            <span class="badge bg-light text-dark px-3 py-2 rounded-pill">
                                                {{ item.Active == 1 ? 'Active' : 'Inactive' }}
                                            </span>
                                        </td> -->
                                        <td class="text-center">
                                            <div class="btn-group" role="group">
                                                <button 
                                                    class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                                                    @click="viewBankDetails(item)"
                                                    title="View Bank Details"
                                                >
                                                    <i class="bx bx-show text-info"></i>
                                                </button>
                                                <button 
                                                    class="btn btn-sm btn-icon btn-light rounded-circle me-1"
                                                    @click="editData(item)"
                                                    title="Edit Bank Account"
                                                >
                                                    <i class="bx bx-pencil text-primary"></i>
                                                </button>
                                                <button 
                                                    class="btn btn-sm btn-icon btn-light rounded-circle"
                                                    @click="deleteData(item)"
                                                    title="Delete Bank Account"
                                                >
                                                    <i class="bx bx-trash text-danger"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <!-- Empty State -->
                                    <tr v-else-if="bank_list && bank_list.length === 0">
                                        <td colspan="6" class="text-center py-5">
                                            <div class="empty-state">
                                                <i class="bx bx-credit-card fs-1 text-muted mb-3"></i>
                                                <h5 class="text-muted mb-2">No Bank Accounts Found</h5>
                                                <p class="text-muted small mb-3">Add your first bank account using the button above.</p>
                                                <button class="btn btn-primary btn-sm" @click="addBankModal">
                                                    <i class="bx bx-plus-circle me-2"></i>Add Bank Account
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr v-else-if="bank_list === null">
                                        <td colspan="6" class="text-center py-5">
                                            <div class="spinner-border text-primary" role="status">
                                                <span class="visually-hidden">Loading...</span>
                                            </div>
                                            <p class="text-muted mt-3">Loading bank accounts...</p>
                                        </td>
                                    </tr>
                                    <tr v-else-if="filteredBankList && filteredBankList.length === 0">
                                        <td colspan="6" class="text-center py-5">
                                            <div class="empty-state">
                                                <i class="bx bx-filter-alt fs-1 text-muted mb-3"></i>
                                                <h5 class="text-muted mb-2">No Matching Accounts</h5>
                                                <p class="text-muted small mb-3">Try adjusting your filters.</p>
                                                <button class="btn btn-outline-primary btn-sm" @click="resetFilters">
                                                    <i class="bx bx-reset me-2"></i>Clear Filters
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Table Footer with Summary -->
                    <div class="card-footer bg-white border-0 py-3" v-if="bank_list && bank_list.length > 0">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <p class="small text-muted mb-0">
                                    Showing <span class="fw-semibold">{{ filteredBankList.length }}</span> of 
                                    <span class="fw-semibold">{{ bank_list.length }}</span> bank accounts
                                </p>
                            </div>
                            <!-- <div class="col-md-6 text-end">
                                <span class="badge bg-primary bg-opacity-10 text-white px-3 py-2 rounded-pill">
                                    <i class="bx bx-credit-card me-1"></i>
                                    {{ filteredBankList.length }} Account{{ filteredBankList.length !== 1 ? 's' : '' }}
                                </span>
                            </div> -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- Add/Edit Bank Modal -->
            <b-modal ref="ref_add_bank" size="lg" title="Add Bank Info" hide-footer centered class="bank-modal">
                <template #modal-title>
                    <div class="d-flex align-items-center">
                        <div class="avatar avatar-sm bg-gradient-primary text-white rounded-3 me-2">
                            <i class="bx bx-building"></i>
                        </div>
                        <h5 class="mb-0 fw-semibold">{{ bank_item && bank_item.id ? 'Edit' : 'Add' }} Employee Bank Account</h5>
                    </div>
                </template>
                <create-emp-bank :bankItem="bank_item" @getBankInfos="getBankInfo()"/>
            </b-modal>
              <!-- View Bank Details Modal -->
            <b-modal ref="viewBankModal" size="lg" hide-footer centered class="bank-details-modal">
                <template #modal-title>
                    <div class="d-flex align-items-center">
                    <div class="avatar avatar-sm bg-gradient-info text-white rounded-3 me-2">
                        <i class="bx bx-info-circle"></i>
                    </div>
                    <h5 class="mb-0 fw-semibold">Bank Account Details</h5>
                    </div>
                </template>
                
                <div class="bank-details-container p-2" v-if="selectedBank">
                    <!-- Bank Header -->
                    <div class="bank-header text-center mb-4">
                    <div class="bank-icon-large mx-auto mb-3">
                        <i class="bx bx-building"></i>
                    </div>
                    <h4 class="fw-bold mb-1">{{ selectedBank.bank_name || '—' }}</h4>
                    <span :class="['status-badge', selectedBank.status ? 'status-active' : 'status-inactive']" class="mt-2 d-inline-block">
                        <span :class="['status-dot', selectedBank.status ? 'dot-active' : 'dot-inactive']"></span>
                        {{ selectedBank.status ? 'Active' : 'Inactive' }}
                    </span>
                    </div>
        
                    <!-- Bank Details Grid -->
                    <div class="row g-4">
                    <!-- Account Name -->
                    <div class="col-md-6">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-user"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">Account Name</span>
                            <span class="detail-value">{{ selectedBank.account_name || '—' }}</span>
                        </div>
                        </div>
                    </div>
        
                    <!-- Account Number -->
                    <div class="col-md-6">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-credit-card"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">Account Number</span>
                            <span class="detail-value account-number-display" 
                                @click="copyAccountNumber(selectedBank.account_number)"
                                title="Click to copy">
                            {{ selectedBank.account_number || '—' }}
                            <i class="bx bx-copy ms-2"></i>
                            </span>
                        </div>
                        </div>
                    </div>
        
                    <!-- Bank Name -->
                    <div class="col-md-6">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-building"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">Bank Name</span>
                            <span class="detail-value">{{ selectedBank.bank_name || '—' }}</span>
                        </div>
                        </div>
                    </div>
        
                    <!-- Branch Name -->
                    <div class="col-md-6">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-git-branch"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">Branch Name</span>
                            <span class="detail-value">{{ selectedBank.branch_name || '—' }}</span>
                        </div>
                        </div>
                    </div>
        
                    <!-- Routing Number -->
                    <div class="col-md-6" v-if="selectedBank.routing_number">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-map"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">Routing Number</span>
                            <span class="detail-value routing-code">{{ selectedBank.routing_number }}</span>
                        </div>
                        </div>
                    </div>
        
                    <!-- SWIFT Code -->
                    <div class="col-md-6" v-if="selectedBank.swift_code">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-globe"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">SWIFT Code</span>
                            <span class="detail-value swift-code">{{ selectedBank.swift_code }}</span>
                        </div>
                        </div>
                    </div>
        
                    <!-- Additional Info Section -->
                    <div class="col-12" v-if="selectedBank.additional_info">
                        <div class="detail-card">
                        <div class="detail-icon">
                            <i class="bx bx-note"></i>
                        </div>
                        <div class="detail-content">
                            <span class="detail-label">Additional Information</span>
                            <span class="detail-value">{{ selectedBank.additional_info }}</span>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
        
                <div class="modal-footer border-0 pt-4">
                    <button class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" @click="$refs.viewBankModal.hide()">
                    <i class="bx bx-x me-2"></i>Close
                    </button>
                </div>
            </b-modal>
        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../Partials/MainLayout.vue';
import Swal from 'sweetalert2'
import CreateEmpBank from './CreateEmpBank.vue';
import html2pdf from "html2pdf.js";

export default {
    name: 'EmployeeBankList',
    metaInfo: {
        titleTemplate: '%s | Employee Bank List'
    },
    components: {
        MainLayout,
        CreateEmpBank,
    },
    data() {
        return {
            bank_list: null,
            filteredBankList: [],
            bank_item: null,
            searchAccountName: '',
            selectedBank: '',
        }
    },
    computed: {
        uniqueBanks() {
            if (!this.bank_list) return [];
            const banks = this.bank_list.map(item => item.bank_name);
            return [...new Set(banks)];
        },
        uniqueBankCount() {
            return this.uniqueBanks.length;
        },
        bracBankCount() {
            if (!this.bank_list) return 0;
            return this.bank_list.filter(item => 
                item.bank_name && item.bank_name.toLowerCase().includes('brac')
            ).length;
        },
        pubaliBankCount() {
            if (!this.bank_list) return 0;
            return this.bank_list.filter(item => 
                item.bank_name && item.bank_name.toLowerCase().includes('pubali')
            ).length;
        },
        otherBankCount() {
            if (!this.bank_list) return 0;
            return this.bank_list.filter(item => {
                if (!item.bank_name) return false;
                const bankName = item.bank_name.toLowerCase();
                return !bankName.includes('brac') && !bankName.includes('pubali');
            }).length;
        }
    },
    methods: {
        copyAccountNumber(accountNumber) {
            if (!accountNumber) return;
            
            if (!navigator.clipboard) {
            const textarea = document.createElement("textarea");
            textarea.value = accountNumber;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            } else {
            navigator.clipboard.writeText(accountNumber);
            }
            
            // Show success message
            Swal.fire({
            icon: 'success',
            title: 'Copied!',
            text: 'Account number copied to clipboard',
            showConfirmButton: false,
            timer: 1500
            });
        },
        filterBankList() {
            if (!this.bank_list) return;
            
            let filtered = [...this.bank_list];
            
            // Filter by account name
            if (this.searchAccountName) {
                const searchTerm = this.searchAccountName.toLowerCase();
                filtered = filtered.filter(item => 
                    item.account_name && item.account_name.toLowerCase().includes(searchTerm)
                );
            }
            
            // Filter by bank name
            if (this.selectedBank) {
                filtered = filtered.filter(item => 
                    item.bank_name === this.selectedBank
                );
            }
            
            this.filteredBankList = filtered;
        },
        
        applyFilters() {
            this.filterBankList();
        },
        
        resetFilters() {
            this.searchAccountName = '';
            this.selectedBank = '';
            this.filteredBankList = [...(this.bank_list || [])];
        },
        
        refreshData() {
            this.getBankListData();
        },
          
        viewBankDetails(item) {
            this.selectedBank = item;
            this.$refs.viewBankModal.show();
        },
        
        editData(item) {
            this.bank_item = item;
            this.$refs.ref_add_bank.show();
        },
        
        addBankModal() {
            this.bank_item = null;
            this.$refs.ref_add_bank.show();
        },
        
        getBankInfo() {
            this.getBankListData();
            this.$refs.ref_add_bank.hide();
        },
        
        getBankListData: async function() {
            let ref = this;
            ref.wait_me(".wait_me_bank_list");
            let qstr = {
                id: this.hash_id(this.$route.params.id, false)[0]
            };
            let url = ref.apiUrl('api/v1/client/ajax/get_company_employee_bank_list');
            let jq = ref.jq();
            
            try {
                let res = await jq.get(url, qstr);
                let list = res.data.list || [];
                // 🔥 Sort by account_name (A → Z)
                list.sort((a, b) => {
                    return (a.account_name || '')
                        .toLowerCase()
                        .localeCompare((b.account_name || '').toLowerCase());
                });
                this.bank_list = res.data.list;
                this.filteredBankList = [...(res.data.list || [])];
                ref.wait_me(".wait_me_bank_list", 'hide');
            } catch (error) {
                this.bank_list = [];
                this.filteredBankList = [];
                ref.wait_me(".wait_me_bank_list", 'hide');
            }
        },
        
        deleteData: async function(item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: 'Delete Bank Account?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes, delete',
                cancelButtonText: 'Cancel',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteBankInfo(item);
                }
            });
        },
        
        deleteBankInfo: async function(item) {
            let ref = this;
            let jq = ref.jq();

            try {
                ref.wait_me(".wait_me_bank_list");
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_bank_info'), { id: item.id });
                
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                });
                
                this.getBankListData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me(".wait_me_bank_list", "hide");
            }
        },
        downloadPdf(){
            const element = document.querySelector(".table-responsive");
            html2pdf(element, { filename: 'employee-bank-list.pdf', jsPDF:{orientation:'landscape'} });
        }
    },
    created: function() {
        this.setup_urls();
    },
    mounted: function() {
        this.getBankListData();
    }
}
</script>

<style scoped>
.dropdown-menu {
    border: none;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    padding: 0.5rem 0;
    min-width: 180px;
}

.dropdown-item {
    padding: 0.6rem 1.2rem;
    font-size: 0.85rem;
    transition: all 0.2s ease;
    cursor: pointer;
}

.dropdown-item:hover {
    background-color: #f8f9fa;
    padding-left: 1.5rem;
}

.dropdown-item i {
    font-size: 1.1rem;
}
.bank-list-page {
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

.text-white-50 {
    color: rgba(255, 255, 255, 0.7) !important;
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

/* Form Label Styling */
.form-label {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-bottom: 0.5rem;
    color: #495057;
}

.form-label i {
    font-size: 0.9rem;
    color: #667eea;
}

/* Form Control Styling */
.form-control-sm, .form-select-sm {
    background-color: #f8f9fa !important;
    border: none !important;
    height: 40px !important;
    font-size: 0.875rem !important;
    color: #212529 !important;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
    border-radius: 8px !important;
    transition: all 0.2s ease;
}

.form-control-sm:hover, .form-select-sm:hover {
    background-color: #f1f3f5 !important;
}

.form-control-sm:focus, .form-select-sm:focus {
    background-color: #ffffff !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15) !important;
    outline: none;
}

 /* Bank Icon */
 .bank-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.1rem;
  }
  
  .bank-icon-large {
    width: 70px;
    height: 70px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 2.5rem;
    margin: 0 auto;
  }

  .bank-details-container {
    padding: 1rem;
  }
  
  .bank-header {
    border-bottom: 2px dashed #e9ecef;
    padding-bottom: 1.5rem;
    margin-bottom: 1.5rem;
  }

/* Button Styles */
.btn {
    font-weight: 500;
    transition: all 0.2s ease;
    font-size: 0.875rem;
    border-radius: 8px !important;
}

.btn-sm {
    padding: 0.5rem 1rem;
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

.btn-outline-primary {
    border: 1px solid #667eea;
    color: #667eea;
    background: transparent;
}

.btn-outline-primary:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(102, 126, 234, 0.2) !important;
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
    color: #6c757d;
}

.btn-icon:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Table Styles */
.table th {
    font-weight: 600;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #6c757d;
    border-bottom-width: 1px;
    padding: 1rem 0.75rem;
    white-space: nowrap;
    background-color: #f8f9fa;
}

.table td {
    padding: 1rem 0.75rem;
    vertical-align: middle;
    font-size: 0.95rem;
    border-bottom: 1px solid #f1f3f5;
}

.bank-row {
    transition: background-color 0.2s;
}

.bank-row:hover {
    background-color: rgba(102, 126, 234, 0.05) !important;
}

/* Bank Icon */
.bank-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.1rem;
}

/* Account Number */
.account-number {
    display: inline-flex;
    align-items: center;
    background-color: #f8f9fa;
    padding: 0.4rem 0.8rem;
    border-radius: 30px;
    font-family: 'Courier New', monospace;
    font-weight: 500;
    font-size: 0.9rem;
    color: #212529;
}

/* Badge Styles */
.badge {
    font-weight: 500;
    font-size: 0.75rem;
    padding: 0.35rem 0.65rem;
}

.badge.bg-light {
    background-color: #f8f9fa !important;
    color: #495057 !important;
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

/* Card */
.card {
    border-radius: 16px;
    transition: transform 0.2s, box-shadow 0.2s;
    background: #ffffff;
}

.card:hover {
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08) !important;
}

/* Modal Styles */
.bank-modal :deep(.modal-content) {
    border: none;
    border-radius: 16px;
    overflow: hidden;
}

.bank-modal :deep(.modal-header) {
    border-bottom: 1px solid #e9ecef;
    padding: 1.25rem 1.5rem;
    background: #f8f9fa;
}

.bank-modal :deep(.modal-body) {
    padding: 1.5rem;
}

/* Button Group */
.btn-group {
    gap: 0.25rem;
}

/* Detail Cards */
.detail-card {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem;
    background-color: #f8f9fa;
    border-radius: 12px;
    transition: all 0.2s ease;
    height: 100%;
  }
  
  .detail-card:hover {
    background-color: #f1f3f5;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }
  
  .detail-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
    flex-shrink: 0;
  }
  
  .detail-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  .detail-label {
    font-size: 0.7rem;
    color: #6c757d;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0.25rem;
  }
  
  .detail-value {
    font-size: 1rem;
    color: #212529;
    font-weight: 500;
    word-break: break-word;
  }

  .account-number-display {
    display: flex;
    align-items: center;
    font-family: 'Courier New', monospace;
    background-color: white;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .account-number-display:hover {
    background-color: #e9ecef;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  }
  
  .account-number-display i {
    font-size: 0.9rem;
    color: #667eea;
  }

/* Responsive */
@media (max-width: 768px) {
    .container-fluid {
        padding: 0 1rem;
    }
    
    .table {
        min-width: 800px;
    }
    
    .btn-sm {
        padding: 0.5rem 0.75rem;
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

.card {
    animation: fadeIn 0.3s ease-out;
}

/* Original class kept for compatibility */
.bg-label-primary {
    background-color: #d8f7d4 !important;
    color: #2CA01C !important;
}
</style>