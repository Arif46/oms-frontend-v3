<template>
    <section>
        <div class="row">
                <div class="col-md-12">
                    <div class="card wait_me_create_invoice">
                        <div class="card-body">

                            <div class="row">
                                <div class="col-md-4 text-right">
                                </div>
                                <div class="col-md-3 text-right">
                                </div>
                                <div class="col-md-3 text-right">
                                    <span v-if="invoiceDetails.payment_status" v-tooltip="'Payment Status'" v-html="invoiceDetails.payment_status.name" @click="editPaymentStatusItem = invoiceDetails" :class="`bg-${invoiceDetails.payment_status.color_name}`" class="rounded p-1 ps-3 pe-3 text-white font-size-18 hand"></span>
                                </div>
                                <div class="col-md-2 text-right">
                                    <h4 class="text-right"><span class="bg-dark text-white p-2 rounded">Invoice</span></h4>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12">
                                    <div class="d-flex gap-2 mb-2 justify-content-center">
                                        <div class="avatar avatar">
                                            <img :src="companyImageFile" alt="Company Logo" class="rounded-circle">
                                        </div>
                                        <span class="app-brand-text demo menu-text fw-bold" v-html="cn(companyInfo, 'company_name')"></span>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-6 font-size-14">
                                    <h4 class="">Invoice To: </h4>
                                    <h5 class="mb-0" v-if="invoiceDetails.client_lead"
                                        v-html="`${invoiceDetails.client_lead.company_name}`">
                                    </h5>
                                    <p class="mb-2" v-if="invoiceDetails.po_no"><b>PO Number:</b> <span
                                            v-html="invoiceDetails.po_no"></span></p>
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
                                </div>
                            </div>
                            <div class="row mt-4">
                                <div class="col-md-12">

                                    <table class="table table-borderless invoice_details_table"
                                        style="margin-top: -25px !important;">
                                            <tr class="bg-dark dark-header">
                                                <th style="width: 5%;" class="text-center">SL.</th>
                                                <th style="width: 25%;"><span class="text-white text-nowrap">Service/Product</span></th>
                                                <th style="width: 25%;"><span class="text-white text-nowrap">Particular</span></th>
                                                <th class="text-center"><span class="text-white text-nowrap">Quantity</span></th>
                                                <th class="text-right"><span class="text-white text-nowrap">Unit Price</span></th>
                                                <th class="text-right"><span class="text-white text-nowrap">Payable Amount<span class="ml-0 pl-1 pr-0" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span></span></th>
                                            </tr>
                                        <tbody>
                                            <tr v-for="(item, index) in invoiceDetails.invoice_details" :key="index" :class="index % 2 == 1 ? 'table-light' : ''">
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
                                                </td>
                                            </tr>
                                        </tbody>
                                        <tfoot>
                                            <tr class="bg-dark">
                                                <th colspan="5" class="text-right"><span class="text-white">SUB TOTAL</span></th>
                                                <th class="text-right ttl-payable"><span class="text-white"><span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ subTotalAmount }}</span></th>
                                            </tr>
                                            <tr>
                                                <th colspan="5" class="text-right">DISCOUNT <span v-if="invoiceDetails.discount_type == 'Percentage'">({{ invoiceDetails.discount_percentage }}<span class="">%</span>)</span></th>
                                                <th class="text-right">{{ invoiceDetails.discount_amount }}</th>
                                            </tr>
                                            <tr>
                                                <th colspan="5" class="text-right">VAT ({{ invoiceDetails.vat_percentage }}<span class="">%</span>)</th>
                                                <th class="text-right">{{ invoiceDetails.vat_amount }}</th>
                                            </tr>
                                            <tr>
                                                <th colspan="5" class="text-right">TAX ({{ invoiceDetails.tax_percentage }}<span class="">%</span>)</th>
                                                <th class="text-right">{{ invoiceDetails.tax_amount }}</th>
                                            </tr>
                                            <tr class="table-success">
                                                <th colspan="5" class="text-right">TOTAL PAYABLE AMOUNT	</th>
                                                <th class="text-right"><span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ invoiceDetails.total_payable_amount }}</th>
                                            </tr>
                                            <tr class="">
                                                <th colspan="5" class="text-right">PREVIOUSLY PAID</th>
                                                <th class="text-right"><span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ invoiceDetails.paid_amount }}</th>
                                            </tr>
                                            <tr class="table-danger">
                                                <th colspan="5" class="text-right">DUES</th>
                                                <th class="text-right"><span class="ml-0 pl-1 pr-1" v-if="invoiceDetails.currency_country"
                                            v-html="`(${invoiceDetails.currency_country.currency_code})`"></span>{{ invoiceDetails.due_amount }}</th>
                                            </tr>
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
    </section>
