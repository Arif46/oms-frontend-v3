<template>
    <section class="">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Accounts<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark"><router-link :to="`/accounts/invoice/list`">Invoice List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark" v-if="form_data.upd_invoice_id > 0">Edit Invoice</span>
                <span class="text-dark" v-else>Invoice Create</span>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="card wait_me_create_invoice">
                        <div class="card-body">
                            <div class="text-nowrap ">
                                <div class="form-row">
                                    <div class="form-group col-md-4">
                                        <label for="invoice_id">Invoice Id<span class="text-danger">*</span></label>
                                        <input v-model="form_data.invoice_id" type="text" class="form-control" id="invoice_id" readonly>
                                    </div>
                                    <div class="form-group col-md-4">
                                        <label for="client">Client<span class="text-danger">*</span></label>
                                        <treeselect v-model="form_data.client" :options="lead_list" placeholder="Select Client" autocomplete="off" :disabled="is_details >= 0"/>
                                    </div>
                                    <div class="form-group col-md-4">
                                        <label for="po_no">PO NO</label>
                                        <input type="text" v-model="form_data.po_no" class="form-control" id="po_no"  :disabled="is_details >= 0">
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group col-md-4">
                                        <!-- {{ form_data.invoice_date }} -->
                                        <label for="invoice_date">Invoice Date<span class="text-danger">*</span></label>
                                        <flat-pickr class="form-control" id="flat-picker-custom" v-model="form_data.invoice_date" :config="configs" placeholder="Select Date" :disabled="is_details >= 0"></flat-pickr>
                                        <!-- :config="configs" -->
                                    </div>
                                    <div class="form-group col-md-4">
                                        <label for="invoice_date">Due Date</label>
                                        <flat-pickr class="form-control" id="flat-picker-custom" v-model="form_data.due_date" placeholder="Select Date" :disabled="is_details >= 0" :config="configs"></flat-pickr>
                                    </div>
                                    <div class="form-group col-md-4">
                                        <label for="note">Bank</label>
                                        <treeselect v-model="form_data.bank_id" :options="bank_list" placeholder="Select Status" autocomplete="off" :disabled="is_details >= 0"/>
                                    </div>

                                </div>
                                <div class="form-row">
                                    <div class="form-group col-md-4">
                                        <label for="currency">Currency<span class="text-danger">*</span></label>
                                        <treeselect @input="changeCurrency()" v-model="form_data.currency" :options="currency_list" placeholder="Select Currency" autocomplete="off" :disabled="is_details >= 0"/>
                                    </div>
                                    <div class="form-group col-md-4" v-if="!disable_val">
                                        <label for="conversion_rate">Conversion Rate <b v-if="!disable_val">({{ primary_currency_code }})</b></label>
                                        <input type="number" v-model="form_data.conversion_rate" :disabled="is_details >= 0" class="form-control" id="conversion_rate">
                                    </div>

                                    <div class="form-group col-md-8">
                                        <label for="note">Note</label>
                                        <input type="text" v-model="form_data.note" class="form-control" id="note"  :disabled="is_details >= 0">
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="col-md-4 d-flex align-items-center">
                                        <div class="form-group">
                                            <label for="file">
                                                Attachment
                                            </label>
                                            <input type="file" @change="setAttachments($event)" ref="inputFile" multiple class="form-control">
                                        </div>
                                    </div>
                                </div>
                                <div class="form-row" v-for="(attachmentItem, index) in form_data.attachmentFiles" :key="index">
                                    <div class="col-md-4 d-flex align-items-center">
                                        <p class="mb-0 mb-1 font-size-13">{{ `${index+1}. ${attachmentItem.name}` }}</p>
                                        <button v-if="form_data.attachmentFiles.length" class="btn btn-danger btn-xs ml-2 mb-1" @click="removeAttachment(index)"><i class="fa fa-minus"></i></button>
                                    </div>
                                </div>
                                <div class="form-row" v-for="(item, index) in invoiceAttachments" :key="index">
                                    <div class="col-md-12 d-flex align-items-center">
                                        <p class="mb-0 mb-1 font-size-13">{{ `${index+1}. ${item.original_name}` }}</p>

                                        <a :href="item.document_url" download="download" target="_blank" class="ml-2 mb-1" v-if="item.document_url">
                                            <button class="form-control btn-default">
                                                <i class="fa fa-file mr-50 text-primary"></i> Download
                                            </button>
                                        </a>
                                        <button class="btn btn-danger btn-xs ml-2 mb-1" @click="deleteAttachment(item)"><i class="fa fa-minus"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-12" style="margin-top: 10px;">
                    <div class="card wait_me_create_invoice">
                        <h5 class="text-center card-header">Invoice Details</h5>
                        <div class="card-body">
                            <!-- <div class="text-nowrap wait_me_list_data"> -->
                                <table class="table table-bordered invoice_details_table" style="margin-top: -25px !important;">
                                    <thead>
                                        <tr>
                                            <th style="width: 25%;">Service/Product<span class="text-danger">*</span></th>
                                            <th style="width: 25%;">Particular</th>
                                            <th>Quantity</th>
                                            <th>Unit Price</th>
                                            <th>Payable Amount<span class="text-danger">*</span></th>
                                            <th style="width: 6%;"  v-if="is_details != 1"></th>
                                            <!-- <th>Paid Amount</th> -->
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="(item, index) in form_data.invoice_data" :key="index">
                                            <td>
                                                <treeselect v-model="item.service_id" :options="services_list" placeholder="Select Service" autocomplete="off" :disabled="is_details >= 0"/>
                                            </td>
                                            <td>
                                                <input type="text" v-model="item.particular" class="particular form-control" placeholder="Particulars" :disabled="is_details >= 0">
                                            </td>
                                            <td>
                                                <input type="number" @input="cal_unit_n_price(index)" v-model="item.quantity" class="form-control text-end" placeholder="Quantity" :disabled="is_details >= 0">
                                            </td>
                                            <td>
                                                <input type="number" @input="cal_unit_n_price(index)" v-model="item.unit_price" class="form-control text-end" placeholder="Unit Price" :disabled="is_details >= 0">
                                            </td>
                                            <td>
                                                <input type="number" v-model="item.payable_amount" step=".1" min="0" value="0" max="1000000000000" class="form-control text-end" readonly>
                                            </td>
                                            <td class="text-left">
                                                <!-- <span v-if="form_data.invoice_data.length > 1" class="badge badge-danger hand"  @click="removeRow(index)" ><i class="fa fa-minus"></i></span> -->
                                                <button v-if="form_data.invoice_data.length > 1" class="btn btn-danger btn-xs mr-1" @click="removeRow(index)"><i class="fa fa-minus"></i></button>
                                                <button v-if="(form_data.invoice_data.length - 1) == index" class="btn btn-primary btn-xs" @click="addRow()"><i class="fa fa-plus"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <th colspan="3" class="text-right">Sub Total</th>
                                            <th></th>
                                            <th class="text-right ttl-payable">{{ subTotalAmount }}</th>
                                            <th v-if="is_details != 1" class="text-center"></th>
                                        </tr>
                                        <tr>
                                            <th colspan="3" class="text-right"><p class="mt-2 mb-0" style="color:black;">Discount</p></th>
                                            <th class="">
                                                <div class="d-flex">
                                                    <select :disabled="is_details >= 0" v-model="form_data.discount_type" class="form-select">
                                                        <option disabled selected>Select Discount Type</option>
                                                        <option value="Amount">Amount</option>
                                                        <option value="Percentage">Percentage</option>
                                                    </select>

                                                    <div class="d-flex" v-if="form_data.discount_type == 'Percentage'">
                                                        <input type="number" :disabled="is_details >= 0" v-model="form_data.discount_percentage" class="form-control text-end" placeholder="Percentage">
                                                        <span class="mt-2 ml-1">%</span>
                                                    </div>
                                                </div>
                                            </th>
                                            <th class="text-right">
                                                <!-- <input type="number" v-model="form_data.discount_amount" class="form-control text-end" placeholder="Discount" :disabled="is_details >= 0"> -->
                                                <input type="number" :disabled="form_data.discount_type == 'Percentage' || is_details >= 0" v-model="form_data.discount_amount" class="form-control text-end" placeholder="Discount">
                                            </th>
                                            <th></th>
                                        </tr>
                                        <tr>
                                            <th colspan="3" class="text-right"><p class="mt-2 mb-0" style="color:black;">Vat</p></th>
                                            <th>
                                                <div class="d-flex">
                                                    <input type="number" v-model="form_data.vat_percentage" class="form-control text-end" placeholder="Vat In Percentage" :disabled="is_details >= 0">
                                                    <span class="mt-2 ml-1" style="color:black;">%</span>
                                                </div>
                                            </th>
                                            <th class="text-right" style="color:black !important;">{{ form_data.vat_amount }}</th>
                                            <th v-if="is_details != 1"></th>
                                        </tr>
                                        <tr>
                                            <th colspan="3" class="text-right"><p class="mt-2 mb-0" style="color:black;">Tax</p></th>
                                            <th>
                                                <div class="d-flex">
                                                    <input type="number" v-model="form_data.tax_percentage" class="form-control text-end" placeholder="Tax In Percentage" :disabled="is_details >= 0">
                                                    <span class="mt-2 ml-1" style="color:black;">%</span>
                                                </div>
                                            </th>
                                            <th class="text-right" style="color:black !important;">{{ form_data.tax_amount }}</th>
                                            <th></th>
                                        </tr>
                                        <tr>
                                            <th colspan="4" class="text-right" ><p  style="color:black;"> Total Payable Amount</p></th>
                                            <th class="text-right"><p  style="color:black;"> {{ form_data.total_payable_amount }}</p></th>
                                            <th >
                                            </th>
                                        </tr>
                                        <tr>
                                            <th colspan="4" class="text-right">Payment Status</th>
                                            <th colspan="">
                                                <div class="d-flex">
                                                    <select :disabled="is_details >= 0" v-model="form_data.payment_status_id" class="form-select">
                                                        <option disabled selected>Select Payment Status</option>
                                                        <option v-for="(item, index) in paymentStatusList" :key="index"  :value="item.id">{{ item.label }}</option>
                                                    </select>
                                                </div>
                                            </th>
                                            <th></th>
                                        </tr>
                                        <tr>
                                            <th colspan="6">
                                                <b-form-checkbox
                                                    id="checkbox-1"
                                                    v-model="form_data.send_email_include_bank_info"
                                                    name="checkbox-1"
                                                    value="1"
                                                    unchecked-value="0"
                                                    >
                                                    Include Bank Info
                                                </b-form-checkbox>
                                                <button class="btn btn-primary btn-sm pull-right" @click="invoiceCreate()">
                                                    <span v-if="form_data.upd_invoice_id">Update</span>
                                                    <span v-else>Save</span>
                                                </button>
                                            </th>
                                        </tr>
                                    </tfoot>
                                </table>
                            <!-- </div> -->
                        </div>
                    </div>
                </div>
            </div>

        </main-layout>
    </section>
