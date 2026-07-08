<template>
    <section class="newsletter-page">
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
                                    <i class="bx bx-envelope me-1"></i>Newsletter Management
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
                                        <i class="bx bx-search"></i>
                                    </span>
                                    <input 
                                        type="text" 
                                        v-model="search.name" 
                                        class="form-control border-start-0 ps-0" 
                                        placeholder="Campaign name"
                                    >
                                </div>
                            </div>
                            
                            <div class="col-lg-3 col-md-6">
                                <treeselect 
                                    v-model="search.company_type_id" 
                                    :options="companyTypes"
                                    placeholder="Company Type" 
                                    autocomplete="off"
                                    class="treeselect-custom"
                                />
                            </div>
                            
                            <div class="col-lg-3 col-md-6">
                                <treeselect 
                                    v-model="search.priority_status_id" 
                                    :options="priorityStatusList"
                                    placeholder="Priority Status" 
                                    autocomplete="off"
                                    class="treeselect-custom"
                                />
                            </div>
                            
                            <div class="col-lg-3 col-md-6">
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

                <!-- Newsletter List Card -->
                <div class="newsletter-card">
                    <div class="newsletter-header">
                        <div class="header-left">
                            <h5 class="mb-0 fw-bold">
                                <i class="bx bx-news text-primary me-2"></i>
                                Newsletter Campaigns
                            </h5>
                            <span class="total-badge">
                                <i class="bx bx-envelope me-1"></i>
                                Total {{ totalRowCount }} campaigns
                            </span>
                        </div>
                        
                        <div class="header-actions">
                            <button @click="openNewsLetterGroupM" class="btn btn-outline-primary btn-sm">
                                <i class="bx bx-group me-1"></i>
                                Add Group
                            </button>
                            <router-link to="/crm/newsletter/add" class="btn btn-primary btn-sm">
                                <i class="bx bx-plus me-1"></i>
                                Add Newsletter
                            </router-link>
                        </div>
                    </div>

                    <div class="table-responsive wait_me_list_data">
                        <table class="table newsletter-table">
                            <thead>
                                <tr>
                                    <th width="60">#</th>
                                    <th>Campaign Name</th>
                                    <th>Created</th>
                                    <th>Sent</th>
                                    <th>Opens</th>
                                    <th>Clicks</th>
                                    <th width="180" class="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody v-if="listData && listData.length > 0">
                                <tr v-for="(item, index) in listData" :key="index" class="newsletter-row">
                                    <td>
                                        <span class="row-number">{{ index + 1 }}</span>
                                    </td>
                                    
                                    <td>
                                        <div class="campaign-info">
                                            <span class="campaign-name" v-html="item.campaign_name"></span>
                                          
                                            <div class="campaign-meta">
                                                <span v-if="!item.sent_at && item.created_at" class="status-badge draft">
                                                    <i class="bx bx-time me-1"></i>Draft
                                                </span>

                                                <span v-if="item.sent_at" class="status-badge sent">
                                                    <i class="bx bx-check-circle me-1"></i>Sent
                                                </span>

                                            <div v-if="item.recipients && item.recipients.length" class="recipients-info">
                                                <button
                                                    class="icon-btn list-btn recipients-btn"
                                                    @click="showAgentCompanyListModal(item)"
                                                    title="View Recipients"
                                                >
                                                    <i class="bx bx-list-ul"></i>
                                                    <span class="recipients-badge">
                                                        {{ item.recipients.length }}
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                        </div>
                                    </td>

                                    <td>
                                        <div class="campaign-info">
                                            <span class="campaign-date" v-if="item.created_at">
                                                <i class="bx bx-calendar"></i> {{ dDate(item.created_at) }}
                                            </span>
                                            
                                            <span class="campaign-date" v-if="item.created_at">
                                                <i class="bx bx-user"></i> {{ 'Shamim' }}
                                            </span>
                                        </div>
                                    </td>

                                    <td>
                                        <div class="campaign-info">
                                            <span class="campaign-date" v-if="item.sent_at">
                                                <i class="bx bx-mail-send"></i> {{ dDate(item.sent_at) }}
                                            </span>
                                        </div>
                                    </td>

                                    <td> {{ item.tot_delivery_emails > 0 ? (item.tot_open_emails / item.tot_delivery_emails) * 100 : 0 }}% </td>
                                    <td> {{ item.tot_delivery_emails > 0 ? (item.tot_click_emails / item.tot_delivery_emails) * 100 : 0 }}% </td>
                                    
                                    <td>
                                        
                                        <div class="action-buttons">

                                               <button class="btn btn-sm btn-icon-hover btn-hover-info" 
                                                        v-tooltip="'View Details'" 
                                                        @click="viewMeeting(item)">
                                                    <i class="fa fa-eye"></i>
                                                </button>

                                            <button class="icon-btn preview-btn" @click="showEmailTemplateSampleModal(item)" title="Preview Campaign">
                                                <i class="bx bx-show"></i>
                                            </button>

                                            <button class="action-btn btn-send" @click="sendMailToAllRecipient(item)" title="Send to All">
                                                <i class="bx bx-mail-send"></i>
                                            </button>
                                            
                                            <button class="action-btn btn-edit" @click="editData(item)" title="Edit">
                                                <i class="bx bx-edit"></i>
                                            </button>
                                            
                                            <button class="action-btn btn-copy" @click="copyNewsletter(item)" title="Copy Campaign">
                                                <i class="bx bx-copy"></i>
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
                                            <i class="bx bx-envelope-open fs-1 text-muted mb-3"></i>
                                            <h6 class="text-muted mb-2">No newsletters found</h6>
                                            <p class="text-muted small mb-0" v-if="listData === null">Loading campaigns...</p>
                                            <p class="text-muted small mb-0" v-else>Create your first newsletter campaign</p>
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

            <!-- Email Template Preview Modal -->
            <b-modal size="lg" ref="email_template_sample_modal" class="modern-modal" hide-header-close>
                <template #modal-title>
                    <div class="modal-title-wrapper">
                        <i class="bx bx-envelope-open text-primary me-2"></i>
                        <span>Email Preview</span>
                        <span class="modal-subject" v-if="emailItem.subject">Subject: {{ emailItem.subject }}</span>
                    </div>
                </template>
                
                <div class="email-preview-content">
                    <p class="email-body" v-html="emailItem.template_html"></p>
                </div>
                
                <template #modal-footer>
                    <div class="modal-footer-actions">
                        <button type="button" class="btn btn-outline-secondary" @click="$refs.email_template_sample_modal.hide()">
                            <i class="bx bx-x me-1"></i>Close
                        </button>
                    </div>
                </template>
            </b-modal>

            <!-- Recipients List Modal -->
            <b-modal size="lg" ref="email_recipients_lead_list_modal" class="modern-modal" hide-header-close>
                <template #modal-title>
                    <div class="modal-title-wrapper">
                        <i class="bx bx-group text-primary me-2"></i>
                        <span>Target Recipients</span>
                        <span class="modal-count" v-if="emailRecipientsLeadList.length">
                            {{ emailRecipientsLeadList.length }} recipients
                        </span>
                    </div>
                </template>
                
                <div class="recipients-badges mb-4">
                    <span class="recipient-badge" v-for="(receiver, index) in emailRecipientsLeadList" :key="index">
                        <span @click="gotoAgentProfilePage(receiver)" class="cursor-pointer" v-html="receiver.name"></span>
                    </span>
                </div>

                <div class="table-responsive">
                    <table class="table recipients-table wait_me_recipient_list">
                        <thead>
                            <tr>
                                <th width="50">#</th>
                                <th>Name</th>
                                <th class="text-center">Status</th>
                                <th class="text-center">Sent At</th>
                                <th class="text-center" width="100">Action</th>
                            </tr>
                        </thead>
                        <tbody v-if="emailRecipientsLeadList && emailRecipientsLeadList.length > 0">
                            <tr v-for="(item, index) in emailRecipientsLeadList" :key="index">
                                <td>
                                    <span class="row-number">{{ index + 1 }}</span>
                                </td>
                                <td>
                                    <span class="recipient-name" v-html="item.name"></span>
                                </td>
                                <td class="text-center">
                                    <span class="status-badge" :class="`status-${item.status_color}`" v-html="item.status_name"></span>
                                </td>
                                <td class="text-center">
                                    <span v-if="item.sent_at" class="date-badge small" v-html="dDateTime(item.sent_at)"></span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td class="text-center">
                                    <button class="action-btn btn-send small" @click="sendMailToSingleRecipient(item)" title="Send Email">
                                        <i class="bx bx-mail-send"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                        <tbody v-else>
                            <tr>
                                <td colspan="5" class="text-center py-4">
                                    <div class="empty-state small">
                                        <i class="bx bx-data fs-1 text-muted mb-2"></i>
                                        <p class="text-muted small">No recipients found</p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <template #modal-footer>
                    <div class="modal-footer-actions">
                        <button type="button" class="btn btn-outline-secondary" @click="$refs.email_recipients_lead_list_modal.hide()">
                            <i class="bx bx-x me-1"></i>Close
                        </button>
                    </div>
                </template>
            </b-modal>

            <!-- Newsletter Group Modal -->
            <b-modal size="md" ref="openNewsLetterGroup" class="modern-modal" hide-header-close>
                <template #modal-title>
                    <div class="modal-title-wrapper">
                        <i class="bx bx-group text-primary me-2"></i>
                        <span>Newsletter Groups</span>
                    </div>
                </template>
                
                <div class="group-form mb-4">
                    <label for="group_name" class="form-label">Group Name</label>
                    <div class="input-group">
                        <input 
                            type="text" 
                            id="group_name" 
                            class="form-control" 
                            v-model="group_name" 
                            placeholder="Enter group name"
                        >
                        <button class="btn btn-primary" @click="submitNewsLetter()">
                            <i class="bx bx-plus me-1"></i>Add
                        </button>
                    </div>
                </div>

                <div class="groups-list">
                    <h6 class="groups-title">Existing Groups</h6>
                    <table class="table groups-table">
                        <thead>
                            <tr>
                                <th width="50">#</th>
                                <th>Group Name</th>
                                <th width="80" class="text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody v-if="groupData && groupData.length > 0">
                            <tr v-for="(item, index) in groupData" :key="index">
                                <td>
                                    <span class="row-number">{{ index + 1 }}</span>
                                </td>
                                <td>
                                    <span class="group-name" v-html="item.group_name"></span>
                                </td>
                                <td class="text-center">
                                    <button class="action-btn btn-delete small" @click="deleteGroupData(item)" title="Delete Group">
                                        <i class="bx bx-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                        <tbody v-else>
                            <tr>
                                <td colspan="3" class="text-center py-4">
                                    <div class="empty-state small">
                                        <i class="bx bx-group fs-1 text-muted mb-2"></i>
                                        <p class="text-muted small">No groups found</p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <template #modal-footer>
                    <div class="modal-footer-actions">
                        <button type="button" class="btn btn-outline-secondary" @click="$refs.openNewsLetterGroup.hide()">
                            <i class="bx bx-x me-1"></i>Close
                        </button>
                    </div>
                </template>
            </b-modal>

        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import Swal from 'sweetalert2';
