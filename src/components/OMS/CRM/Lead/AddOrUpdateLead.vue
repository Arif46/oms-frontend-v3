<template>
    <b-modal ref="leadAddOrUpdateModal" size="lg" hide-footer class="lead-modal">

        <template #modal-title>
            <div class="d-flex align-items-center">
                <div class="modal-icon me-2">
                    <i class="bx bx-user-plus fs-4 text-primary"></i>
                </div>
                <div>
                    <span class="text-primary fw-semibold">{{ lead.id ? 'Update' : 'Add New' }} Lead</span>
                    <small class="text-muted d-block fs-6">Manage lead information</small>
                </div>
            </div>
        </template>

        <section id="lead-form">
            <div class="lead-form-container p-2">
                
                <!-- Basic Information Section -->
                <div class="form-section mb-4">
                    <div class="section-header mb-3">
                        <i class="bx bx-info-circle text-primary me-2"></i>
                        <span class="fw-semibold">Basic Information</span>
                    </div>
                    
                    <div class="row g-3">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    Select Lead Type
                                    <span class="text-danger">*</span>
                                </label>
                                <treeselect 
                                    v-model="lead.lead_type" 
                                    :options="list.lead_types"
                                    placeholder="Select Lead Type" 
                                    class="treeselect-custom"
                                />
                            </div>
                        </div>

                        <div class="col-md-6" v-if="lead.lead_type=='company'">
                            <div class="form-group">
                                <label class="form-label">
                                    Company Type
                                    <span class="text-danger">*</span>
                                </label>
                                <treeselect 
                                    v-model="lead.company_type_id" 
                                    :options="companyTypes"
                                    placeholder="Select Company Type" 
                                    class="treeselect-custom"
                                />
                            </div>
                        </div>

                        <div :class="lead.lead_type=='company' ? 'col-md-6' : 'col-md-12'">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-building me-1"></i>
                                    {{ lead.lead_type == 'company' ? 'Company Name' : 'Full Name' }}
                                    <span class="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    v-model="lead.company_name"
                                    :placeholder="lead.lead_type == 'company' ? 'Enter company name' : 'Enter full name'"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6" v-if="lead.lead_type=='company'">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-globe me-1"></i>
                                    Website
                                </label>
                                <input 
                                    type="url" 
                                    v-model="lead.website" 
                                    placeholder="https://example.com" 
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-flag me-1"></i>
                                    Priority Status
                                </label>
                                <treeselect 
                                    v-model="lead.priority_status_id" 
                                    :options="priorityStatusList"
                                    placeholder="Select Priority Status" 
                                    class="treeselect-custom"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-user-check me-1"></i>
                                    Client Status
                                    <span class="text-danger">*</span>
                                </label>
                                <treeselect 
                                    v-model="lead.client_status_id" 
                                    :options="clientStatusList"
                                    placeholder="Select Client Status" 
                                    class="treeselect-custom"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-news text-primary me-1"></i>
                                    Type
                                    <!-- <span class="text-danger">*</span> -->
                                </label>
                                <treeselect 
                                    v-model="lead.news_letter_ids" 
                                    :options="newLetterGroupList"
                                    placeholder="Select Newsletter" 
                                    class="treeselect-custom"
                                    :multiple="true"
                                    :close-on-select="false"
                                    :clearable="true"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-source me-1"></i>
                                    Source
                                </label>
                                <input 
                                    type="text" 
                                    v-model="lead.source" 
                                    placeholder="Enter source (e.g., Website, Referral)" 
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Key Contact Information Section -->
                <div class="form-section mb-4">
                    <div class="section-header mb-3">
                        <i class="bx bx-user-circle text-primary me-2"></i>
                        <span class="fw-semibold">Key Contact Information</span>
                    </div>
                    
                    <div class="row g-3">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-user me-1"></i>
                                    Contact Person Name
                                </label>
                                <input 
                                    type="text" 
                                    v-model="lead.address_book.contact_person_name" 
                                    placeholder="Enter contact person name"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-envelope me-1"></i>
                                    Email Address
                                    <span class="text-danger">*</span>
                                </label>
                                <input 
                                    type="email" 
                                    v-model="lead.address_book.contact_person_email" 
                                    placeholder="Enter email address"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-buildings me-1"></i>
                                    Department
                                </label>
                                <input 
                                    type="text" 
                                    v-model="lead.address_book.department" 
                                    placeholder="Enter department"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-briefcase me-1"></i>
                                    Designation
                                </label>
                                <input 
                                    type="text" 
                                    v-model="lead.address_book.designation" 
                                    placeholder="Enter designation"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <!-- Phone Number with + and space validation -->
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-phone me-1"></i>
                                    Phone Number
                                </label>
                                <input 
                                    type="tel" 
                                    v-model="lead.address_book.phone" 
                                    placeholder="+880 1234567890"
                                    class="form-control form-control-modern"
                                    @input="validatePhoneNumber('phone')"
                                />
                                <!-- <small class="text-muted form-hint">Format: +880 1234567890 (Country code with + and space)</small> -->
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bx-phone-call me-1"></i>
                                    Alternative Phone
                                </label>
                                <input 
                                    type="tel" 
                                    v-model="lead.address_book.phone2" 
                                    placeholder="+880 0987654321"
                                    class="form-control form-control-modern"
                                    @input="validatePhoneNumber('phone2')"
                                />
                                <!-- <small class="text-muted form-hint">Format: +880 0987654321 (Country code with + and space)</small> -->
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Social Media Links Section -->
                <div class="form-section mb-4">
                    <div class="section-header mb-3">
                        <i class="bx bx-share-alt text-primary me-2"></i>
                        <span class="fw-semibold">Social Media Links</span>
                    </div>
                    
                    <div class="row g-3">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bxl-facebook-circle me-1 text-primary"></i>
                                    Facebook
                                </label>
                                <input 
                                    type="url" 
                                    v-model="lead.address_book.contact_person_social_links.facebook"
                                    placeholder="https://facebook.com/username"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bxl-linkedin-square me-1 text-info"></i>
                                    LinkedIn
                                </label>
                                <input 
                                    type="url" 
                                    v-model="lead.address_book.contact_person_social_links.linkedin"
                                    placeholder="https://linkedin.com/in/username"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bxl-twitter me-1 text-info"></i>
                                    Twitter
                                </label>
                                <input 
                                    type="url" 
                                    v-model="lead.address_book.contact_person_social_links.twitter"
                                    placeholder="https://twitter.com/username"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="bx bxl-pinterest-alt me-1 text-danger"></i>
                                    Pinterest
                                </label>
                                <input 
                                    type="url" 
                                    v-model="lead.address_book.contact_person_social_links.pinterest"
                                    placeholder="https://pinterest.com/username"
                                    class="form-control form-control-modern"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Form Actions -->
                <div class="form-actions mt-4 pt-3 border-top">
                    <div class="d-flex justify-content-end gap-2">
                        <button 
                            type="button" 
                            class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-3" 
                            @click="$refs.leadAddOrUpdateModal.hide()"
                        >
                            <i class="bx bx-x me-1"></i> Cancel
                        </button>
                        <button 
                            type="button" 
                            class="btn btn-gradient-primary btn-sm px-4 py-2 rounded-3" 
                            v-if="lead.id"
                            @click="updatedData()"
                        >
                            <i class="bx bx-save me-1"></i> Update Lead
                        </button>
                        <button 
                            type="button" 
                            class="btn btn-gradient-primary btn-sm px-4 py-2 rounded-3" 
                            v-else
                            @click="storeData()"
                        >
                            <i class="bx bx-plus-circle me-1"></i> Create Lead
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </b-modal>
</template>

