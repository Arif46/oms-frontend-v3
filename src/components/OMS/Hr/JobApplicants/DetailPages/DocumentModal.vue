<template>
    <div class="wait_me">
        <form>

            <div class="row mt-2 mb-2">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Document</h6>
                </div>
            </div>

            <div class="row mb-2">
                <div class="col-md-12">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">Document Type <span class="text-danger">*</span></label>
                                <treeselect :options="documentTypes" placeholder="Select Document Type"
                                    v-model="document.document_type_id" />
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label for="formFile" class="form-label">Upload Document <span class="text-danger">*</span></label>
                                <input type="file" @change="getAttachments($event)" id="formFile" class="form-control">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mt-2">
                <div class="col-md-12 text-right">
                    <button type="button" @click="closeModal()" class="btn btn-danger btn-xs mr-2">
                        Cancel
                    </button>
                    <button type="button" @click="updateData()" class="btn btn-success btn-xs">
                        Save
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: "DocumentModal",
    props: ['jobApplicantInfo', 'document'],
    components: {
        Treeselect
    },
    data() {
        return {
            job_vacancy_id: null,
            buttonStatus: false,
        }
    },
    computed: {
        documentTypes: function () {
            return this.dropdownList.documentTypes
        }
    },
    methods: {
        onSelect(event, item) {
            item.country_code = event.iso2
        },
        closeModal: function () {
            this.$emit('documentModalToggle')
            this.$emit('getApplicantById')
        },
        getAttachments(e){
            this.document.file = e.target.files[0];
        },
        updateData: async function () {
            let ref = this;
            let jq = ref.jq();

            let formData = new FormData();
            Object.entries(this.document).map((item) => {
                formData.append(item[0], item[1])
            })
            formData.append('employee_id', this.jobApplicantInfo.id)

            ref.wait_me('.wait_me')
            
            jq.ajax({
                url: this.base_url + '/api/v1/client/ajax/upload_employee_document',
                data: formData,
                cache: false,
                contentType: false,
                processData: false,
                type: 'POST',
                success: function ( res ) {
                    ref.alert(res.msg)
                    ref.closeModal()
                    ref.wait_me('.wait_me', 'hide')
                }
            })
        },
    },
    created: async function () {
        this.setup_urls()
    },
    mounted: async function () {
    },
}
</script>

<style scoped>
.form-control {
    padding: 0 0 0 8px !important;
    font-size: 0.8rem !important;
    height: 26px !important;
    line-height: 3;
}

.row-height {
    height: 56px !important;
}

.validation-border {
    border: 2px solid red;
}

.remove-btn-margin {
    margin-right: 5px;
    height: 24px;
    margin-left: 20px;
}

.add-item-btn {
    height: 24px;
}

.add-more-btn {
    margin-left: 51px;
}

.btn-right {
    float: right;
}

.btn-left {
    float: right;
    margin-right: 5px;
}
</style>