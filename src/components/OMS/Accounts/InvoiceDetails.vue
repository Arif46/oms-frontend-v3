<template>
    <section class="">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Accounts<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark"><router-link :to="`/accounts/invoice/list`">Invoice List</router-link> <i
                        class='bx bx-chevron-right'></i></span>
                <span class="text-dark">
                    Invoice Details
                </span>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="card wait_me_create_invoice">
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-2 text-right">
                                </div>
                                <div class="col-md-3 text-right">
                                </div>
                                <div class="col-md-4 text-right">
                                    <div  v-if="!editPaymentStatusItem" class="">
                                        <span v-if="invoiceDetails.payment_status" v-tooltip="'Payment Status'" v-html="invoiceDetails.payment_status.name" @click="editPaymentStatusItem = invoiceDetails" :class="`bg-${invoiceDetails.payment_status.color_name}`" class="rounded p-1 ps-3 pe-3 text-white font-size-18 hand"></span>
                                    </div>
                                    <div v-if="editPaymentStatusItem" class="d-flex align-items-center">
                                        <span class="text-nowrap mr-2">Payment Status</span>
                                        <select v-model="invoiceDetails.payment_status_id" class="form-select">
                                            <option disabled selected>Select Payment Status</option>
                                            <option v-for="(item, index) in paymentStatusList" :key="index"  :value="item.id">{{ item.label }}</option>
                                        </select>
                                        <button class="btn btn-sm btn-icon text-primary font-size-20" v-tooltip="'Save'" @click="savePaymentStatus(invoiceDetails)"><i class="bx bx-save"></i></button>
                                        <button class="btn btn-sm btn-icon text-danger font-size-20" v-tooltip="'Cancel'" @click="editPaymentStatusItem=''"><i class="bx bx-window-close"></i></button>
                                    </div>
                                </div>
                                <div class="col-md-3 text-right">
                                    <div class="d-flex justify-content-md-end align-items-md-center">
                                        <div class="pr-1">
                                            <div class="icon-hover font-size-24" v-on:click="openActivityLog(invoiceDetails)" v-tooltip="'Activity Log'">
                                                <i class='bx bx-time-five'></i>
                                            </div>
                                        </div>
                                        <div class="pr-1">
                                            <router-link :to="`/accounts/invoice/add/${hash_id(invoiceDetails.id)}`" v-tooltip="'Edit Invoice'" class="icon-hover font-size-24">
                                                <i class="fa fa-edit mr-50"></i>
                                            </router-link>
                                        </div>
                                        <div class="pr-1">
                                            <div v-if="invoiceDetails.client_lead" class="icon-hover font-size-24 position-relative" v-on:click="sendEmailToClient(invoiceDetails)" v-tooltip="'Send Email to Client with Invoice'">
                                                <span class="position-absolute top-1 start-100 translate-middle badge rounded-pill bg-danger font-size-12" v-tooltip="`${invoiceDetails.sending_email_lead_count} email has been sent`">{{ invoiceDetails.sending_email_lead_count }}</span>
                                                <i class='bx bx-mail-send'></i>
                                            </div>
                                        </div>
                                        <div class="pr-1">
                                            <div class="icon-hover font-size-24" v-on:click="downloadInvoice()" v-tooltip="'Print Invoice'">
                                                <i class="fa fa-print text-secondary"></i>
                                            </div>
                                        </div>
                                        <h4 class="text-right"><span class="bg-dark text-white p-2 rounded">Invoice</span></h4>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12 text-center">
                                    <div class="d-flex gap-2 mb-2 justify-content-center">
                                        <div class="avatar avatar">
                                            <img :src="cn(companyInfo, 'logo_url')" alt="Company Logo" class="rounded-circle">
                                        </div>
                                        <span class="app-brand-text demo menu-text fw-bold" v-html="cn(companyInfo, 'company_name')"></span>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12">
                                    <h4 class="">Invoice To: </h4>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-6 font-size-14">
                                    <router-link  v-if="invoiceDetails.client_lead" :to="`/crm/lead/details/${hash_id(invoiceDetails.client_lead.id)}`">
                                            <h5 class="mb-0"
                                            v-html="`${invoiceDetails.client_lead.company_name}`">
                                        </h5>
                                    </router-link>
                                    <p class="mb-0" v-if="invoiceDetails.po_no"><b>PO Number:</b> <span
                                            v-html="invoiceDetails.po_no"></span></p>
                                    <p class="mb-0 mt-3" v-if="invoiceDetails.po_no"><b>Attachments:</b> </p>
                                    <div class="form-row" v-for="(item, index) in invoiceAttachments" :key="index">
                                        <div class="col-md-12 d-flex align-items-center">
                                            <p class="mb-0 mb-1 font-size-13">{{ `${index+1}. ${item.original_name}` }}</p>

                                            <a :href="item.document_url" download="download" target="_blank" class="ml-2 mb-1" v-if="item.document_url">
                                                <button class="form-control btn-default">
                                                    <i class="fa fa-file mr-50 text-primary"></i> Download
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                    <!-- <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Bank:</b> <span
                                            v-html="`${invoiceDetails.bank_info.branch_name} Branch, ${invoiceDetails.bank_info.bank_name}`"></span>
                                    </p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Account Name:</b> <span
                                            v-html="invoiceDetails.bank_info.account_name"></span></p> -->
                                    <!-- <p class="mb-0"><b>Currency:</b> <span v-if="invoiceDetails.currency_country"
                                            v-html="invoiceDetails.currency_country.currency_code"></span></p>
                                    <p class="" v-if="invoiceDetails.currency_conversion_rate"><b>Currency Conversion
                                            Rate:</b> <span v-html="invoiceDetails.currency_conversion_rate"></span></p> -->
                                </div>
                                <div class="col-md-6 text-right font-size-15">
                                    <p class="mb-0"><span class="text-bold-500">Invoice Id: </span> <span
                                            v-if="invoiceDetails.invoice_code" v-html="invoiceDetails.invoice_code"></span>
                                    </p>
                                    <p class="mb-0"><span class="text-bold-500">Invoice Date: </span> <span
                                            v-if="invoiceDetails.invoice_date"
                                            v-html="dDate(invoiceDetails.invoice_date)"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.due_date"><span class="text-bold-500">Due Date:
                                        </span> <span v-html="dDate(invoiceDetails.due_date)"></span></p>
