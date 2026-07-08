<template>
    <b-modal ref="leadAddOrUpdateModal" size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">{{ address_book.id ? 'Update' : 'Add New' }} Key Contact Info</span>
        </template>

        <div class="row">
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="name">Name <span class="text-danger">*</span></label>
                    <input type="text" v-model="address_book.contact_person_name" placeholder="Enter Name"
                        id="name" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="contact_person_name">Email <span class="text-danger">*</span></label>
                    <input type="email" v-model="address_book.contact_person_email" placeholder="Enter Email"
                        id="contact_person_name" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="department">Department <span class="text-danger">*</span></label>
                    <input type="text" v-model="address_book.department" placeholder="Enter Department"
                        id="department" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="designation">Designation <span class="text-danger">*</span></label>
                    <input type="text" v-model="address_book.designation" placeholder="Enter Designation"
                        id="designation" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="phone">Phone <span class="text-danger">*</span></label>
                    <input type="text" v-model="address_book.phone" placeholder="Enter Phone" id="phone"
                        class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="phone2">Alternative Phone</label>
                    <input type="text" v-model="address_book.phone2" placeholder="Enter Alternative Phone"
                        id="phone2" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="facebook">Facebook Link</label>
                    <input type="url" v-model="address_book.contact_person_social_links.facebook"
                        placeholder="Enter facebook link" id="facebook" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="linkedin">Linkedin Link</label>
                    <input type="url" v-model="address_book.contact_person_social_links.linkedin"
                        placeholder="Enter linkedin link" id="linkedin" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="twitter">Twitter Link</label>
                    <input type="url" v-model="address_book.contact_person_social_links.twitter"
                        placeholder="Enter twitter link" id="twitter" class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="pinterest">Pinterest Link</label>
                    <input type="url" v-model="address_book.contact_person_social_links.pinterest"
                        placeholder="Enter pinterest link" id="pinterest" class="form-control" />
                </div>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-if="address_book.id"
                    v-on:click="updatedData()">Update</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-else
                    v-on:click="storeData()">Save</button>
            </div>
        </div>
    </b-modal>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'

export default {
    name: 'AddOrUpdateLeadKeyContact',
    // props: ['leadDetails'],
    metaInfo: {
        titleTemplate: '%s | Add Or Update Lead Key Contact'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            address_book: {
                id: '',
                contact_person_name: '',
                contact_person_email: '',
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
    computed: {
    },
    methods: {
        resetData() {
            this.address_book = {
                id: '',
                contact_person_name: '',
                contact_person_email: '',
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
        addLeadAddOrUpdateModal(leadDetails) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.address_book.lead_id = leadDetails.id
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.address_book = JSON.parse(JSON.stringify(item))
        },
        storeData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_lead_key_contact_data'), this.address_book);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

                this.reloadRelatedData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_key_contact_data'), this.address_book);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.reloadRelatedData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        reloadRelatedData: function () {
            this.$emit('reloadRelatedData')
        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
    }
}
</script>
<style scoped>

</style>
  