</template>
<script>
import { toDisplayString } from '@vue/shared';
import MainLayout from '../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect';
import moment from 'moment';
// import the styles
// import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'
// import { BFormCheckbox } from 'bootstrap-vue'
// import LeadDetails from './LeadDetails.vue';
// import LeadRemarksInList from './LeadRemarksInList.vue';
// import CreateInvoice from './CreateInvoice.vue';

export default {
    name: 'CreateInvoice',
    metaInfo: {
        titleTemplate: '%s | Create Invoice'
    },
    components: {
        MainLayout,
        Treeselect,
        // BFormCheckbox,
        // LeadDetails,
        // LeadRemarksInList,
        // AddOrUpdateLead
    },
    data() {
        return {
            invoiceItemInfo: null,
            pdf_client_name: null,
            leadItem: null,
            listData: null,
            showFilter: true,
            totalRowCount: '',
            leadDetails: '',
            is_details: 0,
            configs:{
                // minDate: 'today'
                dateFormat: 'd M Y'
            },
            invoiceAttachments: [],
            form_data: {
                company_img: null,
                media_url: null,
                upd_invoice_id: null,
                invoice_id: null,
                send_email_include_bank_info: 0,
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
                total_payble: 0,
                total_paid: 0,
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
                total_payable_amount: 0.00,
                paid_amount: 0.00,
                payment_status_id: 72,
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
        }
    },
    computed: {
        paymentStatusList: function(){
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

            this.form_data.total_payable_amount = parseFloat(payable_amount +parseFloat(this.form_data.vat_amount)+parseFloat(this.form_data.tax_amount)) - (parseFloat(this.form_data.discount_amount)).toFixed(2)

            return parseFloat(payable_amount).toFixed(2)
        },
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
        removeAttachment(index){
            // this.form_data.attachmentFiles = e.target.files[0];
            this.form_data.attachmentFiles.splice(index, 1)
        },
        setAttachments(e){
            const attachmentFile = {
                file: e.target.files[0],
                name: e.target.files[0].name,
            }
            this.form_data.attachmentFiles.push(attachmentFile)

            this.form_data.files.push(e.target.files[0])
            this.$refs.inputFile.value = null
        },
        invoiceCreate: async function () {
            let ref = this;
            let jq = ref.jq();
            ref.wait_me(".wait_me_create_invoice");

            let payload= new FormData();
            payload.append('upd_invoice_id',ref.form_data.upd_invoice_id);
            payload.append('invoice_id',ref.form_data.invoice_id);
            payload.append('client',ref.form_data.client);
            payload.append('send_email_include_bank_info',ref.form_data.send_email_include_bank_info);
            payload.append('bank_id',ref.form_data.bank_id);
            payload.append('invoice_date',ref.form_data.invoice_date);
            payload.append('due_date',ref.form_data.due_date);
            payload.append('note',ref.form_data.note);
            payload.append('po_no',ref.form_data.po_no);
            payload.append('currency',ref.form_data.currency);
            payload.append('current_currency',ref.form_data.current_currency);
            payload.append('conversion_rate',ref.form_data.conversion_rate);
            payload.append('payment_status_id',ref.form_data.payment_status_id);
            payload.append('sub_total', this.subTotalAmount);
            payload.append('discount_percentage',ref.form_data.discount_percentage);
            payload.append('discount_amount',ref.form_data.discount_amount);
            payload.append('vat_percentage',ref.form_data.vat_percentage);
            payload.append('vat_amount',ref.form_data.vat_amount);
            payload.append('tax_percentage',ref.form_data.tax_percentage);
            payload.append('tax_amount',ref.form_data.tax_amount);
            payload.append('total_payable_amount',ref.form_data.total_payable_amount);
            payload.append('paid_amount',ref.form_data.paid_amount);
            payload.append('invoice_data[]',ref.form_data.invoice_data);
            // payload.append('files[]', ref.form_data.files);
            console.log('this.form_data.files', this.form_data.files)

            ref.form_data.invoice_data.forEach((ele, key) => {
                payload.append('invoice_data['+key+'][service_id]', ele.service_id);
                payload.append('invoice_data['+key+'][particular]', ele.particular);
                payload.append('invoice_data['+key+'][quantity]',ele.quantity);
                payload.append('invoice_data['+key+'][unit_price]',ele.unit_price);
                payload.append('invoice_data['+key+'][payable_amount]',ele.payable_amount);
            });

            if (ref.form_data.files.length) {
                ref.form_data.files.forEach((item, index) => {
                    console.log('item', item)
                    payload.append('invoice_files['+index+'][attachment_file]', item);
                });
            } else {
                payload.append('invoice_files[0][attachment_file]', 0);
            }

            // console.log(payload); return
                jq.ajax({
                    url: this.base_url + '/api/v1/client/ajax/store_invoice_data',
                    data: payload,
                    enctype: 'multipart/form-data',
                    cache: false,
                    contentType: false,
                    processData: false,
                    type: 'POST',
                    success: function ( res ) {
                        // ref.alert(res.msg)
                        Swal.fire({
                            icon: 'success',
                            title: res.msg,
                            showConfirmButton: false,
                            timer: 2000
                        });
                        setTimeout(
                            function () {
                                ref.$router.push({ path: '/accounts/invoice/list'}).catch(()=>{});
                            }.bind(ref),
                            3000
                        );
                    }
                }).fail(
                    err=>ref.alert(ref.err_msg(err), 'error')
                ).always(()=>ref.wait_me('.wait_me_create_invoice', 'hide'));;


        },
        get_lead_list: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/get_lead_list');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                this.lead_list = res.data.data;

            } catch (error) {
            }
        },
        get_bank_list: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/get_bank_list');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                this.bank_list = res.data.data;

            } catch (error) {
            }
        },
        get_services_list: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/company_services_list');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                this.services_list = res.data.list;

            } catch (error) {
            }
        },
        get_last_invoice: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/get_last_invoice');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                // this.form_data.invoice_id = res.data.last_invoice.id;
                const date = new Date();
                const year = String(date.getFullYear()).slice(-2);
                const month = String(date.getMonth() + 1).padStart(2, '0');
                //  const companyId = String(res.data.last_invoice.company_id).padStart(2, '0');
                const invoiceId = String(res.data.last_invoice.id+1).padStart(5, '0');
                const initinvoiceId = String(1).padStart(5, '0');

                // Construct the unique number
                let uniqueNumber = `${year}-${month}-${invoiceId}`;
                let initqunieNumber = `${year}-${month}-${initinvoiceId}`;

                if(res.data.last_invoice){
                    // console.log(res.data.last_invoice+"ddaaa");
                    this.form_data.invoice_id = uniqueNumber;
                }else{
                    this.form_data.invoice_id = initqunieNumber;
                }

            } catch (error) {
            }
        },
        getInvoiceDataById: async function(){
            let ref=this;
            var form_data_val = {
                id: ref.form_data.upd_invoice_id
            };
            let url=ref.apiUrl('api/v1/client/ajax/get_invoice_for_update');

            let jq=ref.jq();
            try {
                let res=await jq.get(url, form_data_val);
                // alert(res.upd_info.invoice_code);
                // console.log(res.data.upd_info.aws_link);
                this.invoiceAttachments = res.data.invoiceAttachments
                ref.form_data.company_img = res.data.upd_info.company_img;
                ref.form_data.media_url = res.data.upd_info.aws_link;
                if (this.$route.params.duplicate == 'true') {
                    ref.form_data.upd_invoice_id = ''
                    ref.form_data.invoice_date = this.dDate(moment())
                    ref.form_data.due_date = this.dDate(moment())
                } else {
                    ref.form_data.invoice_id = res.data.upd_info.invoice_code;
                    ref.form_data.payment_status_id = res.data.upd_info.payment_status_id;
                    ref.form_data.invoice_date = this.dDate(res.data.upd_info.invoice_date);
                    ref.form_data.due_date = this.dDate(res.data.upd_info.due_date);
                }
                ref.form_data.client = res.data.upd_info.client_id;
                ref.form_data.client_name = res.data.upd_info.client_lead.name;
                ref.form_data.bank_id = res.data.upd_info.bank_id;
                ref.form_data.client_name = res.data.upd_info.client_lead.name;
                ref.form_data.po_no = res.data.upd_info.po_no;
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
                ref.form_data.send_email_include_bank_info = res.data.upd_info.send_email_include_bank_info;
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
        get_company_currency_list: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/company_currency_list');
            let jq=ref.jq();
            try {
                let res=await jq.get(url);
                this.currency_list = res.data.list;
                this.form_data.currency = res.data.primary_id;
                this.form_data.current_currency = res.data.primary_id;
                this.primary_currency_code = res.data.primary_currency_code;

            } catch (error) {
            }
        },
        changeCurrency: function(){
            if(this.form_data.current_currency == this.form_data.currency){
                this.disable_val = true;
                this.form_data.conversion_rate = 0;
            }else{
                this.disable_val = false;
            }
        },
        addRow: function() {
            this.form_data.invoice_data.push({
                service_id: null,
                particular: '',
                quantity: 0,
                unit_price: 0,
                payable_amount: 0,
            })
        },
        removeRow: function(index) {
            this.remove_row(this.form_data.invoice_data, index);
        },
        cal_unit_n_price: function(index){
            var eunit = 0;
            var eunit_price = 0;
            // console.log(this.form_data.invoice_data[index].quantity);
            if(this.form_data.invoice_data[index].quantity){
                eunit = this.form_data.invoice_data[index].quantity;
            }

            if(this.form_data.invoice_data[index].unit_price){
                eunit_price = this.form_data.invoice_data[index].unit_price;
                // console.log(eunit_price);
            }

            if(eunit >=0 && eunit_price >= 0){
                this.form_data.invoice_data[index].payable_amount = parseFloat(eunit) * parseFloat(eunit_price);
            }
        },
        onProgress(event) {
            console.log(`Processed: ${event} / 100`);
        },
        downloadInvoice: function (item) {
            // console.log(this.form_data)
            this.invoiceItemInfo = this.form_data;
            this.pdf_client_name = this.form_data.client_name.replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, '_');
            this.$refs.invoicePdf.generatePdf();
        },
        deleteAttachment:async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Delete Confirmation?',
                html: `Are you sure to delete this attachment <b>${item.original_name}</b>? You won't be able to revert this!`,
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
                    this.deleteAttachmentConfirmed(item)
                }
            })
        },
        deleteAttachmentConfirmed: async function (item) {
            let ref = this;
            let jq = ref.jq();

            try {
                ref.wait_me(".wait_me_list_data");
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_aws_media_document_by_id'), { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getInvoiceDataById();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally{
                ref.wait_me(".wait_me_list_data", "hide");
            }
        },
    },
    created: function () {
        this.setup_urls();
        console.log('this.$route.params', this.$route.params.duplicate)
        if(typeof this.hash_id(this.$route.params.upd_invoice_id, false)[0] === "undefined"){
            this.form_data.upd_invoice_id = 0;
        }else{
            this.form_data.upd_invoice_id = this.hash_id(this.$route.params.upd_invoice_id, false)[0];
        }

        // this.form_data.invoice_date = new Date().toISOString().slice(0,10);

        this.is_details = this.$route.params.is_details;
        // console.log(this.is_details);
    },
    mounted: function () {
        this.get_lead_list();
        this.get_bank_list();
        this.get_company_currency_list();
        this.get_services_list();
        this.get_last_invoice();

        if(this.form_data.upd_invoice_id){
            this.getInvoiceDataById();
        }else{
            this.form_data.invoice_date = null;
            // console.log(this.form_data.invoice_date);
            this.form_data.invoice_date = this.dDate(moment())
            this.form_data.due_date = this.dDate(moment())
            // console.log(this.form_data.invoice_date);

        }

    }
}
</script>
<style scoped>
.card {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.05);
  padding: 24px;
}

.card-header {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
}

.breadcrumb-wrapper {
  background-color: #f8f9fa;
  padding: 10px 16px;
  border-radius: 6px;
}
.invoice_details_table tr th{
    padding: 5px !important;
}
.invoice_details_table tr td{
    padding: 5px !important;
}
</style>