<!--
                                    <p class="" v-if="invoiceDetails.notes"><b>Note:</b> <span
                                            v-html="invoiceDetails.notes"></span></p> -->
                                </div>
                            </div>
                            <div class="row mt-4">
                                <div class="col-md-12">

                                    <table class="table table-borderless invoice_details_table"
                                        style="margin-top: -25px !important;">
                                            <tr class="bg-dark dark-header">
                                                <th style="width: 5%;" class="text-center">SL.</th>
                                                <th style="width: 25%;">Service/Product</th>
                                                <th style="width: 25%;">Particular</th>
                                                <th class="text-center">Quantity</th>
                                                <th class="text-right">Unit Price</th>
                                                <th class="text-right" style="width: 200px;">
                                                    Payable Amount
                                                    <span class="ml-0 pl-1 pr-0" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>
                                                </th>
                                                <th style="width: 2%;"></th>
                                            </tr>
                                        <tbody>
                                            <template v-for="(item, index) in invoiceDetails.invoice_details">
                                                <tr :key="index" v-if="editItem && editIndex == index" :class="index % 2 == 1 ? 'table-light' : ''">
                                                    <td class="text-center">{{ index+1 }}</td>
                                                    <td>
                                                        <treeselect v-model="item.service_id" :options="services_list" placeholder="Select Service" autocomplete="off"/>
                                                    </td>
                                                    <td>
                                                        <input type="text" v-model="item.particular" class="particular form-control" placeholder="Particulars">
                                                    </td>
                                                    <td class="text-center">
                                                        <input type="number" @input="cal_unit_n_price(index)" v-model="item.quantity" class="form-control text-end" placeholder="Quantity">
                                                    </td>
                                                    <td class="text-right">
                                                        <input type="number" @input="cal_unit_n_price(index)" v-model="item.unit_price" class="form-control text-end" placeholder="Unit Price">
                                                    </td>
                                                    <td class="text-right">
                                                        <span v-html="item.payable_amount"></span>
                                                    </td>
                                                    <td>
                                                        <div class="d-flex">
                                                            <button class="btn btn-sm btn-icon text-primary" v-tooltip="'Save'" @click="saveData(item)"><i class="bx bx-save"></i></button>
                                                            <button class="btn btn-sm btn-icon text-danger" v-tooltip="'Cancel'" @click="editItem = ''"><i class="bx bx-window-close"></i></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr :key="index" v-else :class="index % 2 == 1 ? 'table-light' : ''">
                                                    <td class="text-center">{{ index+1 }}</td>
                                                    <td>
                                                        <span v-if="item.service" v-html="item.service.name"></span>
                                                    </td>
                                                    <td>
                                                        <span v-html="item.particular"></span>
                                                    </td>
                                                    <td class="text-center">
                                                        <span v-html="item.quantity"></span>
                                                    </td>
                                                    <td class="text-right">
                                                        <span v-html="item.unit_price"></span>
                                                    </td>
                                                    <td class="text-right">
                                                        <span v-html="item.payable_amount"></span>
                                                        <!-- <input type="number" v-model="item.payable_amount" step=".1" min="0"
                                                            value="0" max="1000000000000" class="form-control text-end"
                                                            readonly> -->
                                                    </td>
                                                    <td>
                                                        <button v-tooltip="'Edit'" class="btn btn-sm btn-icon" @click="editData(item, index)"><i class="bx bx-edit"></i></button>
                                                    </td>
                                                </tr>
                                            </template>
                                        </tbody>
                                        <tfoot>
                                            <tr class="bg-dark">
                                                <th colspan="5" class="text-right"><span class="text-white">Sub Total</span></th>
                                                <th class="text-right ttl-payable"><span class="text-white"> <span class="ml-0 pl-1 pr-0" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span> {{ subTotalAmount }}</span></th>
                                                <th class="text-center"></th>
                                            </tr>
                                            <tr>
                                                <th colspan="5" class="text-right" style="color:black !important;">Discount <span v-if="invoiceDetails.discount_type == 'Percentage'">({{ invoiceDetails.discount_percentage }}<span class="">%</span>)</span></th>
                                                <th class="text-right" style="color:black !important;">{{ invoiceDetails.discount_amount }}</th>
                                                <th></th>
                                            </tr>
                                            <tr>
                                                <th colspan="5" class="text-right" style="color:black !important;">Vat ({{ invoiceDetails.vat_percentage }}<span class="">%</span>)</th>
                                                <th class="text-right" style="color:black !important;">{{ invoiceDetails.vat_amount }}</th>
                                                <th></th>
                                            </tr>
                                            <tr>
                                                <th colspan="5" class="text-right" style="color:black !important;">Tax ({{ invoiceDetails.tax_percentage }}<span class="">%</span>)</th>
                                                <th class="text-right" style="color:black !important;">{{ invoiceDetails.tax_amount }}</th>
                                                <th></th>
                                            </tr>
                                            <tr class="table-success">
                                                <th colspan="5" class="text-right" style="color:black !important;">Total Payable Amount</th>
                                                <th class="text-right" style="color:black !important;">
                                                    <span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country" v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ invoiceDetails.total_payable_amount }}
                                                </th>
                                                <th></th>
                                            </tr>
                                            <tr class="">
                                                <th colspan="5" class="text-right" style="color:black !important;">Previously Paid</th>
                                                <th class="text-right" style="color:black !important;">
                                                    <span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country" v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ invoiceDetails.paid_amount }}
                                                </th>
                                                <th></th>
                                            </tr>
                                            <tr class="table-danger">
                                                <th colspan="5" class="text-right" style="color:black !important;">Dues</th>
                                                <th class="text-right" style="color:black !important;">
                                                    <span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country" v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ invoiceDetails.due_amount }}
                                                </th>
                                                <th></th>
                                            </tr>

                                            <tr class="" v-if="invoiceDetails.due_amount > 0">
                                                <th colspan="5" class="text-right"><button class="btn btn-danger btn-sm" @click="showDueAmount = !showDueAmount">Pay Now</button></th>
                                                <th class="text-right" v-if="showDueAmount">
                                                    <div class="from-group">
                                                        <input type="number" v-model="pay_due_amount" class="form-control text-end" placeholder="Enter amount">
                                                    </div>
                                                    <div class="form-group mt-2">
                                                        <treeselect class="invoice-detais-tree-select" v-model="payment_from" :options="accountHeadType"
                                                            placeholder="Select Company Type" />
                                                    </div>
                                                </th>
                                                <th v-if="showDueAmount"></th>
                                            </tr>

                                            <tr v-if="showDueAmount">
                                                <td colspan="5"></td>
                                                <td>
                                                    <treeselect v-model="payment_to" :options="list.payment_to_accounts" placeholder="Payment To" autocomplete="off"/>
                                                </td>
                                                <td></td>
                                            </tr>

                                            <tr v-if="showDueAmount">
                                                <th colspan="5" class="text-right">
                                                   <span class="text-primary">Payable Later</span>
                                                </th>
                                                <th class="text-right">
                                                    <span class="ml-0 pl-1 pr-1 text-primary" v-if="invoiceDetails.currency_country" v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>
                                                    <span class="text-primary">
                                                        {{ invoiceDetails.due_amount - pay_due_amount }}{{ invoiceDetails.due_amount - pay_due_amount ? '' : '.00' }}
                                                    </span>                                               

                                                </th>
                                                <th></th>
                                            </tr>

                                            <tr class="" v-if="showDueAmount">
                                                <th colspan="6" class="text-right"><button class="btn btn-success btn-sm" @click="saveInvoicePayment(invoiceDetails)">Save</button></th>
                                                <th></th>
                                            </tr>
                                            <!-- <tr v-if="invoiceDetails.payment_status">
                                                <th colspan="5" class="text-right">Payment Status</th>
                                                <th class="text-right">
                                                    <span class="bg-success rounded p-1 text-white font-size-12" v-html="invoiceDetails.payment_status.name"></span>
                                                </th>
                                                <th></th>
                                            </tr> -->
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                            <div class="row mt-4">
                                <div class="col-md-4" v-if="invoiceDetails.send_email_include_bank_info">
                                    <h5 class="mb-2">Bank Info</h5>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Account Name:</b> <span v-html="invoiceDetails.bank_info.account_name"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Account Number:</b> <span v-html="invoiceDetails.bank_info.account_number"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Bank Name:</b> <span v-html="invoiceDetails.bank_info.bank_name"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Branch Name:</b> <span v-html="invoiceDetails.bank_info.branch_name"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Routing Number:</b> <span v-html="invoiceDetails.bank_info.routing_number"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Swift Code:</b> <span v-html="invoiceDetails.bank_info.swift_code"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Address:</b> <span v-html="invoiceDetails.bank_info.address"></span></p>
                                    <!-- <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Bank:</b> <span v-html="`${invoiceDetails.bank_info.branch_name} Branch, ${invoiceDetails.bank_info.bank_name}`"></span> -->
                                </div>
                                <div class="col-md-8">
                                    <p class="text-justify font-size-14" v-if="invoiceDetails.notes"><b>Note:</b> <span
                                            v-html="invoiceDetails.notes"></span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- :filename="employeeItemInfo && employeeItemInfo.first_name ? `Appointment Letter of ${employeeItemInfo.first_name} (${employeeItemInfo.employee_code})` : 'Appointment Letter'" -->

            <vue-html2pdf
                :image="{ type: 'jpeg', quality: 1 }"
                :html2canvas="{dpi: 192, letterRendering: true, useCORS: true}"
                :show-layout="false"
                :margin="[100, 100, 100, 100]"
                :float-layout="true"
                :enableLinks="false"
                :enable-download="false"
                :preview-modal="true"
                :paginate-elements-by-height="1400"
                :filename="invoiceDetails ? this.cn(this.invoiceDetails, 'client_lead.first_name') +'-id-' + invoiceDetails.invoice_code : 'Invoice Details'" :pdf-quality="2"
                :manual-pagination="true"
                pdf-format="a4"
                pdf-margin="20"
                pdf-orientation="landscape"
                pdf-content-width="1115px"
                @progress="onProgress($event)"
                ref="invoiceDetailsPdfRef">
                <section slot="pdf-content">
                    <invoice-details-pdf
                    :invoiceDetails="invoiceDetails"
                    :companyImageFile="companyImageFile"
                    :subTotalAmount="subTotalAmount"
                    :companyInfo="companyInfo"
                    />
                </section>
            </vue-html2pdf>
            <!-- <invoice-pdf-download :invoiceItemInfo="invoiceItemInfo" v-if="invoiceItemInfo"/> -->
            <activity-log :log_data="agentActivitylog" ref="agent_activity_log_modal"></activity-log>

        </main-layout>
    </section>
