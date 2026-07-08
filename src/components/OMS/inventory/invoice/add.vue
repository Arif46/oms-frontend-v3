<template>
    <section class="wait_me">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Inventory<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Add Quotationt</span>
            </div>

            <div class="row invoice-add">
                <!-- Invoice Add-->
                <div class="col-lg-9 col-12 mb-lg-0 mb-4">
                    <div class="card invoice-preview-card">
                        <div class="card-body">
                            <div class="row p-sm-3 p-0">
                            <div class="col-md-6 mb-md-0 mb-4">
                                <div class="d-flex svg-illustration mb-4 gap-2">
                                    <svg width="26px" height="26px" viewBox="0 0 26 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                                        <title>icon</title>
                                        <defs>
                                        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
                                            <stop stop-color="#5A8DEE" offset="0%"></stop>
                                            <stop stop-color="#699AF9" offset="100%"></stop>
                                        </linearGradient>
                                        <linearGradient x1="0%" y1="0%" x2="100%" y2="100%" id="linearGradient-2">
                                            <stop stop-color="#FDAC41" offset="0%"></stop>
                                            <stop stop-color="#E38100" offset="100%"></stop>
                                        </linearGradient>
                                        </defs>
                                        <g id="Pages" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                                        <g id="Login---V2" transform="translate(-667.000000, -290.000000)">
                                            <g id="Login" transform="translate(519.000000, 244.000000)">
                                                <g id="Logo" transform="translate(148.000000, 42.000000)">
                                                    <g id="icon" transform="translate(0.000000, 4.000000)">
                                                    <path d="M13.8863636,4.72727273 C18.9447899,4.72727273 23.0454545,8.82793741 23.0454545,13.8863636 C23.0454545,18.9447899 18.9447899,23.0454545 13.8863636,23.0454545 C8.82793741,23.0454545 4.72727273,18.9447899 4.72727273,13.8863636 C4.72727273,13.5423509 4.74623858,13.2027679 4.78318172,12.8686032 L8.54810407,12.8689442 C8.48567157,13.19852 8.45300462,13.5386269 8.45300462,13.8863636 C8.45300462,16.887125 10.8856023,19.3197227 13.8863636,19.3197227 C16.887125,19.3197227 19.3197227,16.887125 19.3197227,13.8863636 C19.3197227,10.8856023 16.887125,8.45300462 13.8863636,8.45300462 C13.5386269,8.45300462 13.19852,8.48567157 12.8689442,8.54810407 L12.8686032,4.78318172 C13.2027679,4.74623858 13.5423509,4.72727273 13.8863636,4.72727273 Z" id="Combined-Shape" fill="#4880EA"></path>
                                                    <path d="M13.5909091,1.77272727 C20.4442608,1.77272727 26,7.19618701 26,13.8863636 C26,20.5765403 20.4442608,26 13.5909091,26 C6.73755742,26 1.18181818,20.5765403 1.18181818,13.8863636 C1.18181818,13.540626 1.19665566,13.1982714 1.22574292,12.8598734 L6.30410592,12.859962 C6.25499466,13.1951893 6.22958398,13.5378796 6.22958398,13.8863636 C6.22958398,17.8551125 9.52536149,21.0724191 13.5909091,21.0724191 C17.6564567,21.0724191 20.9522342,17.8551125 20.9522342,13.8863636 C20.9522342,9.91761479 17.6564567,6.70030817 13.5909091,6.70030817 C13.2336969,6.70030817 12.8824272,6.72514561 12.5388136,6.77314791 L12.5392575,1.81561642 C12.8859498,1.78721495 13.2366963,1.77272727 13.5909091,1.77272727 Z" id="Combined-Shape2" fill="url(#linearGradient-1)"></path>
                                                    <rect id="Rectangle" fill="url(#linearGradient-2)" x="0" y="0" width="7.68181818" height="7.68181818"></rect>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        </g>
                                    </svg>
                                    <span class="app-brand-text h3 mb-0 fw-bold">Frest</span>
                                </div>
                                <p class="mb-1">Office 149, 450 South Brand Brooklyn</p>
                                <p class="mb-1">San Diego County, CA 91905, USA</p>
                                <p class="mb-0">+1 (123) 456 7891, +44 (876) 543 2198</p>
                            </div>
                            <div class="col-md-6">
                                <dl class="row mb-2">
                                    <dt class="col-sm-6 mb-2 mb-sm-0 text-md-end">
                                        <span class="h4 text-capitalize mb-0 text-nowrap">Invoice #</span>
                                    </dt>
                                    <dd class="col-sm-6 d-flex justify-content-md-end">
                                        <div class="w-px-150">
                                        <input type="text" class="form-control" disabled="" placeholder="3905" value="3905" id="invoiceId">
                                        </div>
                                    </dd>
                                    <dt class="col-sm-6 mb-2 mb-sm-0 text-md-end">
                                        <span class="fw-normal">Date:</span>
                                    </dt>
                                    <dd class="col-sm-6 d-flex justify-content-md-end">
                                        <div class="w-px-150">
                                            <flat-pickr class="form-control date-picker flatpickr-input" placeholder="YYYY-MM-DD" readonly="readonly"></flat-pickr>
                                        </div>
                                    </dd>
                                    <dt class="col-sm-6 mb-2 mb-sm-0 text-md-end">
                                        <span class="fw-normal">Due Date:</span>
                                    </dt>
                                    <dd class="col-sm-6 d-flex justify-content-md-end">
                                        <div class="w-px-150">
                                            <flat-pickr class="form-control date-picker flatpickr-input" placeholder="YYYY-MM-DD" readonly="readonly"></flat-pickr>
                                        </div>
                                    </dd>
                                </dl>
                            </div>
                            </div>
                            <hr class="my-4 mx-n4">
                            <div class="row p-sm-3 p-0">
                            <div class="col-md-6 col-sm-5 col-12 mb-sm-0 mb-4">
                                <h6 class="pb-2">Invoice To:</h6>
                                <p class="mb-1">Thomas shelby</p>
                                <p class="mb-1">Shelby Company Limited</p>
                                <p class="mb-1">Small Heath, B10 0HF, UK</p>
                                <p class="mb-1">718-986-6062</p>
                                <p class="mb-0">peakyFBlinders@gmail.com</p>
                            </div>
                            <div class="col-md-6 col-sm-7">
                                <h6 class="pb-2">Bill To:</h6>
                                <table>
                                    <tbody>
                                        <tr>
                                        <td class="pe-3">Total Due:</td>
                                        <td>$12,110.55</td>
                                        </tr>
                                        <tr>
                                        <td class="pe-3">Bank name:</td>
                                        <td>American Bank</td>
                                        </tr>
                                        <tr>
                                        <td class="pe-3">Country:</td>
                                        <td>United States</td>
                                        </tr>
                                        <tr>
                                        <td class="pe-3">IBAN:</td>
                                        <td>ETD95476213874685</td>
                                        </tr>
                                        <tr>
                                        <td class="pe-3">SWIFT code:</td>
                                        <td>BR91905</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            </div>
                            <hr class="mx-n4">
                            <form class="source-item py-sm-3">
                            <div class="mb-3" data-repeater-list="group-a">
                                <div class="repeater-wrapper pt-0 pt-md-4" data-repeater-item="">
                                    <div class="d-flex border rounded position-relative pe-0">
                                        <div class="row w-100 m-0 p-3">
                                        <div class="col-md-6 col-12 mb-md-0 mb-3 ps-md-0">
                                            <p class="mb-2 repeater-title">Item</p>
                                            <select class="form-select item-details mb-2">
                                                <option selected="" disabled="">Select Item</option>
                                                <option value="App Design">App Design</option>
                                                <option value="App Customization">App Customization</option>
                                                <option value="ABC Template">ABC Template</option>
                                                <option value="App Development">App Development</option>
                                            </select>
                                        </div>
                                        <div class="col-md-3 col-12 mb-md-0 mb-3">
                                            <p class="mb-2 repeater-title">Cost</p>
                                            <input type="number" class="form-control invoice-item-price mb-2" placeholder="00" min="12">
                                        </div>
                                        <div class="col-md-2 col-12 mb-md-0 mb-3">
                                            <p class="mb-2 repeater-title">Qty</p>
                                            <input type="number" class="form-control invoice-item-qty" placeholder="1" min="1" max="50">
                                        </div>
                                        <div class="col-md-1 col-12 pe-0">
                                            <p class="mb-2 repeater-title">Price</p>
                                            <p class="mb-0">00</p>
                                        </div>
                                        </div>
                                        <div class="d-flex flex-column align-items-center justify-content-between border-start p-2">
                                        <i class="bx bx-x fs-4 text-muted cursor-pointer" data-repeater-delete=""></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-12">
                                    <button type="button" class="btn btn-label-secondary" data-repeater-create="">Add Item</button>
                                </div>
                            </div>
                            </form>
                            <hr class="my-4 mx-n4">
                            <div class="row py-sm-3">
                            <div class="col-md-6 mb-md-0 mb-3">
                                <div class="d-flex align-items-center mb-3">
                                    <label for="salesperson" class="form-label me-5 fw-semibold">Salesperson:</label>
                                    <input type="text" class="form-control" id="salesperson" placeholder="Edward Crowley">
                                </div>
                                <input type="text" class="form-control" id="invoiceMsg" placeholder="Thanks for your business">
                            </div>
                            <div class="col-md-6 d-flex justify-content-end">
                                <div class="invoice-calculations">
                                    <div class="d-flex justify-content-between mb-2">
                                        <span class="w-px-100">Subtotal:</span>
                                        <span class="fw-semibold">$00.00</span>
                                    </div>
                                    <div class="d-flex justify-content-between mb-2">
                                        <span class="w-px-100">Discount:</span>
                                        <span class="fw-semibold">$00.00</span>
                                    </div>
                                    <div class="d-flex justify-content-between mb-2">
                                        <span class="w-px-100">Tax:</span>
                                        <span class="fw-semibold">$00.00</span>
                                    </div>
                                    <hr>
                                    <div class="d-flex justify-content-between">
                                        <span class="w-px-100">Total:</span>
                                        <span class="fw-semibold">$00.00</span>
                                    </div>
                                </div>
                            </div>
                            </div>
                            <hr class="my-4">
                            <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label for="note" class="form-label fw-semibold">Note:</label>
                                    <textarea class="form-control" rows="2" id="note" placeholder="Invoice note"></textarea>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- /Invoice Add-->
                <!-- Invoice Actions -->
                <div class="col-lg-3 col-12 invoice-actions">
                    <div class="card mb-4">
                        <div class="card-body">
                            <button class="btn btn-label-secondary d-grid w-100 mb-3" data-bs-toggle="offcanvas" data-bs-target="#sendInvoiceOffcanvas">
                            <span class="d-flex align-items-center justify-content-center text-nowrap"><i class="bx bx-paper-plane bx-xs me-3"></i>Send Invoice</span>
                            </button>
                            <a href="./app-invoice-preview.html" class="btn btn-label-secondary d-grid w-100 mb-3">Preview</a>
                            <button type="button" class="btn btn-label-secondary d-grid w-100">Save</button>
                        </div>
                    </div>
                    <div>
                        <p class="mb-2">Accept payments via</p>
                        <select class="form-select mb-4">
                            <option value="Bank Account">Bank Account</option>
                            <option value="Paypal">Paypal</option>
                            <option value="Card">Credit/Debit Card</option>
                            <option value="UPI Transfer">UPI Transfer</option>
                        </select>
                        <div class="d-flex justify-content-between mb-2">
                            <label for="payment-terms" class="mb-0">Payment Terms</label>
                            <label class="switch switch-primary me-0">
                            <input type="checkbox" class="switch-input" id="payment-terms" checked="">
                            <span class="switch-toggle-slider">
                            <span class="switch-on">
                            <i class="bx bx-check"></i>
                            </span>
                            <span class="switch-off">
                            <i class="bx bx-x"></i>
                            </span>
                            </span>
                            <span class="switch-label"></span>
                            </label>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <label for="client-notes" class="mb-0">Client Notes</label>
                            <label class="switch switch-primary me-0">
                            <input type="checkbox" class="switch-input" id="client-notes">
                            <span class="switch-toggle-slider">
                            <span class="switch-on">
                            <i class="bx bx-check"></i>
                            </span>
                            <span class="switch-off">
                            <i class="bx bx-x"></i>
                            </span>
                            </span>
                            <span class="switch-label"></span>
                            </label>
                        </div>
                        <div class="d-flex justify-content-between">
                            <label for="payment-stub" class="mb-0">Payment Stub</label>
                            <label class="switch switch-primary me-0">
                            <input type="checkbox" class="switch-input" id="payment-stub">
                            <span class="switch-toggle-slider">
                            <span class="switch-on">
                            <i class="bx bx-check"></i>
                            </span>
                            <span class="switch-off">
                            <i class="bx bx-x"></i>
                            </span>
                            </span>
                            <span class="switch-label"></span>
                            </label>
                        </div>
                    </div>
                </div>
                <!-- /Invoice Actions -->
            </div>


            <b-modal ref="designationAddOrUpdateModal" centered hide-footer>
                <template #modal-title>
                    <span class="text-primary">Add New</span>
                </template>

                <div class="row">
    
                    <div class="col-md-12">
                        <div class="form-group">
                        <label class="form-label" for="name">Name <span class="text-danger">*</span></label>
                        <input type="text" placeholder="Enter Name" id="name"
                            class="form-control" />
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                        <label class="form-label" for="name">Price <span class="text-danger">*</span></label>
                        <input type="text" placeholder="Enter Price" id="name"
                            class="form-control" />
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Category <span class="text-danger">*</span></label>
                            <div class="select2-dark">
                                <select id="select2Dark" class="select2 form-select">
                                    <option value="0" selected>Select Category</option>
                                    <option value="2">Active</option>
                                    <option value="3">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Brand <span class="text-danger">*</span></label>
                            <div class="select2-dark">
                                <select id="select2Dark" class="select2 form-select">
                                    <option value="0" selected>Select Brand</option>
                                    <option value="2">Active</option>
                                    <option value="3">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Unit <span class="text-danger">*</span></label>
                            <div class="select2-dark">
                                <select id="select2Dark" class="select2 form-select">
                                    <option value="0" selected>Select Unit</option>
                                    <option value="2">Active</option>
                                    <option value="3">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Manufacture <span class="text-danger">*</span></label>
                            <div class="select2-dark">
                                <select id="select2Dark" class="select2 form-select">
                                    <option value="0" selected>Select Manufacture</option>
                                    <option value="2">Active</option>
                                    <option value="3">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Origin <span class="text-danger">*</span></label>
                            <div class="select2-dark">
                                <select id="select2Dark" class="select2 form-select">
                                    <option value="0" selected>Select Origin</option>
                                    <option value="2">Active</option>
                                    <option value="3">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-12">
                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Status <span class="text-danger">*</span></label>
                            <div class="select2-dark">
                                <select id="select2Dark" class="select2 form-select">
                                    <option value="0" selected>Select Status</option>
                                    <option value="2">Active</option>
                                    <option value="3">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-12">

                        <div class="form-group">
                            <label for="select2Dark" class="form-label">Image </label>
                            <vue-dropzone ref="myVueDropzone" id="dropzone" :options="dropzoneOptions"></vue-dropzone>
                        </div>
                        
                    </div>
    
                </div>
                <div class="row mt-3">
                    <div class="col text-right">
                        <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                        v-on:click="$refs.designationAddOrUpdateModal.hide()">Cancel</button>
                        <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light"
                        v-on:click="storeData()">Save</button>
                    </div>
                </div>
            </b-modal>
        </main-layout>

    </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
export default {
    name: 'inventoryAddQuotationt',
    metaInfo: {
        titleTemplate: '%s | Add Quotation'
    },
    props: [],
    components: {
        MainLayout
    },
    data() {
        return {
            dropzoneOptions: {
                url: '#',
                thumbnailWidth: 150,
                maxFilesize: 0.5,
                headers: { "My-Awesome-Header": "header value" }
            }
        }
    },
    computed: {
    },
    methods: {
        addDesignationAddOrUpdateModal() {
            this.$refs.designationAddOrUpdateModal.show()
        }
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

input.form-control {
    padding: 0 0 0 12px !important;
    font-size: 0.8rem !important;
    height: 37px !important;
    line-height: 2 !important;
}
.vue-dropzone {
    border: 1px solid #d4d8dd;
    font-family: Arial,sans-serif;
    letter-spacing: .2px;
    color: #677788;
    transition: .2s linear;
    border-radius: 0.25rem;
}
.dropzone {
    min-height: unset;
}
</style>
