<template>
    <section class="lead-details-modern wait_me">
        <main-layout>
            <div class="container-fluid px-4">
                <!-- Modern Breadcrumb -->
                <div class="row mb-4">
                    <div class="col-12">
                        <div class="breadcrumb-modern">
                            <router-link to="/dashboard" class="breadcrumb-link">
                                <i class="bx bx-home-alt"></i> Dashboard
                            </router-link>
                            <i class="bx bx-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-current">CRM</span>
                            <i class="bx bx-chevron-right breadcrumb-sep"></i>
                            <router-link to="/crm/lead/list" class="breadcrumb-link">Leads</router-link>
                            <i class="bx bx-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-active">Lead Details</span>
                        </div>
                    </div>
                </div>

                <!-- Back Button -->
                <div class="row mb-3">
                    <div class="col-12">
                        <router-link to="/crm/lead/list" class="btn-back">
                            <i class="bx bx-arrow-back"></i> Back to List
                        </router-link>
                    </div>
                </div>

                <div class="row g-4" v-if="leadDetails">
                    <!-- Left Column -->
                    <div class="col-xl-4 col-lg-12">
                        <!-- Lead Information Card -->
                        <div class="modern-card mb-4">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon primary">
                                        <i class="bx bx-info-circle"></i>
                                    </div>
                                    <h5 class="mb-0">Lead Information</h5>
                                </div>
                                <button class="btn-edit" @click="editLeadInfoOnly(leadDetails)">
                                    <i class="bx bx-edit"></i> Edit
                                </button>
                            </div>
                            <div class="modern-card-body">
                                <div class="info-grid">
                                    <div class="info-row" v-if="leadDetails.company_name">
                                        <div class="info-label">
                                            <i class="bx bx-building"></i> Lead Name
                                        </div>
                                        <div class="info-value">{{ leadDetails.company_name }}</div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.company_type">
                                        <div class="info-label">
                                            <i class="bx bx-category"></i> Company Type
                                        </div>
                                        <div class="info-value">{{ leadDetails.company_type.name }}</div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.priority_status">
                                        <div class="info-label">
                                            <i class="bx bx-flag"></i> Priority Status
                                        </div>
                                        <div class="info-value">
                                            <span :class="['badge-modern', `badge-priority-${leadDetails.priority_status.color_name}`]">
                                                {{ leadDetails.priority_status.name }}
                                            </span>
                                        </div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.client_status">
                                        <div class="info-label">
                                            <i class="bx bx-user-check"></i> Client Status
                                        </div>
                                        <div class="info-value">
                                            <span :class="['badge-modern', `badge-client-${leadDetails.client_status.color_name}`]">
                                                {{ leadDetails.client_status.name }}
                                            </span>
                                        </div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.website">
                                        <div class="info-label">
                                            <i class="bx bx-globe"></i> Website
                                        </div>
                                        <div class="info-value">
                                            <a :href="leadDetails.website" target="_blank" class="link-website">
                                                {{ leadDetails.website }} <i class="bx bx-link-external"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Primary Contact Card -->
                        <div class="modern-card mb-4" v-if="leadDetails.address_book">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon primary">
                                        <i class="bx bx-user-circle"></i>
                                    </div>
                                    <h5 class="mb-0">Primary Contact</h5>
                                </div>
                                <button class="btn-edit" @click="editLeadKeyContact(leadDetails.address_book)">
                                    <i class="bx bx-edit"></i> Edit
                                </button>
                            </div>
                            <div class="modern-card-body">
                                <div class="info-grid">
                                    <div class="info-row" v-if="leadDetails.address_book.contact_person_name">
                                        <div class="info-label">
                                            <i class="bx bx-user"></i> Full Name
                                        </div>
                                        <div class="info-value">{{ leadDetails.address_book.contact_person_name }}</div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.address_book.contact_person_email">
                                        <div class="info-label">
                                            <i class="bx bx-envelope"></i> Email
                                        </div>
                                        <div class="info-value">
                                            <a :href="'mailto:' + leadDetails.address_book.contact_person_email" class="link-email">
                                                {{ leadDetails.address_book.contact_person_email }}
                                            </a>
                                        </div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.address_book.designation">
                                        <div class="info-label">
                                            <i class="bx bx-briefcase"></i> Designation
                                        </div>
                                        <div class="info-value">{{ leadDetails.address_book.designation }}</div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.address_book.department">
                                        <div class="info-label">
                                            <i class="bx bx-buildings"></i> Department
                                        </div>
                                        <div class="info-value">{{ leadDetails.address_book.department }}</div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.address_book.phone">
                                        <div class="info-label">
                                            <i class="bx bx-phone"></i> Phone
                                        </div>
                                        <div class="info-value">
                                            <div class="phone-wrapper">
                                                <a :href="'tel:' + leadDetails.address_book.phone" class="link-phone">
                                                    <i class="bx bx-phone-call"></i> {{ leadDetails.address_book.phone }}
                                                </a>
                                                <button class="btn-copy" @click="copyToClipboard(leadDetails.address_book.phone)">
                                                    <i class="bx bx-copy"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="info-row" v-if="leadDetails.address_book.phone2">
                                        <div class="info-label">
                                            <i class="bx bx-phone-call"></i> Alt Phone
                                        </div>
                                        <div class="info-value">
                                            <div class="phone-wrapper">
                                                <a :href="'tel:' + leadDetails.address_book.phone2" class="link-phone">
                                                    <i class="bx bx-phone-call"></i> {{ leadDetails.address_book.phone2 }}
                                                </a>
                                                <button class="btn-copy" @click="copyToClipboard(leadDetails.address_book.phone2)">
                                                    <i class="bx bx-copy"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Social Links -->
                                <div class="social-section" v-if="leadDetails.address_book.contact_person_social_links">
                                    <div class="social-label">Social Profiles</div>
                                    <div class="social-icons">
                                        <a :href="leadDetails.address_book.contact_person_social_links.facebook" 
                                           v-if="leadDetails.address_book.contact_person_social_links.facebook"
                                           target="_blank" class="social-icon fb">
                                            <i class="bx bxl-facebook"></i>
                                        </a>
                                        <a :href="leadDetails.address_book.contact_person_social_links.twitter" 
                                           v-if="leadDetails.address_book.contact_person_social_links.twitter"
                                           target="_blank" class="social-icon twitter">
                                            <i class="bx bxl-twitter"></i>
                                        </a>
                                        <a :href="leadDetails.address_book.contact_person_social_links.linkedin" 
                                           v-if="leadDetails.address_book.contact_person_social_links.linkedin"
                                           target="_blank" class="social-icon linkedin">
                                            <i class="bx bxl-linkedin"></i>
                                        </a>
                                        <a :href="leadDetails.address_book.contact_person_social_links.pinterest" 
                                           v-if="leadDetails.address_book.contact_person_social_links.pinterest"
                                           target="_blank" class="social-icon pinterest">
                                            <i class="bx bxl-pinterest"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Other Contacts Card -->
                        <div class="modern-card mb-4">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon primary">
                                        <i class="bx bx-group"></i>
                                    </div>
                                    <h5 class="mb-0">Other Contacts</h5>
                                </div>
                                <button class="btn-add" @click="openAddOrUpdateLeadKeyContactModal()">
                                    <i class="bx bx-plus"></i> Add Contact
                                </button>
                            </div>
                            <div class="modern-card-body p-0" v-if="leadDetails.address_books && leadDetails.address_books.length">
                                <div class="contact-list-modern">
                                    <div v-for="(item, index) in leadDetails.address_books" :key="index" class="contact-item">
                                        <div class="contact-number">{{ index + 1 }}</div>
                                        <div class="contact-details">
                                            <div class="contact-name" v-if="item.contact_person_name">
                                                <i class="bx bx-user"></i> {{ item.contact_person_name }}
                                            </div>
                                            <div class="contact-email" v-if="item.contact_person_email">
                                                <i class="bx bx-envelope"></i> {{ item.contact_person_email }}
                                            </div>
                                            <div class="contact-phone" v-if="item.phone">
                                                <i class="bx bx-phone"></i> 
                                                <a :href="'tel:' + item.phone">{{ item.phone }}</a>
                                            </div>
                                        </div>
                                        <div class="contact-actions">
                                            <button class="btn-icon" @click="editLeadKeyContact(item)">
                                                <i class="bx bx-edit text-primary"></i>
                                            </button>
                                            <button class="btn-icon" @click="deleteLeadKeyContact(item)">
                                                <i class="bx bx-trash text-danger"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="empty-state" v-else>
                                <i class="bx bx-user-x"></i>
                                <p>No additional contacts</p>
                            </div>
                        </div>

                        <!-- Newsletter Card -->
                        <div class="modern-card mb-4">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon primary">
                                        <i class="bx bx-news"></i>
                                    </div>
                                    <h5 class="mb-0">Newsletter Groups</h5>
                                </div>
                            </div>
                            <div class="modern-card-body">
                                <treeselect 
                                    v-model="newsletter_group_name" 
                                    :options="newsletterGroupList"
                                    placeholder="Select newsletter groups" 
                                    :multiple="true"
                                    class="treeselect-custom"
                                />
                                <button class="btn-update w-100 mt-3" @click="updateNewsletterGroup()">
                                    <i class="bx bx-save"></i> Update Groups
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column -->
                    <div class="col-xl-8 col-lg-12">
                        <!-- Status Card -->
                        <div class="modern-card mb-4">
                            <div class="modern-card-body">
                                <div class="status-header">
                                    <i class="bx bx-trending-up"></i>
                                    <span>Lead Status</span>
                                </div>
                                <div class="status-badge-large" :class="getLeadStatusClass(leadDetails.client_status ? leadDetails.client_status.name : 'New')">
                                    <i class="bx bx-circle"></i>
                                    {{ leadDetails.client_status ? leadDetails.client_status.name : 'New' }}
                                </div>

                                <!-- Verification Section -->
                                <div class="verification-box" v-if="leadDetails.client_status && leadDetails.client_status.name == 'New'">
                                    <h6>Verification Status</h6>
                                    <div class="checkbox-group">
                                        <label class="checkbox-modern">
                                            <input type="checkbox" v-model="leadFlags.phone_verified">
                                            <span><i class="bx bx-phone"></i> Phone Verified</span>
                                        </label>
                                        <label class="checkbox-modern">
                                            <input type="checkbox" v-model="leadFlags.email_verified">
                                            <span><i class="bx bx-envelope"></i> Email Verified</span>
                                        </label>
                                        <label class="checkbox-modern">
                                            <input type="checkbox" v-model="leadFlags.sales_eligible">
                                            <span><i class="bx bx-check-shield"></i> Sales Eligible</span>
                                        </label>
                                    </div>
                                    <div class="action-row">
                                        <select v-model="leadFlags.lead_status" class="select-modern">
                                            <option value="Qualified">Qualified</option>
                                            <option value="Disqualified">Disqualified</option>
                                        </select>
                                        <button class="btn-save" @click="saveLeadStatus" :disabled="saving">
                                            <i class="bx bx-save"></i> {{ saving ? 'Saving...' : 'Save Status' }}
                                        </button>
                                    </div>
                                </div>

                                <!-- Progress Section -->
                                <div class="progress-box" v-if="statusList.includes(leadDetails.client_status.name)">
                                    <h6>Progress Tracking</h6>
                                    <div class="progress-row">
                                        <treeselect v-model="progress.lead_status" :options="progressStatusList" placeholder="Select status" class="treeselect-custom" />
                                        <input type="text" v-model="progress.remarks" class="input-modern" placeholder="Add remarks...">
                                        <button class="btn-outline" @click="saveProgressStatus" :disabled="savingProgress">
                                            <i class="bx bx-save"></i> Save
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Account Manager Card -->
                        <div class="modern-card mb-4" v-if="leadDetails.client_status && leadDetails.client_status.name == 'Qualified'">
                            <div class="modern-card-body">
                                <div class="manager-row">
                                    <div class="manager-info">
                                        <i class="bx bx-user-circle"></i>
                                        <div>
                                            <span>Account Manager</span>
                                            <h6 v-if="leadDetails.account_manager && leadDetails.account_manager.employee">
                                                {{ leadDetails.account_manager.employee.first_name }} {{ leadDetails.account_manager.employee.last_name }}
                                                <router-link :to="`/hr/employees/details/${hash_id(leadDetails.account_manager.employee.id)}`" 
                                                             class="employee-badge" target="_blank">
                                                    {{ leadDetails.account_manager.employee.employee_code }}
                                                </router-link>
                                            </h6>
                                            <span v-else class="text-muted">No account manager assigned</span>
                                        </div>
                                    </div>
                                    <button v-if="leadDetails.account_manager" class="btn-outline" @click="editAssignAccountManagerModal(leadDetails)">
                                        <i class="bx bx-edit"></i> Change
                                    </button>
                                    <button v-else class="btn-primary" @click="openAssignAccountManagerModal()">
                                        <i class="bx bx-user-plus"></i> Assign Manager
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Activity Logs -->
                        <div class="modern-card mb-4" v-if="leadAllStatus && leadAllStatus.length">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon info">
                                        <i class="bx bx-stopwatch"></i>
                                    </div>
                                    <h5 class="mb-0">Activity Logs</h5>
                                </div>
                            </div>
                            <div class="modern-card-body p-0">
                                <div class="table-modern">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th width="60">SL</th>
                                                <th>Status</th>
                                                <th>Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(item, index) in leadAllStatus" :key="index" v-if="item.client_status_id">
                                                <td>{{ index + 1 }}</td>
                                                <td><span class="badge-light">{{ item.status ? item.status.name : '—' }}</span></td>
                                                <td>{{ item.remarks || '—' }}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <!-- Lead Remarks -->
                        <div class="mb-4">
                            <lead-remarks :lead_id="leadDetails.id" ref="leadRemarksComponent"/>
                        </div>

                        <!-- Products Card -->
                        <div class="modern-card mb-4">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon primary">
                                        <i class="bx bx-package"></i>
                                    </div>
                                    <h5 class="mb-0">Products & Services</h5>
                                </div>
                                <button class="btn-add" @click="openAddOrUpdateLeadProductModal()">
                                    <i class="bx bx-plus"></i> Add Product
                                </button>
                            </div>
                            <div class="modern-card-body p-0" v-if="leadDetails.lead_products && leadDetails.lead_products.length">
                                <div class="table-modern">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th width="60">SL</th>
                                                <th>Service</th>
                                                <th>Offer Status</th>
                                                <th width="100">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(item, index) in leadDetails.lead_products" :key="index">
                                                <td>{{ index + 1 }}</td>
                                                <td>{{ item.service ? item.service.name : '—' }}</td>
                                                <td>
                                                    <span :class="['badge-status', `status-${item.status ? item.status.color_name : 'secondary'}`]">
                                                        {{ item.status ? item.status.name : '—' }}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button class="btn-icon" @click="editLeadProuctData(item)">
                                                        <i class="bx bx-edit text-primary"></i>
                                                    </button>
                                                    <button class="btn-icon" @click="deleteLeadProduct(item)">
                                                        <i class="bx bx-trash text-danger"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="empty-state" v-else>
                                <i class="bx bx-package"></i>
                                <p>No products added yet</p>
                            </div>
                        </div>

                        <!-- Email Settings Card -->
                        <div class="modern-card mb-4">
                            <div class="modern-card-header">
                                <div class="header-left">
                                    <div class="header-icon primary">
                                        <i class="bx bx-envelope"></i>
                                    </div>
                                    <h5 class="mb-0">Email Settings</h5>
                                </div>
                                <button class="btn-add" @click="openAddOrUpdateLeadEmailSettingModal()">
                                    <i class="bx bx-plus"></i> Add Email
                                </button>
                            </div>
                            <div class="modern-card-body p-0" v-if="leadDetails.lead_emails && leadDetails.lead_emails.length">
                                <div class="table-modern">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th width="60">SL</th>
                                                <th>Email</th>
                                                <th>Invoicing</th>
                                                <th>Administrative</th>
                                                <th width="100">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(item, index) in leadDetails.lead_emails" :key="index">
                                                <td>{{ index + 1 }}</td>
                                                <td>{{ item.email }}</td>
                                                <td class="text-center">
                                                    <label class="checkbox-simple">
                                                        <input type="checkbox" v-model="item.invoicing" @change="updateEmailSettingStatus(item, 'invoicing')">
                                                        <span>Yes</span>
                                                    </label>
                                                </td>
                                                <td class="text-center">
                                                    <label class="checkbox-simple">
                                                        <input type="checkbox" v-model="item.administrative" @change="updateEmailSettingStatus(item, 'administrative')">
                                                        <span>Yes</span>
                                                    </label>
                                                </td>
                                                <td>
                                                    <button class="btn-icon" @click="editLeadEmailSettingData(item)">
                                                        <i class="bx bx-edit text-primary"></i>
                                                    </button>
                                                    <button class="btn-icon" @click="deleteLeadEmailSetting(item)">
                                                        <i class="bx bx-trash text-danger"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="empty-state" v-else>
                                <i class="bx bx-envelope"></i>
                                <p>No email settings configured</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Components -->
            <update-only-lead-info ref="updateOnlyLeadInfoComponent" v-on:reloadRelatedData="reloadRelatedData"/>
            <add-or-update-lead-key-contact ref="addOrUpdateLeadKeyContactComponent" v-on:reloadRelatedData="reloadRelatedData"/>
            <add-or-update-lead-product ref="addOrUpdateLeadProductComponent" v-on:reloadRelatedData="reloadRelatedData"/>
            <assign-account-manager ref="assignAccountManagerComponent" v-on:reloadRelatedData="reloadRelatedData"/>
            <add-or-update-lead-email-setting ref="addOrUpdateLeadEmailSettingComponent" v-on:reloadRelatedData="reloadRelatedData"/>

        </main-layout>
    </section>