<script>
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'

export default {
    name: 'AddOrUpdateLead',
    metaInfo: {
        titleTemplate: '%s | Add Or Update Lead'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            lead: {
                id: '',
                lead_type: 'company',
                company_name: '',
                first_name: '',
                last_name: '',
                company_type_id: null,
                website: '',
                priority_status_id: null,
                client_status_id: null,
                news_letter_ids: [], 
                source: null,
                address_book: {
                    contact_person_name: '',
                    contact_person_email: '',
                    department: '',
                    designation: '',
                    phone: '',
                    phone2: '',
                    contact_person_social_links: {
                        facebook: '',
                        linkedin: '',
                        twitter: '',
                        pinterest: '',
                        youtube: '',
                    },
                }
            },
            list: {
                lead_types: [
                    { id: 'company', label: 'Company' },
                    { id: 'individual', label: 'Individual' },
                ]
            },
            newLetterGroupList: []
        }
    },
    computed: {
        companyTypes: function () {
            return this.dropdownList.companyTypes
        },
        priorityStatusList: function () {
            const priorityStatuses = this.getStatuseByGroupCode('priority_statuses')
            if (priorityStatuses && priorityStatuses.length) {
                return priorityStatuses.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        },
        clientStatusList: function () {
            const clientStatuses = this.getStatuseByGroupCode('client_statuses')
            if (clientStatuses && clientStatuses.length) {
                return clientStatuses.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        }
    },
    mounted: function () {
        this.fetchNewsLetterGroupList();
    },
    created: function () {
        this.setup_urls();
    },
    methods: {
        // Phone number validation with + and space
        validatePhoneNumber(field) {
            let value = this.lead.address_book[field];
            if (value) {
                // Allow only +, numbers, and space
                let cleaned = value.replace(/[^+\d\s]/g, '');
                
                // Ensure + is only at the beginning if present
                if (cleaned.includes('+')) {
                    const plusIndex = cleaned.indexOf('+');
                    if (plusIndex !== 0) {
                        cleaned = '+' + cleaned.replace(/\+/g, '');
                    }
                }
                
                // Remove multiple spaces
                cleaned = cleaned.replace(/\s+/g, ' ');
                
                this.lead.address_book[field] = cleaned;
            }
        },

        fetchNewsLetterGroupList: async function() {
            let ref = this;
            let jq = ref.jq();
            
            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_news_letter_group_list'));
                if (res.data && res.data.campaigns) {
                    this.newLetterGroupList = res.data.campaigns;
                }
            } catch (error) {
                console.error('Error fetching campaign list:', error);
                this.newLetterGroupList = [];
            }
        },
        
        resetData() {
            this.lead = {
                id: '',
                lead_type: 'company',
                company_name: '',
                first_name: '',
                last_name: '',
                active: null,
                company_type_id: null,
                website: '',
                priority_status_id: null,
                client_status_id: null,
                news_letter_id: null,
                source: null,
                address_book: {
                    contact_person_name: '',
                    contact_person_email: '',
                    department: '',
                    designation: '',
                    phone: '',
                    phone2: '',
                    contact_person_social_links: {
                        facebook: '',
                        linkedin: '',
                        twitter: '',
                        pinterest: '',
                        youtube: '',
                    },
                }
            }
        },
        
        addLeadAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
        },
        
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },

        editData(item) {
            let editItem = JSON.parse(JSON.stringify(item));
            if (editItem.company_type_id) {
                editItem.lead_type = 'company';
            } else {
                editItem.lead_type = 'individual';
            }
            if (!editItem.address_book) {
                editItem.address_book = {
                    contact_person_name: '',
                    contact_person_email: '',
                    department: '',
                    designation: '',
                    phone: '',
                    phone2: '',
                    contact_person_social_links: {
                        facebook: '',
                        linkedin: '',
                        twitter: '',
                        pinterest: ''
                    }
                };
            } 
            
            if (editItem.news_letter_ids) {
                if (typeof editItem.news_letter_ids === 'string') {
                    editItem.news_letter_ids = editItem.news_letter_ids.split(',').map(id => {
                        return parseInt(id.trim());
                    }).filter(id => !isNaN(id));
                }
                else if (Array.isArray(editItem.news_letter_ids)) {
                    editItem.news_letter_ids = editItem.news_letter_ids.map(id => {
                        return typeof id === 'number' ? id : parseInt(id);
                    }).filter(id => !isNaN(id));
                }
            } else {
                editItem.news_letter_ids = [];
            }
            this.addLeadAddOrUpdateModal();
            this.lead = editItem;
        },
        
        storeData: async function () {
            let ref = this;
            let jq = ref.jq();

            const postData = JSON.parse(JSON.stringify(this.lead));
            if (postData.news_letter_ids && postData.news_letter_ids.length) {
                postData.news_letter_ids = postData.news_letter_ids.join(',');
            } else {
                postData.news_letter_ids = '';
            }

            ref.wait_me('#lead-form');

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/import_emp_to_leads'), postData);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

                this.getListData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('#lead-form', 'hide');
            }
        },
        
        updatedData: async function () {
            let ref = this;
            let jq = ref.jq();

            const postData = JSON.parse(JSON.stringify(this.lead));
            if (postData.news_letter_ids && postData.news_letter_ids.length) {
                postData.news_letter_ids = postData.news_letter_ids.join(',');
            } else {
                postData.news_letter_ids = '';
            }

            ref.wait_me('#lead-form');

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_data'), postData);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getListData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('#lead-form', 'hide');
            }
        },
        
        getListData: function () {
            this.$emit('getListData')
        }
    }
}
</script>