import { BFormCheckbox } from 'bootstrap-vue';

export default {
    name: 'NewsLetterList',
    metaInfo: {
        titleTemplate: '%s | Newsletters'
    },
    components: {
        MainLayout,
        Treeselect,
        BFormCheckbox,
    },
    data() {
        return {
            leadItem: null,
            listData: null,
            batchEmailRecipentsStatusList: [
                { id: 'pending', name: 'Pending', color: 'warning' },
                { id: 'sent', name: 'Sent', color: 'success' },
                { id: 'opened', name: 'Opened', color: 'primary' },
                { id: 'link_visited', name: 'Link visited', color: 'success' },
                { id: 'bounced', name: 'Bounced', color: 'danger' },
                { id: 'spam_complaint', name: 'Spam complaint', color: 'danger' },
            ],
            showFilter: true,
            totalRowCount: '',
            leadDetails: '',
            search: {
                name: '',
                active: null,
                company_type_id: null,
                website: '',
                status_id: null,
            },
            emailItem: {},
            universityItem: {},
            emailSectionList: [],
            emailRecipientsLeadList: [],
            group_name: null,
            groupData: [],
            pagination: {
                currentPage: 1,
                perPage: 10,
                totalRows: 0
            }
        }
    },
    computed: {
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
        copyNewsletter: async function(item) {
            let ref = this;
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: 'Copy Newsletter?',
                text: "This will create a duplicate of this campaign.",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes, copy it!',
                cancelButtonText: 'Cancel',
                reverseButtons: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    ref.copyNewsConfirmedletter(item);
                }
            });
        },
        
        copyNewsConfirmedletter: async function(item) {
            let ref = this;
            let jq = ref.jq();
            try {
                ref.wait_me('.wait_me_list_data');
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/copy_newsletter'), { id: item.id });
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                });
                ref.searchData();
            } catch (error) {
                ref.alert(ref.err_msg(error), "error");
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },

        viewMeeting(item) {
            this.$router.push(`/crm/newsletter/details/${this.hash_id(item.id)}`);
        },
    
        
        submitNewsLetter: async function() {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/add_newsletter_group');
            let jq = ref.jq();

            if (!ref.group_name || ref.group_name.trim() === '') {
                ref.alert('Please enter a group name', 'warning');
                return;
            }

            try {
                ref.wait_me('.wait_me_list_data');
                let res = await jq.post(url, {"group_name": ref.group_name});
                ref.group_name = '';
                ref.getListData();
                Swal.fire({
                    icon: 'success',
                    title: 'Group added successfully',
                    showConfirmButton: false,
                    timer: 1500
                });
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },
        
        openNewsLetterGroupM: function() {
            this.$refs.openNewsLetterGroup.show();
        },
        
        showEmailTemplateSampleModal: function(item) {
            this.emailItem = item;
            this.emailSectionList = item.sections;
            this.universityItem = item.university;
            this.$refs.email_template_sample_modal.show();
        },

        showAgentCompanyListModal: function(item) {
            if (item.recipients.length) {
                this.emailRecipientsLeadList = item.recipients.map(recipient => {
                    const statusObj = this.batchEmailRecipentsStatusList.find(data => data.id == recipient.status);
                    recipient.status_name = statusObj ? statusObj.name : '';
                    recipient.status_color = statusObj ? statusObj.color : '';
                    return Object.assign(recipient);
                });
            }
            this.$refs.email_recipients_lead_list_modal.show();
        },

        searchData() {
            this.pagination.currentPage = 1;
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
            };
            this.pagination.currentPage = 1;
            this.getListData();
        },

        editData(item) {
            this.$router.push('/crm/newsletter/add/' + this.hash_id(item.id));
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
            let url = ref.apiUrl("api/v1/client/ajax/get_news_letter_list_with_pagination");
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_list_data');
                const params = Object.assign(this.search, { 
                    page: this.pagination.currentPage, 
                    per_page: this.pagination.perPage 
                });
                let res = await jq.get(url, params);
                this.totalRowCount = res.data.totalRowCount;
                this.listData = res.data.data.data;
                this.groupData = res.data.group || [];
                this.paginationData(res.data.data);
            } catch (error) {
                this.alert(ref.err_msg(error), 'error');
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },

        deleteGroupData: async function(item) {
            let ref = this;
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: 'Delete Group?',
                text: "This action cannot be undone.",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes, delete it!',
                cancelButtonText: 'Cancel',
                reverseButtons: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    ref.deleteGroupDataConfirmed(item);
                }
            });
        },

        deleteGroupDataConfirmed: async function(item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_newsletter_group');
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_list_data');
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
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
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
                title: 'Delete Campaign?',
                text: "This action cannot be undone.",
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
            let url = ref.apiUrl('api/v1/client/ajax/delete_news_letter_data');
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_list_data');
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
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
            }
        },
        
        sendMailToSingleRecipient: async function(item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: 'Send Email?',
                text: "This will send the newsletter to this recipient.",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes, send it!',
                cancelButtonText: 'Cancel',
                reverseButtons: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    this.sendMailToSingleRecipientConfirmed(item);
                }
            });
        },
        
        sendMailToSingleRecipientConfirmed: async function(item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/send_newsletter_email_to_single_recipient');
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_recipient_list');
                let res = await jq.post(url, item);
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                });
                this.getListData();
                if (res.data.recipient) {
                    item.sent_at = res.data.recipient.sent_at;
                    item.status = res.data.recipient.status;
                    const statusObj = this.batchEmailRecipentsStatusList.find(data => data.id == item.status);
                    item.status_name = statusObj ? statusObj.name : '';
                    item.status_color = statusObj ? statusObj.color : '';
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('.wait_me_recipient_list', 'hide');
            }
        },
        
        sendMailToAllRecipient: async function(item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            });

            swalWithBootstrapButtons.fire({
                title: `Send to ${item.recipients.length} recipients?`,
                text: "This will send the newsletter to all recipients.",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes, send all!',
                cancelButtonText: 'Cancel',
                reverseButtons: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    this.sendMailToAllRecipientConfirmed(item);
                }
            });
        },
        
        sendMailToAllRecipientConfirmed: async function(item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/send_newsletter_email_to_all_recipient');
            let jq = ref.jq();

            try {
                ref.wait_me('.wait_me_list_data');
                let res = await jq.post(url, item);
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                });
                this.getListData();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me('.wait_me_list_data', 'hide');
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