</template>
<script>
import { toDisplayString } from '@vue/shared';
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect';
import InvoiceDetailsPdf from './InvoiceDetailsPdf.vue';
// import ActivityLog from '../Partials/ActivityLog.vue';
import ActivityLog from '../Partials/ActivityLog.vue';

import moment from 'moment';
// import the styles
// import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'
// import { BFormCheckbox } from 'bootstrap-vue'
// import LeadDetails from './LeadDetails.vue';
// import LeadRemarksInList from './LeadRemarksInList.vue';
// import CreateInvoice from './CreateInvoice.vue';

export default {
    name: 'InvoiceDetails',
    metaInfo: {
        titleTemplate: '%s | Invoice Details'
    },
    components: {
        MainLayout,
        Treeselect,
        InvoiceDetailsPdf,
        ActivityLog
        // BFormCheckbox,
        // LeadDetails,
        // LeadRemarksInList,
        // AddOrUpdateLead
    },
    data() {
        return {
            accountHead: [],
            payment_from: null,
            agentActivitylog: '',
            editPaymentStatusItem: '',
            invoiceDetails: '',
            companyImageFile: '',
            editItem: '',
            editIndex: '',
            invoiceItemInfo: null,
            pdf_client_name: null,
            leadItem: null,
            listData: null,
            showFilter: true,
            totalRowCount: '',
            leadDetails: '',
            showDueAmount: false,
            pay_due_amount: 0,
            configs: {
                // minDate: 'today'
                dateFormat: 'd M Y'
            },
            invoiceAttachments:[],
            form_data: {
                company_img: null,
                media_url: null,
                upd_invoice_id: null,
                invoice_id: null,
                bank_id: null,
                bank_name: null,
                account_name: null,
                account_number: null,
                routing_number: null,
                swift_code: null,
                bank_address: null,
                client: null,
                client_name: null,
                invoice_date: null,
                currency: null,
                currency_name: null,
                due_date: null,
                po_no: '',
                note: '',
                conversion_rate: 0.00,
                discount_type: 'Amount',
                discount_percentage: 0,
                discount_amount: 0,
                vat_percentage: 0,
                vat_amount: 0,
                tax_percentage: 0,
                tax_amount: 0,
                file_name: null,
                // payable_amount: 0,
                total_payable_amount: 0,
                paid_amount: 0,
                payment_status: 73,
                current_currency: 0,
                attachments: null,
                attachmentImages: null,
                attachmentFiles: [],
                files: [],
                invoice_data: [
                    {
                        service_id: null,
                        service_name: null,
                        particular: '',
                        quantity: 0.00,
                        unit_price: 0.00,
                        payable_amount: 0,
                    }
                ]
            },
            lead_list: [],
            bank_list: [],
            services_list: null,
            currency_list: [],
            disable_val: true,
            primary_currency_code: null,
            payment_to:null,
            list:{
                payment_to_accounts: []
            }
        }
    },
    computed: {

          accountHeadType: function () {
      
            if (this.accountHead && this.accountHead.length) {
                return this.accountHead.map(item => {
                    return {
                        id: item.id,
                        label: item.ac_head_title,
                    }
                })
            } else {
                return []
            }
        },
        paymentStatusList: function () {
            const paymentStatuses = this.getStatuseByGroupCode('payment_statuses')
            if (!paymentStatuses.length) {
                return []
            } else {
                return paymentStatuses.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            }
        },
        subTotalAmount: function(){

            let payable_amount=0.00

            this.form_data.invoice_data.forEach(function(row){
                if(row.payable_amount && row.payable_amount >0){
                    payable_amount+=parseFloat(row.payable_amount)
                }
            })

            if (this.form_data.discount_percentage > 0) {
                const discountAmount = parseFloat((this.form_data.discount_percentage * payable_amount) / 100).toFixed(2)
                this.form_data.discount_amount = discountAmount
            }

            if(this.form_data.vat_percentage > 0.1 && payable_amount > 0){
                this.form_data.vat_amount = parseFloat((this.form_data.vat_percentage/100)*payable_amount).toFixed(2)
            }else{
                this.form_data.vat_amount = 0
            }

            if(this.form_data.tax_percentage > 0.1 && payable_amount > 0){
                this.form_data.tax_amount = parseFloat((this.form_data.tax_percentage/100)*payable_amount).toFixed(2)
            }else{
                this.form_data.tax_amount = 0
            }

            // if(this.form_data.discount_amount > 0 && this.form_data.vat_amount >= 0 && this.form_data.tax_amount >= 0){
            // }else{
            //     this.form_data.paid_amount = payable_amount
            // }
            this.form_data.total_payable_amount = parseFloat(payable_amount +parseFloat(this.form_data.vat_amount)+parseFloat(this.form_data.tax_amount)) - (parseFloat(this.form_data.discount_amount)).toFixed(2)

            return parseFloat(payable_amount).toFixed(2)
        },
        companyInfo: function () {
            return this.$store.state.site.company
        },
        invoiceFileName: function() {
            var pdfFileName = ''
            if (this.invoiceDetails && this.invoiceDetails.client_lead) {
                const client_name = this.cn(this.invoiceDetails, 'client_lead.first_name') + ' ' + this.cn(this.invoiceDetails, 'client_lead.last_name')
                this.pdfFileName = client_name.replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, '_') + '_' + this.cn(this.invoiceDetails, 'invoice_id') + '_invoice'
            }
            console.log('pdfFileName', pdfFileName)
            return pdfFileName
        }
    },
    watch: {
        // 'form_data.discount_percentage': function (discount_percentage) {
        //     if (discount_percentage > 0) {
        //         const discountAmount = ((this.form_data.discount_percentage * this.subTotalAmount) / 100)
        //         this.form_data.discount_amount = discountAmount
        //     }
        // }
    },
    methods: {
        editData(item, index) {
            this.editItem = item
            this.editIndex = index
        },
        removeAttachment(index) {
            // this.form_data.attachmentFiles = e.target.files[0];
            this.form_data.attachmentFiles.splice(index, 1)
        },
        getAttachments(e) {
            // this.form_data.attachmentFiles = e.target.files[0];
            const attachmentFile = {
                file: e.target.files[0],
                name: e.target.files[0].name,
            }
            this.form_data.attachmentFiles.push(attachmentFile)
            for (let file of e.target.files) {
                this.form_data.files.push(file)
            }
        },
        saveInvoicePayment: async function(item){

            let ref = this;
            let jq = ref.jq();

            ref.wait_me(".wait_me_create_invoice");

            try {

                const params = Object.assign({
                    invoice_id: item.id,
                    paid_amount: this.pay_due_amount,
                    payment_to: this.payment_to
                });

                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_invoice_payment_data'), params);

                this.alert(res.msg)
                this.showDueAmount = false
                this.getInvoiceDataById();

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            } finally {
                ref.wait_me(".wait_me_create_invoice", 'hide');
            }
        },
        saveData: async function (item) {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me(".wait_me_create_invoice");

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_invoice_details_item_by_id'), item);
                this.alert(res.msg)
                this.editItem = ''
                this.editIndex = ''
                this.getInvoiceDataById()
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            } finally {
                ref.wait_me(".wait_me_create_invoice", 'hide');
            }
        },
        savePaymentStatus: async function (item) {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me(".wait_me_create_invoice");

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_invoice_payment_status'), item);
                this.alert(res.msg)
                this.editPaymentStatusItem = ''
                this.getInvoiceDataById()
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            } finally {
                ref.wait_me(".wait_me_create_invoice", 'hide');
            }
        },
        sendEmailToClient: async function (item) {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me(".wait_me_create_invoice");

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/send_email_to_client_with_invoice'), item);
                this.alert(res.msg)
                this.getInvoiceDataById()
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            } finally {
                ref.wait_me(".wait_me_create_invoice", 'hide');
            }
        },
        openActivityLog: async function (item) {
            var ref=this;
            var jq=ref.jq();
            this.agentActivitylog = []
            this.$refs.agent_activity_log_modal.show_modal()

            try {
                const params = { id: item.id }
                var res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_invoice_activity_log'), params);
                if (res.data.data.length) {
                    this.agentActivitylog = res.data.data
                } else {
                    this.agentActivitylog = null
                }

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        get_lead_list: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/get_lead_list');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                this.lead_list = res.data.data;
                this.accountHead = res.data.payment_head;

            } catch (error) {
            }
        },
        get_bank_list: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/get_bank_list');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                this.bank_list = res.data.data;

            } catch (error) {
            }
        },
        get_services_list: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/company_services_list');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                this.services_list = res.data.list;

            } catch (error) {
            }
        },
        get_last_invoice: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/get_last_invoice');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                // this.form_data.invoice_id = res.data.last_invoice.id;
                if (res.data.last_invoice) {
                    // console.log(res.data.last_invoice+"ddaaa");
                    this.form_data.invoice_id = String(res.data.last_invoice.id + 1).padStart(7, '0');
                } else {
                    this.form_data.invoice_id = '0000001';
                }

            } catch (error) {
            }
        },
        getInvoiceDataById: async function () {
            let ref = this;
            var form_data_val = {
                id: ref.form_data.upd_invoice_id
            };
            let url = ref.apiUrl('api/v1/client/ajax/get_invoice_for_update');

            let jq = ref.jq();
            try {
                let res = await jq.get(url, form_data_val);
                // alert(res.upd_info.invoice_code);
                // console.log(res.data.upd_info.aws_link);
                this.invoiceAttachments = res.data.invoiceAttachments
                this.invoiceDetails = res.data.upd_info
                this.invoiceDetails.discount_type = res.data.upd_info.discount_percentage > 0 ? 'Percentage' : 'Amount'

                if (res.data.upd_info && res.data.upd_info.invoice_details) {
                    this.invoiceDetails.invoice_details = res.data.upd_info.invoice_details.map(item => {
                        item.payable_amount = item.amount
                        return Object.assign(item)
                    })
                }

                ref.form_data.company_img = res.data.upd_info.company_img;
                ref.form_data.media_url = res.data.upd_info.aws_link;
                ref.form_data.invoice_id = res.data.upd_info.invoice_code;
                ref.form_data.client = res.data.upd_info.client_id;
                ref.form_data.client_name = res.data.upd_info.client_lead.name;
                ref.form_data.bank_id = res.data.upd_info.bank_id;
                ref.form_data.client_name = res.data.upd_info.client_lead.name;
                ref.form_data.po_no = res.data.upd_info.po_no;
                ref.form_data.invoice_date = this.dDate(res.data.upd_info.invoice_date);
                ref.form_data.due_date = this.dDate(res.data.upd_info.due_date);
                ref.form_data.note = res.data.upd_info.notes;
                ref.form_data.currency = res.data.upd_info.currency_country_id;
                ref.form_data.currency_name = res.data.upd_info.country.currency_code;
                ref.form_data.conversion_rate = res.data.upd_info.currency_conversion_rate;
                ref.form_data.bank_name = res.data.upd_info.bank_info.bank_name;
                ref.form_data.account_name = res.data.upd_info.bank_info.account_name;
                ref.form_data.account_number = res.data.upd_info.bank_info.account_number;
                ref.form_data.routing_number = res.data.upd_info.bank_info.routing_number;
                ref.form_data.swift_code = res.data.upd_info.bank_info.swift_code;
                ref.form_data.bank_address = res.data.upd_info.bank_info.address;
                ref.form_data.discount_type = res.data.upd_info.discount_percentage > 0 ? 'Percentage' : 'Amount';
                ref.form_data.discount_percentage = res.data.upd_info.discount_percentage;
                ref.form_data.discount_amount = res.data.upd_info.discount_amount;
                ref.form_data.vat_percentage = res.data.upd_info.vat_percentage;
                ref.form_data.vat_amount = res.data.upd_info.vat_amount;
                ref.form_data.tax_percentage = res.data.upd_info.tax_percentage;
                ref.form_data.tax_amount = res.data.upd_info.tax_amount;
                ref.pay_due_amount = res.data.upd_info.due_amount;
                //console.log(ref.form_data.conversion_rate);
                // invoice_data: [
                //     {
                //         service: null,
                //         particular: null,
                //         quantity: null,
                //         unit_price: null,
                //         payable_amount: 0,
                //     }

                if (res.data.upd_info && res.data.upd_info.invoice_details) {
                    ref.form_data.invoice_data = []
                    res.data.upd_info.invoice_details.map(item => {
                        const invoice_data = {
                            id: item.id,
                            invoice_id: item.invoice_id,
                            service_id: item.service_id,
                            service_name: item.service_name,
                            particular: item.particular,
                            quantity: item.quantity,
                            unit_price: item.unit_price,
                            payable_amount: item.amount,
                        }
                        ref.form_data.invoice_data.push(invoice_data)
                    })
                }

                console.log('ref.form_data.invoice_data', ref.form_data.invoice_data)

                this.invoiceItemInfo = this.form_data;
                this.pdf_client_name = this.form_data.client_name.replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, '_');
                // console.log(this.pdf_client_name);
                // console.log(this.invoiceItemInfo.invoice_data);

            } catch (error) {
            }
        },
        get_company_currency_list: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/company_currency_list');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                this.currency_list = res.data.list;
                this.form_data.currency = res.data.primary_id;
                this.form_data.current_currency = res.data.primary_id;
                this.primary_currency_code = res.data.primary_currency_code;

            } catch (error) {
            }
        },
        changeCurrency: function () {
            if (this.form_data.current_currency == this.form_data.currency) {
                this.disable_val = true;
                this.form_data.conversion_rate = 0;
            } else {
                this.disable_val = false;
            }
        },
        cal_unit_n_price: function (index) {
            var quantity = 0;
            var unit_price = 0;
            if (this.invoiceDetails.invoice_details[index].quantity) {
                quantity = this.invoiceDetails.invoice_details[index].quantity
            }

            if (this.invoiceDetails.invoice_details[index].unit_price) {
                unit_price = this.invoiceDetails.invoice_details[index].unit_price
            }

            if (quantity >= 0 && unit_price >= 0) {
                this.invoiceDetails.invoice_details[index].payable_amount = parseFloat(quantity) * parseFloat(unit_price);
            }
        },
        onProgress(event) {
            console.log(`Processed: ${event} / 100`);
        },
        getBase64ImageFromURL: async function (url) {
            return new Promise((resolve, reject) => {
                var img = new Image()
                img.setAttribute('crossOrigin', 'anonymous')

                img.onload = () => {
                    var canvas = document.createElement('canvas')
                    canvas.width = img.width
                    canvas.height = img.height

                    var ctx = canvas.getContext('2d')
                    ctx.drawImage(img, 0, 0)

                    var dataURL = canvas.toDataURL('image/png')

                    resolve(dataURL)
                }

                img.onerror = error => {
                    reject(error)
                }

                img.src = url
            })
        },
        downloadInvoice: async function () {
            this.companyImageFile = await this.imageUrlToData(this.cn(this.companyInfo, 'logo_url'))
            // console.log('this.pdf_client_name', this.pdf_client_name);
            this.$refs.invoiceDetailsPdfRef.generatePdf()
        },
        imageUrlToData: async function (url, callback) {
            //Convert to base64
            return new Promise((resolve, reject) => {
            var xhr = new XMLHttpRequest();
            xhr.onload = function () {
                var reader = new FileReader();
                reader.onloadend = function () {
                resolve(reader.result);
                };
                reader.readAsDataURL(xhr.response);
            };
            xhr.onerror = () => {
                reject({
                status: this.status,
                statusText: xhr.statusText,
                });
            };
            xhr.open("GET", url);
            xhr.responseType = "blob";
            xhr.send();
            });
        },
        get_payment_to_accounts: async function(){

            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/get_payment_to_accounts');
            let jq = ref.jq();

            try {

                let res = await jq.get(url);
                ref.list.payment_to_accounts=res.data.payment_to_accounts;

            }catch(error){
                console.log(error);
            }
        }
    },
    created: function () {
        this.setup_urls();
        if (typeof this.hash_id(this.$route.params.upd_invoice_id, false)[0] === "undefined") {
            this.form_data.upd_invoice_id = 0;
        } else {
            this.form_data.upd_invoice_id = this.hash_id(this.$route.params.upd_invoice_id, false)[0];
        }
    },
    mounted: function(){

        this.get_lead_list();
        this.get_bank_list();
        this.get_company_currency_list();
        this.get_services_list();
        this.get_last_invoice();
        this.get_payment_to_accounts();

        if (this.form_data.upd_invoice_id) {
            this.getInvoiceDataById();
        } else {
            this.form_data.invoice_date = null;
            // console.log(this.form_data.invoice_date);
            this.form_data.invoice_date = this.dDate(moment())
            // console.log(this.form_data.invoice_date);

        }

    }
}
</script>
<style scoped>
.invoice_details_table tr {}

.invoice_details_table tr th {
    padding: 5px !important;
}

.invoice_details_table tr.dark-header th {
    color: #FFF !important;
}

.invoice_details_table tr td {
    padding: 5px !important;
}

</style>
<style >
    /* .invoice-detais-tree-select .vue-treeselect__value-container {
    padding: 20px !important;
} */
 .invoice-detais-tree-select .vue-treeselect__value-container {
     padding: 10px !important;
 }
 .invoice-detais-tree-select .vue-treeselect__placeholder , .vue-treeselect__single-value {
    padding: 10px !important;
 }
</style>