</template>
<script>

// function getBase64ImageFromURL (url) {
//   return new Promise((resolve, reject) => {
//     var img = new Image()
//     img.setAttribute('crossOrigin', 'anonymous')

//     img.onload = () => {
//       var canvas = document.createElement('canvas')
//       canvas.width = img.width
//       canvas.height = img.height

//       var ctx = canvas.getContext('2d')
//       ctx.drawImage(img, 0, 0)

//       var dataURL = canvas.toDataURL('image/png')

//       resolve(dataURL)
//     }

//     img.onerror = error => {
//       reject(error)
//     }

//     img.src = url
//   })
// }

export default {
    name: 'InvoiceDetailsPdf',
    props: ['invoiceDetails', 'subTotalAmount', 'companyImageFile'],
    data () {
        return {
            number_in_word: null,
            // companyImageFile: '',
        }
    },
    computed:{
        companyInfo: function () {
            return this.$store.state.site.company
        },
    },
    methods:{
        getBase64Image2: function (src) {
            return 'data:image/png;base64,' + src
        },
        getBase64Image: function (src, callback, outputFormat) {
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                let dataURL;
                canvas.height = img.naturalHeight;
                canvas.width = img.naturalWidth;
                ctx.drawImage(img, 0, 0);
                dataURL = canvas.toDataURL(outputFormat);
                callback(dataURL);
            };

            img.src = src;
            if (img.complete || img.complete === undefined) {
                img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
                img.src = src;
            }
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
        encodeImageFileAsURL() {

            var filesSelected = document.getElementById("inputFileToLoad").files;
            if (filesSelected.length > 0) {
                var fileToLoad = filesSelected[0];

                var fileReader = new FileReader();

                fileReader.onload = function(fileLoadedEvent) {
                    var srcData = fileLoadedEvent.target.result; // <--- data: base64

                    var newImage = document.createElement('img');
                    newImage.src = srcData;

                    document.getElementById("imgTest").innerHTML = newImage.outerHTML;
                    alert("Converted Base64 version is " + document.getElementById("imgTest").innerHTML);
                    console.log("Converted Base64 version is " + document.getElementById("imgTest").innerHTML);
                }
                fileReader.readAsDataURL(fileToLoad);
            }
        },
        getImg64:  async function() {
            const convertImgToBase64URL = (url = this.cn(this.companyInfo, 'logo_url')) => {
            console.log('url ===', url)
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.crossOrigin = 'Anonymous';
                    img.onload = () => {
                        let canvas = document.createElement('CANVAS')
                        const ctx = canvas.getContext('2d')
                        canvas.height = img.height;
                        canvas.width = img.width;
                        ctx.drawImage(img, 0, 0);
                        const dataURL = canvas.toDataURL();
                        canvas = null;
                        resolve(dataURL)
                    }
                    img.src = url;
                })
            }
            //for the demonstration purposes I used proxy server to avoid cross origin error
            const proxyUrl = 'https://cors-anywhere.herokuapp.com/'
            const image = await convertImgToBase64URL(proxyUrl+'https://image.shutterstock.com/image-vector/vector-line-icon-hello-wave-260nw-1521867944.jpg')
            console.log('image ===', image)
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
        }
    },
    mounted: async function(){
        // this.companyImageFile = await this.imageUrlToData(this.cn(this.companyInfo, 'logo_url'))
        // console.log('this.companyImageFile', this.companyImageFile)
    }
}
</script>

<style scoped>
.invoice_details_table tfoot tr th {
    color: black!important;
}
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
