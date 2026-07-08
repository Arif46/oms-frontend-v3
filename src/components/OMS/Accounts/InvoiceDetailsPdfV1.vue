<template>
    <section>
        <div class="row">
                <div class="col-md-12">
                    <div class="card wait_me_create_invoice">
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-12">
                                    <h4 class="text-right"><span class="bg-dark text-white p-2 rounded">Invoice</span></h4>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-12">
                                    <div class="d-flex gap-2 mb-2">
                                        <!-- <canvas width="300" height="150" id="my-canvas"></canvas> -->
                                        <!-- {{ getImg64() }} -->
                                        <div class="avatar avatar">
                                            <img :src="companyImageFile" alt="Company Logo" class="rounded-circle">
                                            <!-- <img :src="getBase64ImageFromURL(companyInfo.logo_url)" alt="Company Logo" class="rounded-circle"> -->
                                        </div>
                                        <span class="app-brand-text demo menu-text fw-bold" v-html="cn(companyInfo, 'company_name')"></span>
                                    </div>

                                    <h4 class="">Invoice To: </h4>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-6 font-size-14">
                                    <h5 class="mb-0" v-if="invoiceDetails.client_lead"
                                        v-html="`${invoiceDetails.client_lead.first_name} ${invoiceDetails.client_lead.last_name}`">
                                    </h5>
                                    <p class="mb-0" v-if="invoiceDetails.po_no"><b>PO Number:</b> <span
                                            v-html="invoiceDetails.po_no"></span></p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Bank:</b> <span
                                            v-html="`${invoiceDetails.bank_info.branch_name} Branch, ${invoiceDetails.bank_info.bank_name}`"></span>
                                    </p>
                                    <p class="mb-0" v-if="invoiceDetails.bank_info"><b>Account Name:</b> <span
                                            v-html="invoiceDetails.bank_info.account_name"></span></p>
                                    <p class="mb-0"><b>Currency:</b> <span v-if="invoiceDetails.currency_country"
                                            v-html="invoiceDetails.currency_country.currency_code"></span></p>
                                    <p class="" v-if="invoiceDetails.currency_conversion_rate"><b>Currency Conversion
                                            Rate:</b> <span v-html="invoiceDetails.currency_conversion_rate"></span></p>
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

                                    <p class="" v-if="invoiceDetails.notes"><b>Note:</b> <span
                                            v-html="invoiceDetails.notes"></span></p>
                                </div>
                            </div>
                            <div class="row mt-4">
                                <div class="col-md-12">

                                    <table class="table table-borderless invoice_details_table"
                                        style="margin-top: -25px !important;">
                                            <tr class="bg-dark dark-header">
                                                <!-- <th style="width: 25%;">Service/Product</th>
                                                <th style="width: 25%;">Particular</th>
                                                <th class="text-center">Quantity</th>
                                                <th class="text-right">Unit Price</th>
                                                <th class="text-right">Payable Amount</th> -->
                                                <th style="width: 25%;"><span class="text-white text-nowrap">Service/Product</span></th>
                                                <th style="width: 25%;"><span class="text-white text-nowrap">Particular</span></th>
                                                <th class="text-center"><span class="text-white text-nowrap">Quantity</span></th>
                                                <th class="text-right"><span class="text-white text-nowrap">Unit Price</span></th>
                                                <th class="text-right"><span class="text-white text-nowrap">Payable Amount</span></th>
                                            </tr>
                                        <tbody>
                                            <tr v-for="(item, index) in invoiceDetails.invoice_details" :key="index" :class="index % 2 == 1 ? 'table-light' : ''">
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
                                                <th colspan="4" class="text-right"><span class="text-white">Sub Total</span></th>
                                                <th class="text-right ttl-payable"><span class="text-white">{{ subTotalAmount }}</span></th>
                                            </tr>
                                            <tr>
                                                <th colspan="4" class="text-right">Discount <span v-if="invoiceDetails.discount_type == 'Percentage'">({{ invoiceDetails.discount_percentage }}<span class="">%</span>)</span></th>
                                                <th class="text-right">{{ invoiceDetails.discount_amount }}</th>
                                            </tr>
                                            <tr>
                                                <th colspan="4" class="text-right">Vat ({{ invoiceDetails.vat_percentage }}<span class="">%</span>)</th>
                                                <th class="text-right">{{ invoiceDetails.vat_amount }}</th>
                                            </tr>
                                            <tr>
                                                <th colspan="4" class="text-right">Tax ({{ invoiceDetails.tax_percentage }}<span class="">%</span>)</th>
                                                <th class="text-right">{{ invoiceDetails.tax_amount }}</th>
                                            </tr>
                                            <tr class="table-success">
                                                <th colspan="4" class="text-right">Total Payable Amount</th>
                                                <th class="text-right">{{ invoiceDetails.paid_amount }}</th>
                                            </tr>
                                            <tr v-if="invoiceDetails.payment_status">
                                                <th colspan="4" class="text-right">Payment Status</th>
                                                <th class="text-right">
                                                    <span class="bg-success rounded p-1 text-white font-size-12" v-html="invoiceDetails.payment_status.name"></span>
                                                </th>
                                            </tr>
                                        </tfoot>
                                    </table>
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
        }
    },
    mounted: async function(){
        // this.companyImageFile = await this.getBase64ImageFromURL(this.cn(this.companyInfo, 'logo_url'))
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