<style scoped>
/* Modal Styling */
.lead-modal :deep(.modal-content) {
    border-radius: 20px;
    border: none;
    overflow: hidden;
    background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
}

.lead-modal :deep(.modal-header) {
    border-bottom: 1px solid #eef2f6;
    padding: 1.25rem 1.5rem;
    background: white;
}

.lead-modal :deep(.modal-body) {
    padding: 1.5rem;
    max-height: 70vh;
    overflow-y: auto;
}

.lead-modal :deep(.modal-body::-webkit-scrollbar) {
    width: 6px;
}

.lead-modal :deep(.modal-body::-webkit-scrollbar-track) {
    background: #f1f1f1;
    border-radius: 10px;
}

.lead-modal :deep(.modal-body::-webkit-scrollbar-thumb) {
    background: #cbd5e1;
    border-radius: 10px;
}

/* Modal Icon */
.modal-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Form Sections */
.form-section {
    background: white;
    border-radius: 16px;
    padding: 1rem;
    border: 1px solid #eef2f6;
    transition: all 0.2s ease;
}

.form-section:hover {
    border-color: #e0e7ff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.section-header {
    font-size: 0.9rem;
    color: #1e293b;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #eef2f6;
    display: flex;
    align-items: center;
}

.section-header i {
    font-size: 1.1rem;
}