</template>

<script>
import { BFormRadioGroup } from 'bootstrap-vue'
import MainLayout from '../../Partials/MainLayout.vue';
import Swal from 'sweetalert2'
import LeadRemarks from './LeadRemarks.vue';
import AddOrUpdateLeadProduct from './AddOrUpdateLeadProduct.vue';
import AddOrUpdateLeadKeyContact from './AddOrUpdateLeadKeyContact.vue';
import UpdateOnlyLeadInfo from './UpdateOnlyLeadInfo.vue';
import AssignAccountManager from './AssignAccountManager.vue';
import AddOrUpdateLeadEmailSetting from './AddOrUpdateLeadEmailSetting.vue';
import Treeselect from '@riophae/vue-treeselect'

export default {
    name: 'LeadDetails',
    metaInfo: {
        titleTemplate: '%s | Lead Details'
    },
    props: [],
    components: {
        MainLayout,
        LeadRemarks,
        AddOrUpdateLeadProduct,
        AddOrUpdateLeadKeyContact,
        UpdateOnlyLeadInfo,
        AssignAccountManager,
        AddOrUpdateLeadEmailSetting,
        BFormRadioGroup,
        Treeselect
    },
    data() {
        return {
            showUploadComponent: false,
            leadDetails: {},
            newsletter_group: [],
            newsletter_group_name:[],
            leadEmailSetting: {
                lead_id: '',
                email_type: '',
                email: '',
            },
            leadEmailSettingsOptions: [
                { value: 'invoicing', text: 'Invoicing' },
                { value: 'administrative', text: 'Administrative' },
            ],
            saving: false,
            leadFlags: {
                phone_verified: false,
                email_verified: false,
                sales_eligible: false,
                lead_status: 'Qualified'
            },
            progressStatusOptions: ['Discussion', 'Opportunity', 'Contracted', 'Customer', 'Lost'],
            progressStatusOptions2: [
                { id: 'Discussion', name: 'Discussion' },
                { id: 'Opportunity', name: 'Opportunity' },
                { id: 'Contracted', name: 'Contracted' },
                { id: 'Customer', name: 'Customer' },
                { id: 'Lost', name: 'Lost' },
            ],
            statusList: ['Assigned', 'Discussion', 'Opportunity', 'Contracted', 'Customer', 'Lost'],
            progress: {
                lead_status: 'Assigned',
                remarks: '',
            },
            savingProgress: false,
            leadAllStatus: []
        }
    },
    computed: {
        newsletterGroupList: function () {
            const newsletter_group_lists = this.newsletter_group
            if (newsletter_group_lists && newsletter_group_lists.length) {
                return newsletter_group_lists.map(item => {
                    return {
                        id: item.id,
                        label: item.group_name,
                    }
                })
            } else {
                return []
            }
        },
        progressStatusList: function () {
            const status_lists = this.progressStatusOptions2
            if (status_lists && status_lists.length) {
                return status_lists.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        },
        computedLeadStatus() {
            const { phone_verified, email_verified, sales_eligible } = this.leadFlags;
            const anyTouched = [phone_verified, email_verified, sales_eligible].some(v => v === true) ||
                              [phone_verified, email_verified, sales_eligible].some(v => v === false);
            if (phone_verified && email_verified && sales_eligible) return 'Qualified';
            if (anyTouched && (!phone_verified || !email_verified || !sales_eligible)) return 'Disqualified';
            return 'New';
        },
    },
    methods: {
        copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Copied!',
                    text: 'Phone number copied to clipboard',
                    showConfirmButton: false,
                    timer: 1500
                });
            });
        },
        getLeadStatusClass(status) {
            const classes = {
                'New': 'status-new',
                'Qualified': 'status-qualified',
                'Disqualified': 'status-disqualified',
                'Discussion': 'status-discussion',
                'Opportunity': 'status-opportunity',
                'Contracted': 'status-contracted',
                'Customer': 'status-customer',
                'Lost': 'status-lost'
            };
            return classes[status] || 'status-default';
        },

        async saveLeadStatus() {
            const ref = this;
            const jq = ref.jq ? ref.jq() : window.$;
            const url = ref.apiUrl('api/v1/client/ajax/lead_update_status');

            const payload = {
                lead_id: ref.leadDetails && ref.leadDetails.id,
                phone_verified: ref.leadFlags.phone_verified ? 1 : 0,
                email_verified: ref.leadFlags.email_verified ? 1 : 0,
                sales_eligible: ref.leadFlags.sales_eligible ? 1 : 0,
                lead_status: ref.leadFlags.lead_status || 'New',
            };

            try {
                ref.saving = true;
                if (ref.wait_me) ref.wait_me('.wait-me');
                await jq.post(url, payload);
                if (ref.$set) {
                    ref.$set(ref.leadDetails, 'phone_verified', payload.phone_verified);
                    ref.$set(ref.leadDetails, 'email_verified', payload.email_verified);
                    ref.$set(ref.leadDetails, 'sales_eligible', payload.sales_eligible);
                    ref.$set(ref.leadDetails, 'lead_status', payload.lead_status);
                }
                if (ref.alert) ref.alert('Lead status updated', 'success');
                this.reloadRelatedData();
            } catch (error) {
                if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(error) : 'Save failed', 'error');
            } finally {
                ref.saving = false;
                if (ref.wait_me) ref.wait_me('.wait-me', 'hide');
            }
        },

        async saveProgressStatus() {
            const ref = this;
            const jq = ref.jq ? ref.jq() : window.$;
            const url = ref.apiUrl('api/v1/client/ajax/lead_update_progress_status');

            const payload = {
                lead_id: ref.leadDetails && ref.leadDetails.id,
                progress_status: ref.progress.lead_status,
                progress_remarks: ref.progress.remarks || '',
            };
            try {
                ref.savingProgress = true;
                if (ref.wait_me) ref.wait_me('.wait-me');
                await jq.post(url, payload);
                if (ref.$set) {
                    ref.$set(ref.leadDetails, 'progress_status', payload.progress_status);
                    ref.$set(ref.leadDetails, 'progress_remarks', payload.progress_remarks);
                }
                if (ref.alert) ref.alert('Progress status saved', 'success');
                this.reloadRelatedData();
            } catch (error) {
                if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(error) : 'Save failed', 'error');
            } finally {
                ref.savingProgress = false;
                if (ref.wait_me) ref.wait_me('.wait-me', 'hide');
            }
        },

        reloadRelatedData: async function () {
            this.getLeadById(this.leadDetails.id);
        },

        updateNewsletterGroup: async function(){
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/update_newsletter_lead_data');
            let jq = ref.jq();
            try {
                let res = await jq.post(url, { id: this.leadDetails.id, group_id: this.newsletter_group_name });
                this.getLeadById(this.leadDetails.id);
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },

        getLeadById: async function (leadId) {
            const ref = this;
            const jq = ref.jq();
            try {
                this.wait_me('.wait_me');
                const params = { id: leadId };
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_lead_by_id"), params);
                this.leadDetails = res.data.data;
                this.newsletter_group = res.data.newsletter_group;
                this.newsletter_group_name = res.data.data.lead_newsletter_group.map(item => item.newsletter_group_id);
                this.leadAllStatus = res.data.leadAllStatus;

                this.leadFlags.phone_verified = this.leadDetails.phone_verified == 1;
                this.leadFlags.email_verified = this.leadDetails.email_verified == 1;
                this.leadFlags.sales_eligible = this.leadDetails.sales_eligible == 1;
                this.leadFlags.lead_status = this.leadDetails.client_status ? this.leadDetails.client_status.name : 'New';

                if (this.leadDetails && this.leadDetails.client_status && this.leadDetails.client_status.name) {
                    ref.progress.lead_status = this.leadDetails.client_status.name;
                }
                if (res.data.leadStatus && res.data.leadStatus.remarks) {
                    ref.progress.remarks = res.data.leadStatus.remarks;
                }
                if (this.leadDetails && this.leadDetails.address_book && this.leadDetails.address_book.contact_person_social_links) {
                    if (typeof this.leadDetails.address_book.contact_person_social_links === 'string') {
                        this.leadDetails.address_book.contact_person_social_links = JSON.parse(this.leadDetails.address_book.contact_person_social_links);
                    }
                }
                if (this.leadDetails && this.leadDetails.address_books && this.leadDetails.address_books.length) {
                    this.leadDetails.address_books = this.leadDetails.address_books.map(item => {
                        if (typeof item.contact_person_social_links === 'string') {
                            item.contact_person_social_links = JSON.parse(item.contact_person_social_links);
                        }
                        return item;
                    });
                }
            } catch (error) {
                this.alert(ref.err_msg(error), 'error');
            } finally {
                this.wait_me('.wait_me', 'hide');
            }
        },

        editLeadInfoOnly(item) {
            this.$refs.updateOnlyLeadInfoComponent.editData(item);
        },
        openAddOrUpdateLeadKeyContactModal() {
            this.$refs.addOrUpdateLeadKeyContactComponent.addLeadAddOrUpdateModal(this.leadDetails);
        },
        editLeadKeyContact(item) {
            this.$refs.addOrUpdateLeadKeyContactComponent.editData(item);
        },
        openAssignAccountManagerModal() {
            this.$refs.assignAccountManagerComponent.addLeadAddOrUpdateModal(this.leadDetails);
        },
        editAssignAccountManagerModal(item) {
            this.$refs.assignAccountManagerComponent.editData(item.account_manager);
        },
        openAddOrUpdateLeadProductModal() {
            this.$refs.addOrUpdateLeadProductComponent.addLeadAddOrUpdateModal(this.leadDetails);
        },
        editLeadProuctData(item) {
            this.$refs.addOrUpdateLeadProductComponent.editData(item);
        },
        deleteLeadProduct: async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success me-2',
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
                    this.deleteLeadProductConfirmed(item);
                }
            });
        },
        deleteLeadProductConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_product_data');
            let jq = ref.jq();
            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 });
                this.reloadRelatedData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        saveEmailSettingData(email) {
            this.leadEmailSetting.lead_id = this.leadDetails.id;
            this.leadEmailSetting.email = email;
            this.$refs.addOrUpdateLeadEmailSettingComponent.saveLeadEmail(this.leadEmailSetting);
        },
        openAddOrUpdateLeadEmailSettingModal() {
            this.$refs.addOrUpdateLeadEmailSettingComponent.addLeadAddOrUpdateModal(this.leadDetails);
        },
        editLeadEmailSettingData(item) {
            this.$refs.addOrUpdateLeadEmailSettingComponent.editData(item);
        },
        deleteLeadEmailSetting: async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success me-2',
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
                    this.deleteLeadEmailSettingConfirmed(item);
                }
            });
        },
        deleteLeadEmailSettingConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_email_setting_data');
            let jq = ref.jq();
            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 });
                this.reloadRelatedData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updateEmailSettingStatus: async function (item, status) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/update_lead_email_status');
            let jq = ref.jq();
            try {
                const params = Object.assign({}, item, { status });
                let res = await jq.post(url, params);
                Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 });
                this.reloadRelatedData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        deleteLeadKeyContact: async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success me-2',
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
                    this.deleteLeadKeyContactConfirmed(item);
                }
            });
        },
        deleteLeadKeyContactConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_key_contact_data');
            let jq = ref.jq();
            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 });
                this.reloadRelatedData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
        if (this.$route.params.id) {
            this.getLeadById(this.hash_id(this.$route.params.id, false)[0]);
        }
    },
}
</script>

