<template>
    <b-modal ref="leadDetailsModal" size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">Lead Details</span>
        </template>

        <div class="row">
            <div class="col-md-12">
                <div class="table-responsive text-nowrap">
                    <table class="table table-borderless table-sm">
                        <tbody class="table-border-bottom-0">
                            <tr>
                                <td><strong>Lead Name</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.name"></span></td>
                            </tr>
                            <tr>
                                <td><strong>Company Type</strong></td>
                                <td>:</td>
                                <td>
                                    <span v-if="leadDetails.company_type" v-html="leadDetails.company_type.name"></span>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Priority Status</strong></td>
                                <td>:</td>
                                <td>
                                    <span v-if="leadDetails.priority_status" v-html="leadDetails.priority_status.name"
                                        :class="`badge rounded-pill bg-label-${leadDetails.priority_status.color_name}`"></span>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Client Status</strong></td>
                                <td>:</td>
                                <td>
                                    <span v-if="leadDetails.client_status" v-html="leadDetails.client_status.name"
                                        :class="`badge rounded-pill bg-label-${leadDetails.client_status.color_name}`"></span>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Website</strong></td>
                                <td>:</td>
                                <td>
                                    <a v-if="leadDetails.website" :href="leadDetails.website" target="_blank"></a>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Source</strong></td>
                                <td>:</td>
                                <td>
                                    <span v-html="leadDetails.source"></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>

        <div class="row mt-3" v-if="leadDetails.address_book">
            <div class="col-md-12">
                <h5 class="text-center">Primary Key Contact Info</h5>
            </div>
            <div class="col-md-12">
                <div class="table-responsive text-nowrap">
                    <table class="table table-borderless table-sm">
                        <tbody class="table-border-bottom-0">
                            <tr>
                                <td><strong>Name</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.address_book.contact_person_name"></span></td>
                            </tr>
                            <tr>
                                <td><strong>Email</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.address_book.contact_person_email"></span></td>
                            </tr>
                            <tr>
                                <td><strong>Department</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.address_book.department"></span></td>
                            </tr>
                            <tr>
                                <td><strong>Designation</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.address_book.designation"></span></td>
                            </tr>
                            <tr>
                                <td><strong>Phone</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.address_book.phone"></span></td>
                            </tr>
                            <tr v-if="leadDetails.address_book.phone2">
                                <td><strong>Alternative Phone</strong></td>
                                <td>:</td>
                                <td><span v-html="leadDetails.address_book.phone2"></span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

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
                                        target="_blank" class="btn btn-sm rounded-pill btn-label-facebook mr-2">
                                        <i class="tf-icons bx bxl-facebook"></i>
                                        Facebook
                                    </a>
                                    <a :href="leadDetails.address_book.contact_person_social_links.twitter"
                                        v-if="leadDetails.address_book.contact_person_social_links.twitter"
                                        target="_blank" class="btn btn-sm rounded-pill btn-label-twitter mr-2">
                                        <i class="tf-icons bx bxl-twitter"></i>
                                        Twitter
                                    </a>
                                    <a :href="leadDetails.address_book.contact_person_social_links.linkedin"
                                        v-if="leadDetails.address_book.contact_person_social_links.linkedin"
                                        target="_blank" class="btn btn-sm rounded-pill btn-label-linkedin mr-2">
                                        <i class="tf-icons bx bxl-linkedin"></i>
                                        Linkedin
                                    </a>
                                    <a :href="leadDetails.address_book.contact_person_social_links.pinterest"
                                        v-if="leadDetails.address_book.contact_person_social_links.pinterest"
                                        target="_blank" class="btn btn-sm rounded-pill btn-label-pinterest mr-2">
                                        <i class="tf-icons bx bxl-pinterest"></i>
                                        Pinterest
                                    </a>
                                </td>
                            </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadDetailsModal.hide()">Cancel</button>
            </div>
        </div>
    </b-modal>
</template>
<script>

export default {
    name: 'LeadDetails',
    // props: ['leadDetails'],
    metaInfo: {
        titleTemplate: '%s | Lead Details'
    },
    components: {
    },
    data() {
        return {
            leadDetails: '',
        }
    },
    computed: {
    },
    methods: {
        viewDetails(item) {
            this.leadDetails = item
            this.$refs.leadDetailsModal.show()
        },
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
  