/* Form Labels */
.form-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: #334155;
    margin-bottom: 0.4rem;
    display: block;
    letter-spacing: 0.3px;
}

.form-label i {
    font-size: 0.8rem;
}

/* Form Controls */
.form-control-modern {
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 0.6rem 0.9rem;
    font-size: 0.85rem;
    transition: all 0.2s ease;
    background: #ffffff;
    width: 100%;
}

.form-control-modern:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    outline: none;
}

.form-control-modern:hover:not(:focus) {
    border-color: #cbd5e1;
}

/* Form Hint */
.form-hint {
    font-size: 0.65rem;
    color: #94a3b8;
    margin-top: 0.3rem;
    display: block;
}

/* Treeselect Customization */
:deep(.treeselect-custom .vue-treeselect__control) {
    border-radius: 10px;
    border-color: #e2e8f0;
    min-height: 42px;
    background: #ffffff;
    transition: all 0.2s ease;
}

:deep(.treeselect-custom .vue-treeselect__control:hover) {
    border-color: #cbd5e0;
}

:deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

:deep(.vue-treeselect__placeholder) {
    color: #94a3b8;
    font-size: 0.85rem;
}

:deep(.vue-treeselect__single-value) {
    font-size: 0.85rem;
}

/* Buttons */
.btn {
    font-weight: 500;
    transition: all 0.2s ease;
    font-size: 0.8rem;
    border-radius: 10px !important;
}

.btn-sm {
    padding: 0.45rem 1rem;
}

.btn-gradient-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
}

.btn-gradient-primary:hover {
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
    transform: translateY(-1px);
}

/* Form Actions */
.form-actions {
    background: white;
    border-radius: 12px;
}

/* Responsive */
@media (max-width: 768px) {
    .lead-modal :deep(.modal-body) {
        padding: 1rem;
    }
    
    .form-section {
        padding: 0.75rem;
    }
    
    .btn-sm {
        padding: 0.4rem 0.8rem;
    }
}

/* Animation */
@keyframes fadeSlideIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.form-section {
    animation: fadeSlideIn 0.3s ease-out;
}

.form-section:nth-child(1) { animation-delay: 0s; }
.form-section:nth-child(2) { animation-delay: 0.05s; }
.form-section:nth-child(3) { animation-delay: 0.1s; }
</style>