.campaign-meta {
    display: flex;
    align-items: center;
    gap: 6px; /* control space here */
    margin-top: 4px;
}

.recipients-info {
    display: flex;
    align-items: center;
    gap: 4px;
}

.status-badge {
    margin: 0;
}

.newsletter-page {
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

/* Newsletter Card */
.newsletter-card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.02);
    border: 1px solid #edf2f7;
    overflow: hidden;
}

.newsletter-header {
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

.btn-outline-primary {
    border: 1px solid #667eea;
    color: #667eea;
    background: transparent;
}

.btn-outline-primary:hover {
    background: #667eea;
    color: white;
    transform: translateY(-1px);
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

/* Newsletter Table */
.newsletter-table {
    margin-bottom: 0;
}

.newsletter-table thead th {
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

.newsletter-table tbody td {
    padding: 1rem;
    vertical-align: middle;
    border-bottom: 1px solid #edf2f7;
}

.newsletter-row {
    transition: background-color 0.2s;
}

.newsletter-row:hover {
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

/* Campaign Info */
.campaign-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.campaign-name {
    font-weight: 600;
    color: #1e293b;
}

.campaign-date {
    font-size: 0.7rem;
    color: #94a3b8;
}

/* Icon Buttons */
.icon-btn {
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

.icon-btn:hover {
    background: #f1f5f9;
    transform: translateY(-1px);
}

.preview-btn:hover {
    background: #e6f0ff;
    color: #3b82f6;
}

.list-btn:hover {
    background: #e6f7e6;
    color: #10b981;
}

/* Recipients Info */
.recipients-info {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

.recipients-count {
    background: #f1f5f9;
    padding: 0.15rem 0.5rem;
    border-radius: 30px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #475569;
}

/* Date Badge */
.date-badge {
    background: #f1f5f9;
    padding: 0.25rem 0.75rem;
    border-radius: 30px;
    font-size: 0.8rem;
    color: #475569;
    display: inline-block;
}

.date-badge.small {
    font-size: 0.7rem;
    padding: 0.15rem 0.5rem;
}

/* Status Badge */
.status-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.75rem;
    border-radius: 30px;
    font-size: 0.75rem;
    font-weight: 500;
    white-space: nowrap;
}

.status-badge.draft {
    background: #fff3e0;
    color: #92400e;
    border: 1px solid #fed7aa;
}

.status-badge.sent {
    background: #e6f7e6;
    color: #166534;
    border: 1px solid #bbf7d0;
}

.status-badge.status-success {
    background: #e6f7e6;
    color: #166534;
}

.status-badge.status-warning {
    background: #fff3e0;
    color: #92400e;
}

.status-badge.status-danger {
    background: #fef2f2;
    color: #991b1b;
}

.status-badge.status-primary {
    background: #e6f0ff;
    color: #1e40af;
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

.action-btn.small {
    width: 28px;
    height: 28px;
    font-size: 0.9rem;
}

.btn-send:hover {
    background: #fef2f2;
    color: #dc2626;
}

.btn-edit:hover {
    background: #fff3e0;
    color: #f59e0b;
}

.btn-copy:hover {
    background: #e6f0ff;
    color: #3b82f6;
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

/* Empty State */
.empty-state {
    padding: 3rem;
    text-align: center;
}

.empty-state.small {
    padding: 2rem;
}

.empty-state i {
    font-size: 3rem;
    color: #cbd5e1;
}

/* Modal Styles */
.modern-modal :deep(.modal-content) {
    border-radius: 20px;
    border: none;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.modern-modal :deep(.modal-header) {
    border-bottom: 1px solid #edf2f7;
    padding: 1.25rem 1.5rem;
}

.modern-modal :deep(.modal-body) {
    padding: 1.5rem;
}

.modern-modal :deep(.modal-footer) {
    border-top: 1px solid #edf2f7;
    padding: 1.25rem 1.5rem;
}

.modal-title-wrapper {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.modal-subject {
    font-size: 0.8rem;
    color: #64748b;
    margin-left: 1rem;
    padding-left: 1rem;
    border-left: 1px solid #e2e8f0;
}

.modal-count {
    font-size: 0.8rem;
    background: #f1f5f9;
    padding: 0.15rem 0.5rem;
    border-radius: 30px;
    color: #475569;
    margin-left: 1rem;
}

.modal-footer-actions {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
    width: 100%;
}

/* Email Preview */
.email-preview-content {
    min-height: 200px;
}

.email-body {
    font-family: 'Arial', sans-serif;
    line-height: 1.6;
    color: #334155;
}

/* Recipients Badges */
.recipients-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.recipient-badge {
    background: #f1f5f9;
    padding: 0.35rem 1rem;
    border-radius: 30px;
    font-size: 0.85rem;
    color: #475569;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid #e2e8f0;
}

.recipient-badge:hover {
    background: #e6f0ff;
    border-color: #667eea;
    color: #1e293b;
}

/* Recipients Table */
.recipients-table {
    font-size: 0.9rem;
}

.recipients-table th {
    background: #f8fafc;
    font-size: 0.75rem;
    font-weight: 600;
    color: #64748b;
    padding: 0.75rem;
}

.recipient-name {
    font-weight: 500;
    color: #1e293b;
}

/* Groups */
.group-form {
    background: #f8fafc;
    padding: 1.25rem;
    border-radius: 12px;
}

.form-label {
    font-size: 0.85rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.5rem;
}

.groups-title {
    font-size: 0.9rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 1rem;
}

.groups-table {
    font-size: 0.9rem;
}

.groups-table th {
    background: #f8fafc;
    font-size: 0.75rem;
    font-weight: 600;
    color: #64748b;
    padding: 0.75rem;
}

.group-name {
    font-weight: 500;
    color: #1e293b;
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
    
    .newsletter-table {
        min-width: 1000px;
    }
    
    .pagination-wrapper {
        flex-direction: column;
        align-items: flex-start;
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
.newsletter-card,
.modal-content {
    animation: fadeIn 0.3s ease-out;
}
</style>