<template>
    <section class="wait_me">
        <main-layout>

            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">CMR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/crm/lead/list">Leads</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Lead Details</span>
            </div>

            <div class="row g-4" v-if="leadDetails">

                <div class="col-xl-4 col-lg-6 col-md-6">

                    <!--Start Personal Information -->
                    <div class="row">
                        <div class="col">
                            <div class="card mb-4">
                                <div class="card-body">
                                    <div class="d-flex align-items-start">
                                        <h5 class="text-center fc-toolbar-title">Lead Information</h5>
                                        <button class="btn btn-icon btn-sm btn-primary ms-auto" @click="editLeadInfoOnly(leadDetails)">
                                            <i class="bx bx-edit"></i>
                                        </button>
                                    </div>

                                    <ul class="list-unstyled mb-4 mt-3">
                                        <li class="d-flex align-items-center mb-3 text-dark" v-if="cn(leadDetails, 'company_name', '')">
                                            <i class="fa fa-building"></i>
                                            <span class="fw-semibold mx-2">Lead Name:</span> <span v-html="leadDetails.company_name"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.company_type">
                                            <i class="fa fa-genderless"></i>
                                            <span class="fw-semibold mx-2">Company Type:</span> <span v-html="leadDetails.company_type.name"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.priority_status">
                                            <i class="fa fa-genderless"></i>
                                            <span class="fw-semibold mx-2">Priority Status:</span> <span v-html="leadDetails.priority_status.name"
                                                :class="`badge rounded-pill bg-label-${leadDetails.priority_status.color_name}`"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.client_status">
                                            <i class="fa fa-genderless"></i>
                                            <span class="fw-semibold mx-2">Client Status:</span> <span v-html="leadDetails.client_status.name"
                                                :class="`badge rounded-pill bg-label-${leadDetails.client_status.color_name}`"></span>
                                        </li>
                                        <li class="d-flex align-items-center" v-if="leadDetails.website">
                                            <i class='bx bx-globe'></i>
                                            <span class="fw-semibold mx-2">Website: </span>
                                            <a :href="leadDetails.website" target="_blank" v-html="leadDetails.website"></a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                     <!--End Lead Info -->

                     <!--Start Primary Key Contact Info -->
                    <div class="row">
                        <div class="col">
                            <div class="card mb-4">
                                <div class="card-body">
                                    <div class="d-flex align-items-start">
                                        <h5 class="text-center fc-toolbar-title" v-if="leadDetails.address_book">
                                            <i class='bx bxs-contact bx-sm me-2'></i>Primary Key Contact Info
                                        </h5>
                                        <button class="btn btn-icon btn-sm btn-primary ms-auto" @click="editLeadKeyContact(leadDetails.address_book)">
                                            <i class="bx bx-edit"></i>
                                        </button>
                                    </div>
                                    <ul class="list-unstyled mb-4 mt-3" v-if="leadDetails.address_book">
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.address_book.contact_person_name">
                                            <i class="bx bx-user"></i>
                                            <span class="fw-semibold mx-2">Name:</span> <span v-html="`${leadDetails.address_book.contact_person_name}`"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.address_book.contact_person_email">
                                            <i class="bx bx-envelope"></i>
                                            <span class="fw-semibold mx-2">Email:</span> <span v-html="leadDetails.address_book.contact_person_email"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.address_book.department">
                                            <i class="fa fa-graduation-cap"></i>
                                            <span class="fw-semibold mx-2">Designation:</span> <span v-html="leadDetails.address_book.designation"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.address_book.department">
                                            <i class="bx bx-intersect"></i>
                                            <span class="fw-semibold mx-2">Department:</span> <span v-html="leadDetails.address_book.department"></span>
                                        </li>
                                        <li class="d-flex align-items-center mb-3" v-if="leadDetails.address_book.phone">
                                            <i class="bx bx-phone"></i>
                                            <span class="fw-semibold mx-2">Phone: </span>
                                            <span>{{ leadDetails.address_book.phone }}</span>
                                        </li>
                                        <li class="d-flex align-items-center" v-if="leadDetails.address_book.phone2">
                                            <i class="bx bx-phone"></i>
                                            <span class="fw-semibold mx-2">Alternative Phone: </span>
                                            <span>{{ leadDetails.address_book.phone2 }}</span>
                                        </li>
                                    </ul>


                                    <div class="row" v-if="leadDetails.address_book && leadDetails.address_book.contact_person_social_links">
                                        <div class="col-md-12">
                                            <div class="table-responsive text-nowrap">
                                                <table class="table table-borderless table-sm">
                                                    <thead>
                                                        <tr>
                                                            <th>Social Media Links: </th>
                                                            <td>
                                                                <a :href="leadDetails.address_book.contact_person_social_links.facebook"
                                                                    v-if="leadDetails.address_book.contact_person_social_links.facebook"
                                                                    target="_blank" class="btn btn-icon rounded-pill btn-facebook mr-2">
                                                                    <i class="tf-icons bx bxl-facebook"></i>
                                                                </a>
                                                                <a :href="leadDetails.address_book.contact_person_social_links.twitter"
                                                                    v-if="leadDetails.address_book.contact_person_social_links.twitter"
                                                                    target="_blank" class="btn btn-icon rounded-pill btn-twitter mr-2">
                                                                    <i class="tf-icons bx bxl-twitter"></i>
                                                                </a>
                                                                <a :href="leadDetails.address_book.contact_person_social_links.linkedin"
                                                                    v-if="leadDetails.address_book.contact_person_social_links.linkedin"
                                                                    target="_blank" class="btn btn-icon rounded-pill btn-linkedin mr-2">
                                                                    <i class="tf-icons bx bxl-linkedin"></i>
                                                                </a>
                                                                <a :href="leadDetails.address_book.contact_person_social_links.pinterest"
                                                                    v-if="leadDetails.address_book.contact_person_social_links.pinterest"
                                                                    target="_blank" class="btn btn-icon rounded-pill btn-pinterest mr-2">
                                                                    <i class="tf-icons bx bxl-pinterest"></i>
                                                                </a>
                                                            </td>
                                                        </tr>
                                                    </thead>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                     <!--End Primary Key Contact Info -->


                    <!--Start Key Contact List -->
                    <div class="row">
                        <div class="col">
                            <div class="card card-action mb-4">
                                <div class="card-header align-items-center">
                                    <h5 class="card-action-title mb-0  fc-toolbar-title">
                                        <i class='bx bxs-contact bx-sm me-2'></i>Other Contacts
                                    </h5>
                                    <div class="card-action-element btn-pinned">
                                        <button class="btn btn-label-secondary btn-sm" @click="openAddOrUpdateLeadKeyContactModal()"><i class='bx bx-plus-circle'></i> Add Key Contact</button>
                                    </div>
                                </div>
                                <div class="card-body" v-if="leadDetails.address_books && leadDetails.address_books.length">
                                    <ul class="timeline ms-2">
                                        <li class="timeline-item timeline-item-transparent" v-for="(item, bookIndex) in leadDetails.address_books" :key="bookIndex">
                                            <span class="timeline-point timeline-point-info"></span>
                                            <div class="timeline-event">
                                                <div class="timeline-header">
                                                    <div class="avatar me-2">
                                                        <span class="avatar-initial rounded-circle bg-label-primary">{{ bookIndex + 1 }}</span>
                                                    </div>
                                                    <div>
                                                        <!-- <i class="bx bx-edit hand text-primary-link" @click="editLeadKeyContact(item)"></i> -->
                                                        <button type="button" class="btn btn-icon btn-sm btn-outline-info mr-2" @click="editLeadKeyContact(item)">
                                                            <i class="bx bx-edit"></i>
                                                        </button>
                                                        <button type="button" class="btn btn-icon btn-sm btn-outline-danger" @click="deleteLeadKeyContact(item)">
                                                            <i class="bx bx-trash"></i>
                                                        </button>

                                                    </div>
                                                </div>
                                                <div v-if="item.contact_person_name">
                                                    <span class="fw-semibold mx-2">Name: </span>
                                                    <span v-html="item.contact_person_name"></span>
                                                </div>
                                                <div v-if="item.contact_person_email">
                                                    <span class="fw-semibold mx-2">Email: </span>
                                                    <span v-html="item.contact_person_email"></span>
                                                </div>
                                                <div v-if="item.designation">
                                                    <span class="fw-semibold mx-2">Designation: </span>
                                                    <span v-html="item.designation"></span>
                                                </div>
                                                <div v-if="item.department">
                                                    <span class="fw-semibold mx-2">Department: </span>
                                                    <span v-html="item.department"></span>
                                                </div>
                                                <div v-if="item.phone">
                                                    <span class="fw-semibold mx-2">Phone: </span>
                                                    <span v-html="item.phone"></span>
                                                </div>
                                                <div v-if="item.phone2">
                                                    <span class="fw-semibold mx-2">Alternative Phone: </span>
                                                    <span v-html="item.phone2"></span>
                                                </div>

                                                <div class="row" v-if="item.contact_person_social_links">
                                                    <div class="col-md-12">
                                                        <div class="table-responsive text-nowrap">
                                                            <table class="table table-borderless table-sm">
                                                                <thead>
                                                                    <tr>
                                                                        <td>
                                                                            <a :href="item.contact_person_social_links.facebook"
                                                                                v-if="item.contact_person_social_links.facebook"
                                                                                target="_blank" class="btn btn-icon rounded-pill btn-facebook mr-2">
                                                                                <i class="tf-icons bx bxl-facebook"></i>
                                                                            </a>
                                                                            <a :href="item.contact_person_social_links.twitter"
                                                                                v-if="item.contact_person_social_links.twitter"
                                                                                target="_blank" class="btn btn-icon rounded-pill btn-twitter mr-2">
                                                                                <i class="tf-icons bx bxl-twitter"></i>
                                                                            </a>
                                                                            <a :href="item.contact_person_social_links.linkedin"
                                                                                v-if="item.contact_person_social_links.linkedin"
                                                                                target="_blank" class="btn btn-icon rounded-pill btn-linkedin mr-2">
                                                                                <i class="tf-icons bx bxl-linkedin"></i>
                                                                            </a>
                                                                            <a :href="item.contact_person_social_links.pinterest"
                                                                                v-if="item.contact_person_social_links.pinterest"
                                                                                target="_blank" class="btn btn-icon rounded-pill btn-pinterest mr-2">
                                                                                <i class="tf-icons bx bxl-pinterest"></i>
                                                                            </a>
                                                                        </td>
                                                                    </tr>
                                                                </thead>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!--End Key Contact List -->
                      <div class="row">
                        <div class="col">
                            <div class="card card-action mb-4">
                                <div class="card-header align-items-center">
                                    <div class="row">
                                        <div class="col-md-8">
                                        <div class="form-group">
                                            <label class="form-label">Newsletter Group <span class="text-danger">*</span></label>
                                            <treeselect v-model="newsletter_group_name" :options="newsletterGroupList"
                                                placeholder="Select newsletter group" :multiple="true" />
                                        </div>
                                    </div>

                                    <div class="col-md-4 card-action-element btn-pinned" style="margin-top: 32px;">
                                        <button class="btn btn-label-secondary btn-sm" @click="updateNewsletterGroup()"><i class='bx bx-plus-circle'></i> Update</button>
                                    </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div class="col-xl-8 col-lg-7 col-md-7">

                    <div class="card card-action mb-4 p-4">
                        <div class="row align-items-center">
                            <div class="col">
                                <p class="card-text mb-2">
                                    <b class="badge badge-dark font-size-14 mr-3">
                                    <i class="fa fa-user-circle"></i> Lead Status:
                                    </b>
                                    <span
                                    :class="[
                                        'badge',
                                        leadDetails.client_status.name === 'Qualified' ? 'badge-success' :
                                        leadDetails.client_status.name === 'Disqualified' ? 'badge-danger' :
                                        'badge-secondary'
                                    ]"
                                    >
                                    {{ leadDetails.client_status.name || 'New' }}
                                    </span>
                                </p>


                                <!-- Verification / eligibility toggles -->
                                <div class="d-flex flex-wrap gap-3 mt-2" v-if="leadDetails.client_status.name == 'New'">
                                    <div class="form-check mr-3">
                                        <input
                                            id="chkPhoneVerified"
                                            class="form-check-input"
                                            type="checkbox"
                                            v-model="leadFlags.phone_verified"
                                        />
                                        <label class="form-check-label" for="chkPhoneVerified">
                                            Phone verified
                                        </label>
                                    </div>

                                    <div class="form-check mr-3">
                                        <input
                                            id="chkEmailVerified"
                                            class="form-check-input"
                                            type="checkbox"
                                            v-model="leadFlags.email_verified"
                                        />
                                        <label class="form-check-label" for="chkEmailVerified">
                                            Email verified
                                        </label>
                                    </div>

                                    <div class="form-check mr-3">
                                        <input
                                            id="chkSalesEligible"
                                            class="form-check-input"
                                            type="checkbox"
                                            v-model="leadFlags.sales_eligible"
                                        />
                                        <label class="form-check-label" for="chkSalesEligible">
                                            Sales eligible
                                        </label>
                                    </div>

                                    <div class="d-flex align-items-center">
                                        <label for="leadStatusSelect">Change Status</label>
                                        <select
                                        id="leadStatusSelect"
                                        v-model="leadFlags.lead_status"
                                        class="form-control form-control-sm w-auto d-inline-block ml-2"
                                        >
                                        <option value="Qualified">Qualified</option>
                                        <option value="Disqualified">Disqualified</option>
                                        </select>
                                    </div>

                                    <button
                                    class="btn btn-sm btn-primary ml-auto"
                                    @click="saveLeadStatus"
                                    :disabled="saving"
                                    >
                                    <i class="fa" :class="saving ? 'fa-spinner fa-spin' : 'fa-save'"></i>
                                    <span class="ml-1">{{ saving ? 'Saving...' : 'Save' }}</span>
                                    </button>
                                </div>
                                  
                            </div>
                        </div>
                    </div>


                    <!-- Progress status + remarks (post-qualification funnel) -->
                    <!-- Progress status + remarks on same line -->
                    <div class="card card-action mb-4 p-4"  v-if="statusList.includes(leadDetails.client_status.name)" style="background:#F7F7F7">
                        <div class="row align-items-center">
                            <!-- Dropdown -->
                            <div class="col-md-3">
                            <label for="progressStatusSelect" class="mb-1">Progress Status {{ leadDetails.client_status.name }} </label>
                            <treeselect v-model="progress.lead_status" :options="progressStatusList" placeholder="Select" />
                            <!-- <select
                                id="progressStatusSelect"
                                v-model="progress.lead_status"
                                class="form-control form-control-sm"
                            >
                                <option v-for="opt in progressStatusOptions" :key="opt" :value="opt">
                                {{ opt }}
                                </option>
                            </select> -->
                            </div>

                            <!-- Remarks -->
                            <div class="col-md-7">
                            <label for="progressRemarks" class="mb-1">Remarks</label>
                            <input
                                id="progressRemarks"
                                type="text"
                                v-model="progress.remarks"
                                class="form-control form-control-sm"
                                placeholder="Write remarks…"
                            />
                            </div>

                            <!-- Save button -->
                            <div class="col-md-2 text-right" style="margin-top: 28px;">
                            <button
                                class="btn btn-sm btn-primary mt-4 mt-md-0"
                                @click="saveProgressStatus"
                                :disabled="savingProgress"
                            >
                                <i class="fa" :class="savingProgress ? 'fa-spinner fa-spin' : 'fa-save'"></i>
                                <span class="ml-1">{{ savingProgress ? 'Saving...' : 'Save' }}</span>
                            </button>
                            </div>
                        </div>
                    </div>




                    <!--Start Lead Account Manager -->
                    <div class="card card-action mb-4 p-4" v-if="leadDetails.client_status.name == 'Qualified'" style="background:#EFEFEF;padding:20px">
                        <!-- <div class="row">
                            <div class="col-md-6">
                                <div class="card-header align-items-center">
                                    <h5 class="card-action-title mb-0">
                                        <i class="bx bx-list-ol bx-sm me-2"></i>Lead Account Manager
                                    </h5>
                                </div>
                            </div>
                            <div class="col-md-6 card-body text-right">
                                <button class="btn btn-label-secondary btn-sm mr-3" @click="openAddOrUpdateLeadProductModal()">
                                    <i class="fa fa-plus"></i>
                                    Add Lead Product
                                </button>
                            </div>
                        </div> -->
                        <div class="row">
                            <div class="col">
                                <p class="card-text">
                                    <b class="badge badge-dark font-size-14 mr-3">
                                        <i class="fa fa-user-circle"></i> Account Manager:
                                    </b>
                                    <span v-if="leadDetails.account_manager && leadDetails.account_manager.employee">
                                        <span v-html="`${leadDetails.account_manager.employee.first_name} ${leadDetails.account_manager.employee.last_name}`" class="mr-1"></span>
                                        <router-link :to="`/hr/employees/details/${hash_id(leadDetails.account_manager.employee.id)}`"
                                            v-tooltip="'Employee Code'" class="badge rounded-pill bg-label-primary" target="_blank">
                                            {{leadDetails.account_manager.employee.employee_code}}</router-link>
                                    </span>
                                </p>
                            </div>
                            <div class="col-md-4 text-right">
                                <button v-if="leadDetails.account_manager" @click="editAssignAccountManagerModal(leadDetails)" class="btn btn-icon btn-sm btn-outline-info ms-auto">
                                    <i class="bx bx-edit"></i>
                                </button>
                                <button v-else class="btn btn-label-secondary btn-sm" @click="openAssignAccountManagerModal()">
                                    <i class="fa fa-user-circle"></i>
                                    Assign an Account Manager
                                </button>
                            </div>
                        </div>

                    </div>
                    <!--End Lead Account Manager -->


                     <!--Start Lead activity Setting -->
                    <div class="card card-action mb-4" style="background:#EFEFEF;padding:20px" v-if="leadAllStatus && leadAllStatus.length">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="card-header align-items-center">
                                    <h5 class="card-action-title mb-0">
                                        Activity Logs
                                    </h5>
                                </div>
                            </div>
                        </div>
                        <div class="table-responsive text-nowrap" v-if="leadAllStatus && leadAllStatus.length">
                            <table class="table">
                                <thead class="table-light">
                                    <tr>
                                        <th>SL.</th>
                                        <th>Status</th>
                                        <th>Remarks</th>
                                    </tr>
                                </thead>
                                <tbody class="table-border-bottom-0 d-font-size">
                                    <tr v-for="(item, index) in leadAllStatus" :key="index" v-if="item.client_status_id">
                                        <td>{{ index + 1 }}</td>
                                        <td>
                                            <span v-html="item.status.name"></span>
                                        </td>
                                        <td>
                                            <span v-html="item.remarks"></span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <!--End Lead activity Setting -->


                    <!--Start Lead Remarks -->
                    <div class="mb-4">
                        <lead-remarks :lead_id="leadDetails.id" ref="leadRemarksComponent"/>
                    </div>
                    <!--End Lead Remarks -->

                    <!--Start Product List -->
                    <div class="card card-action mb-4" style="background:#EFEFEF;padding:20px">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="card-header align-items-center">
                                    <h5 class="card-action-title mb-0">
                                        <i class='bx bxl-product-hunt'></i> Product List
                                    </h5>
                                </div>
                            </div>
                            <div class="col-md-6 card-body text-right">
                                <button class="btn btn-label-secondary btn-sm mr-3" @click="openAddOrUpdateLeadProductModal()">
                                    <i class="fa fa-plus"></i>
                                    Add Lead Product
                                </button>
                            </div>
                        </div>
                        <div class="table-responsive text-nowrap" v-if="leadDetails.lead_products && leadDetails.lead_products.length">
                            <table class="table">
                                <thead class="table-light">
                                    <tr>
                                        <th>SL.</th>
                                        <th>Service</th>
                                        <th>Offer Status</th>
                                        <th class="text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="table-border-bottom-0 d-font-size">
                                    <tr v-for="(item, index) in leadDetails.lead_products" :key="index">
                                        <td>{{ index + 1 }}</td>
                                        <td>
                                            <span v-if="item.service" v-html="item.service.name"></span>
                                        </td>
                                        <td>
                                            <span v-if="item.status" v-html="item.status.name"
                                                :class="`badge rounded-pill bg-label-${item.status.color_name}`"></span>
                                        </td>
                                        <td class="text-center">
                                            <b-dropdown size="sm" variant="link" class="text-dark"
                                                toggle-class="text-decoration-none" no-caret>
                                                <template #button-content>
                                                    <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                                </template>
                                                <b-dropdown-item href="javascript:void(0)" @click="editLeadProuctData(item)">
                                                    <i class="fa fa-pencil text-info mr-50"></i> Edit
                                                </b-dropdown-item>
                                                <b-dropdown-item title="Delete" href="javascript:void(0)"
                                                    @click="deleteLeadProduct(item)">
                                                    <i class="fa fa-trash text-danger mr-50"></i> Delete
                                                </b-dropdown-item>
                                            </b-dropdown>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <!--End Product List -->

                    <!--Start Lead Email Setting -->
                    <div class="card card-action mb-4" style="background:#EFEFEF;padding:20px">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="card-header align-items-center">
                                    <h5 class="card-action-title mb-0">
                                        <i class="bx bx-cog bx-sm me-2"></i>Email Settings
                                    </h5>
                                </div>
                            </div>
                            <div class="col-md-6 card-body text-right">

                                <button class="btn btn-label-secondary btn-sm mr-2" @click="openAddOrUpdateLeadEmailSettingModal()">
                                    <i class="fa fa-plus"></i>
                                    Add New Email
                                </button>
                            </div>
                        </div>
                        <div class="table-responsive text-nowrap" v-if="leadDetails.lead_emails && leadDetails.lead_emails.length">
                            <table class="table">
                                <thead class="table-light">
                                    <tr>
                                        <th>SL.</th>
                                        <th>Email</th>
                                        <th>Invoicing</th>
                                        <th>Administrative</th>
                                        <th class="text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="table-border-bottom-0 d-font-size">
                                    <tr v-for="(item, index) in leadDetails.lead_emails" :key="index">
                                        <td>{{ index + 1 }}</td>
                                        <td>
                                            <span v-html="item.email"></span>
                                        </td>
                                        <td>
                                            <b-form-checkbox
                                                :id="`invoicing-${index}`"
                                                v-model="item.invoicing"
                                                @change="updateEmailSettingStatus(item, 'invoicing')"
                                                >
                                                Yes
                                            </b-form-checkbox>
                                        </td>
                                        <td>
                                            <b-form-checkbox
                                                :id="`administrative-${index}`"
                                                v-model="item.administrative"
                                                @change="updateEmailSettingStatus(item, 'administrative')"
                                                >
                                                Yes
                                            </b-form-checkbox>
                                        </td>
                                        <td class="text-center">
                                            <b-dropdown size="sm" variant="link" class="text-dark"
                                                toggle-class="text-decoration-none" no-caret>
                                                <template #button-content>
                                                    <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                                </template>
                                                <b-dropdown-item href="javascript:void(0)" @click="editLeadEmailSettingData(item)">
                                                    <i class="fa fa-pencil text-info mr-50"></i> Edit
                                                </b-dropdown-item>
                                                <b-dropdown-item title="Delete" href="javascript:void(0)"
                                                    @click="deleteLeadEmailSetting(item)">
                                                    <i class="fa fa-trash text-danger mr-50"></i> Delete
                                                </b-dropdown-item>
                                            </b-dropdown>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <!--End Lead Email Setting -->

                </div>
            </div>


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
             // status UI
            saving: false,
            leadFlags: {
                phone_verified: this.leadDetails && this.leadDetails.phone_verified ? true : false,
                email_verified: this.leadDetails && this.leadDetails.email_verified ? true : false,
                sales_eligible: this.leadDetails && this.leadDetails.sales_eligible ? true : false,
                lead_status: this.leadDetails && this.leadDetails.client_status.name ? this.leadDetails.client_status.name : 'Qualified'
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
                lead_status: (this.leadDetails && this.leadDetails.client_status.name) ? this.leadDetails.client_status.name : 'Assigned',
                remarks: (this.leadDetails && this.leadDetails.progress_remarks) ? this.leadDetails.progress_remarks : '',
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

            const anyTouched =
                [phone_verified, email_verified, sales_eligible].some(v => v === true) ||
                [phone_verified, email_verified, sales_eligible].some(v => v === false);

            if (phone_verified && email_verified && sales_eligible) return 'Qualified';
            if (anyTouched && (!phone_verified || !email_verified || !sales_eligible))
                return 'Disqualified';
            return 'New';
        },
    },
    methods: {
        async saveLeadStatus() {
            const ref = this;
            const jq = ref.jq ? ref.jq() : window.$;
            const url = ref.apiUrl('api/v1/client/ajax/lead_update_status');

            const payload = {
            lead_id: ref.leadDetails && ref.leadDetails.id,
            // Persist verification + primary status chosen at "New" phase
            phone_verified: ref.leadFlags.phone_verified ? 1 : 0,
            email_verified: ref.leadFlags.email_verified ? 1 : 0,
            sales_eligible: ref.leadFlags.sales_eligible ? 1 : 0,
            lead_status: ref.leadFlags.lead_status || 'New', // 'Qualified' or 'Disqualified'
            };

            try {
            ref.saving = true;
            if (ref.wait_me) ref.wait_me('.wait-me');

            await jq.post(url, payload);

            // Sync local
            if (ref.$set) {
                ref.$set(ref.leadDetails, 'phone_verified', payload.phone_verified);
                ref.$set(ref.leadDetails, 'email_verified', payload.email_verified);
                ref.$set(ref.leadDetails, 'sales_eligible', payload.sales_eligible);
                ref.$set(ref.leadDetails, 'lead_status', payload.lead_status);
            }

            if (ref.alert) ref.alert('Lead status updated', 'success');
            } catch (error) {
                if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(error) : 'Save failed', 'error');
            } finally {
                ref.saving = false;
                if (ref.wait_me) ref.wait_me('.wait-me', 'hide');
                this.reloadRelatedData()
            }
        },

        async saveProgressStatus() {
            const ref = this;
            const jq = ref.jq ? ref.jq() : window.$;
            const url = ref.apiUrl
            ? ref.apiUrl('api/v1/client/ajax/lead_update_progress_status')
            : '/api/v1/client/ajax/lead_update_progress_status';

            const payload = {
            lead_id: ref.leadDetails && ref.leadDetails.id,
            progress_status: ref.progress.lead_status, // Assigned/Discussion/Opportunity/Contracted/Customer/Lost
            progress_remarks: ref.progress.remarks || '',
            };

            try {
            ref.savingProgress = true;
            if (ref.wait_me) ref.wait_me('.wait-me');

            await jq.post(url, payload);

            // Sync back
            if (ref.$set) {
                ref.$set(ref.leadDetails, 'progress_status', payload.progress_status);
                ref.$set(ref.leadDetails, 'progress_remarks', payload.progress_remarks);
            }

            if (ref.alert) ref.alert('Progress status saved', 'success');
            } catch (error) {
            if (ref.alert) ref.alert(ref.err_msg ? ref.err_msg(error) : 'Save failed', 'error');
            } finally {
                ref.savingProgress = false;
                if (ref.wait_me) ref.wait_me('.wait-me', 'hide');
                this.reloadRelatedData()
            }
        },
        reloadRelatedData: async function ($event) {
            this.getLeadById(this.leadDetails.id)
        },
        updateNewsletterGroup: async function(){
             let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/update_newsletter_lead_data');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { id: this.leadDetails.id, group_id: this.newsletter_group_name });
                // Swal.fire({
                //     // position: 'top-end',
                //     icon: 'success',
                //     title: res.msg,
                //     showConfirmButton: false,
                //     timer: 1500
                // })
                // this.reloadRelatedData()
                this.getLeadById(this.leadDetails.id);

            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        getLeadById: async function (leadId) {
            const ref = this
            const jq = ref.jq()

            try {
                this.wait_me('.wait_me')
                const params = { id: leadId }
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_lead_by_id"), params)
                this.leadDetails = res.data.data;
                this.newsletter_group = res.data.newsletter_group;
                this.newsletter_group_name = res.data.data.lead_newsletter_group.map(
                    item => item.newsletter_group_id
                    )
                
                this.leadAllStatus = res.data.leadAllStatus;
                console.log('test', this.newsletter_group);

                if (this.leadDetails && this.leadDetails.address_book &&  this.leadDetails.address_book.contact_person_social_links) {
                    this.leadDetails.address_book.contact_person_social_links = JSON.parse(this.leadDetails.address_book.contact_person_social_links)
                }

                if (this.leadDetails && this.leadDetails.client_status &&  this.leadDetails.client_status.name) {
                    ref.progress.lead_status = this.leadDetails.client_status.name
                }

                if (res.data.leadStatus && res.data.leadStatus.remarks) {
                    ref.progress.remarks = res.data.leadStatus.remarks
                }


                if (this.leadDetails && this.leadDetails.address_books &&  this.leadDetails.address_books.length) {
                    this.leadDetails.address_books = this.leadDetails.address_books.map(item => {
                        item.contact_person_social_links = JSON.parse(item.contact_person_social_links)
                        return Object.assign(item)
                    })
                }

            //    this.$refs.leadRemarksComponent.showModal(this.leadDetails)

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                this.wait_me('.wait_me', 'hide')
            }
        },
        editLeadInfoOnly(item) {
            this.$refs.updateOnlyLeadInfoComponent.editData(item)
        },
        openAddOrUpdateLeadKeyContactModal() {
            this.$refs.addOrUpdateLeadKeyContactComponent.addLeadAddOrUpdateModal(this.leadDetails)
        },
        editLeadKeyContact(item) {
            this.$refs.addOrUpdateLeadKeyContactComponent.editData(item)
        },
        openAssignAccountManagerModal() {
            this.$refs.assignAccountManagerComponent.addLeadAddOrUpdateModal(this.leadDetails)
        },
        editAssignAccountManagerModal(item) {
            this.$refs.assignAccountManagerComponent.editData(item.account_manager)
        },
        openAddOrUpdateLeadProductModal() {
            this.$refs.addOrUpdateLeadProductComponent.addLeadAddOrUpdateModal(this.leadDetails)
        },
        editLeadProuctData(item) {
            this.$refs.addOrUpdateLeadProductComponent.editData(item)
        },
        deleteLeadProduct: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteLeadProductConfirmed(item)
                }
            })
        },
        deleteLeadProductConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_product_data');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.reloadRelatedData()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        saveEmailSettingData(email) {
            this.leadEmailSetting.lead_id = this.leadDetails.id
            this.leadEmailSetting.email = email
            console.log('this.leadEmailSetting', this.leadEmailSetting)
            this.$refs.addOrUpdateLeadEmailSettingComponent.saveLeadEmail(this.leadEmailSetting)
        },
        openAddOrUpdateLeadEmailSettingModal() {
            this.$refs.addOrUpdateLeadEmailSettingComponent.addLeadAddOrUpdateModal(this.leadDetails)
        },
        editLeadEmailSettingData(item) {
            this.$refs.addOrUpdateLeadEmailSettingComponent.editData(item)
        },
        deleteLeadEmailSetting: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteLeadEmailSettingConfirmed(item)
                }
            })
        },
        deleteLeadEmailSettingConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_email_setting_data');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.reloadRelatedData()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updateEmailSettingStatus: async function (item, status) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/update_lead_email_status');
            let jq = ref.jq();

            try {
                const params = Object.assign(item, { status })
                let res = await jq.post(url, params);
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.reloadRelatedData()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        deleteLeadKeyContact: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true,
                customClass: {
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteLeadKeyContactConfirmed(item)
                }
            })
        },
        deleteLeadKeyContactConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_key_contact_data');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.reloadRelatedData()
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
            this.getLeadById(this.hash_id(this.$route.params.id, false)[0])
        }
    },
}
</script>

<style scoped>
.applicant_details table th {
    /* height: 10px !important; */
    padding: 5px !important;
}

.applicant_details table td {
    /* height: 10px !important; */
    padding: 5px !important;
}
.bg-label-success{
    background: #13426C!important;
  color:#ffffff!important;
}

</style>