<style scoped>
.lead-details-modern {
    background: #f5f7fc;
    min-height: 100vh;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Breadcrumb */
.breadcrumb-modern {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 13px;
    padding: 10px 0;
}
.breadcrumb-link {
    color: #6c757d;
    text-decoration: none;
    transition: color 0.2s;
}
.breadcrumb-link:hover { color: #4f46e5; }
.breadcrumb-sep { color: #cbd5e1; font-size: 12px; }
.breadcrumb-current { color: #6c757d; }
.breadcrumb-active { color: #4f46e5; font-weight: 600; }

/* Back Button */
.btn-back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: white;
    border: 1px solid #e2e8f0;
    padding: 8px 18px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 500;
    color: #475569;
    text-decoration: none;
    transition: all 0.2s;
}
.btn-back:hover {
    background: #4f46e5;
    border-color: #4f46e5;
    color: white;
    transform: translateY(-1px);
}

/* Modern Card */
.modern-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    transition: all 0.2s;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.modern-card:hover {
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
}
.modern-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #f0f2f5;
}
.header-left { display: flex; align-items: center; gap: 10px; }
.header-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #eef2ff;
    color: #4f46e5;
}
.header-icon.primary { background: #eef2ff; color: #4f46e5; }
.header-icon.info { background: #e0f2fe; color: #0284c7; }
.modern-card-header h5 { font-size: 16px; font-weight: 600; color: #1e293b; }
.modern-card-body { padding: 20px; }

/* Buttons */
.btn-edit {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    background: transparent;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 500;
    color: #475569;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-edit:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
    color: #4f46e5;
}
.btn-add {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    background: #4f46e5;
    border: none;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 500;
    color: white;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-add:hover { background: #4338ca; transform: translateY(-1px); }
.btn-update {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 16px;
    background: #4f46e5;
    border: none;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 500;
    color: white;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-update:hover { background: #4338ca; }
.btn-save {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 20px;
    background: #10b981;
    border: none;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    color: white;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-save:hover { background: #059669; }
.btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 18px;
    background: transparent;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    color: #475569;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-outline:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
    color: #4f46e5;
}
.btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 18px;
    background: #4f46e5;
    border: none;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    color: white;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-primary:hover { background: #4338ca; }

/* Info Grid */
.info-grid { display: flex; flex-direction: column; gap: 14px; }
.info-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
}
.info-label {
    width: 110px;
    font-size: 12px;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    display: flex;
    align-items: center;
    gap: 6px;
}
.info-label i { font-size: 14px; }
.info-value { flex: 1; font-size: 14px; font-weight: 500; color: #1e293b; }

/* Phone Wrapper */
.phone-wrapper { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.link-phone, .link-email {
    color: #4f46e5;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.link-phone:hover, .link-email:hover { text-decoration: underline; }
.link-website { color: #4f46e5; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; }
.btn-copy {
    background: transparent;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    padding: 4px;
    border-radius: 6px;
    transition: all 0.2s;
}
.btn-copy:hover { background: #f1f5f9; color: #4f46e5; }

/* Badges */
.badge-modern {
    display: inline-flex;
    align-items: center;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
}
.badge-priority-high { background: #fee2e2; color: #dc2626; }
.badge-priority-medium { background: #fef3c7; color: #d97706; }
.badge-priority-low { background: #dcfce7; color: #10b981; }
.badge-client-qualified { background: #dcfce7; color: #166534; }
.badge-client-disqualified { background: #fee2e2; color: #991b1b; }
.badge-client-new { background: #e0e7ff; color: #3730a3; }

/* Status Badge Large */
.status-badge-large {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 24px;
    border-radius: 40px;
    font-size: 14px;
    font-weight: 600;
    margin: 10px 0;
}
.status-new { background: #e0e7ff; color: #3730a3; }
.status-qualified { background: #dcfce7; color: #166534; }
.status-disqualified { background: #fee2e2; color: #991b1b; }
.status-discussion { background: #fef3c7; color: #92400e; }
.status-opportunity { background: #e0e7ff; color: #3730a3; }
.status-contracted { background: #dcfce7; color: #166534; }
.status-customer { background: #d1fae5; color: #065f46; }
.status-lost { background: #f1f5f9; color: #475569; }
.status-default { background: #f1f5f9; color: #475569; }

/* Contact List */
.contact-list-modern { display: flex; flex-direction: column; }
.contact-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px 20px;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.2s;
}
.contact-item:hover { background: #f8fafc; }
.contact-number {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #4f46e5, #7c3aed);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 600;
}
.contact-details { flex: 1; }
.contact-details div { font-size: 13px; margin-bottom: 2px; }
.contact-details i { width: 20px; color: #94a3b8; }
.contact-actions { display: flex; gap: 5px; }

/* Social Section */
.social-section { margin-top: 20px; padding-top: 15px; border-top: 1px solid #f1f5f9; }
.social-label { font-size: 12px; color: #94a3b8; margin-bottom: 10px; }
.social-icons { display: flex; gap: 10px; }
.social-icon {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    color: white;
}
.social-icon.fb { background: #1877f2; }
.social-icon.twitter { background: #1da1f2; }
.social-icon.linkedin { background: #0077b5; }
.social-icon.pinterest { background: #bd081c; }
.social-icon:hover { transform: translateY(-2px); }

/* Verification & Progress Box */
.verification-box, .progress-box {
    background: #f8fafc;
    border-radius: 16px;
    padding: 18px;
    margin-top: 16px;
}
.verification-box h6, .progress-box h6 {
    margin-bottom: 12px;
    font-size: 13px;
    font-weight: 600;
    color: #334155;
}
.checkbox-group { display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 15px; }
.checkbox-modern {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    cursor: pointer;
}
.checkbox-modern input { width: 16px; height: 16px; cursor: pointer; }
.action-row { display: flex; gap: 10px; flex-wrap: wrap; }
.select-modern {
    padding: 8px 14px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    font-size: 13px;
    background: white;
}
.progress-row { display: flex; gap: 10px; flex-wrap: wrap; }
.progress-row .treeselect-custom { flex: 1; min-width: 150px; }
.input-modern {
    flex: 1;
    padding: 8px 14px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    font-size: 13px;
}

/* Manager Row */
.manager-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 15px;
}
.manager-info { display: flex; align-items: center; gap: 15px; }
.manager-info i { font-size: 40px; color: #4f46e5; }
.manager-info span { font-size: 12px; color: #94a3b8; }
.manager-info h6 { font-size: 15px; margin: 5px 0 0; }
.employee-badge {
    background: #f1f5f9;
    padding: 2px 8px;
    border-radius: 20px;
    font-size: 11px;
    color: #475569;
    text-decoration: none;
    margin-left: 8px;
}

/* Table Modern */
.table-modern {
    overflow-x: auto;
}
.table-modern table {
    width: 100%;
    border-collapse: collapse;
}
.table-modern th {
    text-align: left;
    padding: 12px 16px;
    background: #f8fafc;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    color: #64748b;
    border-bottom: 1px solid #e2e8f0;
}
.table-modern td {
    padding: 12px 16px;
    font-size: 13px;
    border-bottom: 1px solid #f1f5f9;
}
.badge-light {
    background: #f1f5f9;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 500;
}
.badge-status {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 500;
}
.status-success { background: #dcfce7; color: #166534; }
.status-danger { background: #fee2e2; color: #991b1b; }
.status-warning { background: #fef3c7; color: #92400e; }
.status-secondary { background: #f1f5f9; color: #475569; }

/* Checkbox Simple */
.checkbox-simple {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
}
.checkbox-simple input { width: 14px; height: 14px; }

/* Empty State */
.empty-state {
    text-align: center;
    padding: 40px 20px;
}
.empty-state i { font-size: 48px; color: #cbd5e1; }
.empty-state p { color: #94a3b8; margin-top: 10px; font-size: 13px; }

/* Treeselect */
:deep(.treeselect-custom .vue-treeselect__control) {
    border-radius: 12px;
    border-color: #e2e8f0;
    min-height: 44px;
}
:deep(.treeselect-custom .vue-treeselect__control:hover) {
    border-color: #cbd5e0;
}
:deep(.treeselect-custom.vue-treeselect--focused .vue-treeselect__control) {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

/* Buttons Group */
.btn-icon {
    width: 32px;
    height: 32px;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-icon:hover { background: #f1f5f9; }

/* Animation */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
.modern-card { animation: fadeIn 0.3s ease-out; }

/* Responsive */
@media (max-width: 768px) {
    .info-row { flex-direction: column; gap: 4px; }
    .info-label { width: 100%; }
    .action-row { flex-direction: column; }
    .progress-row { flex-direction: column; }
    .manager-row { flex-direction: column; align-items: flex-start; }
}
</style>